import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
globalThis.crypto ??= require('crypto').webcrypto;

import * as Rx from 'rxjs';
import { WebSocket } from 'ws';
import * as ledger from '@midnight-ntwrk/ledger-v7';
import { getNetworkId, setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import {
  createKeystore,
  InMemoryTransactionHistoryStorage,
  type UnshieldedKeystore,
  UnshieldedWallet,
  PublicKey,
} from '@midnight-ntwrk/wallet-sdk-unshielded-wallet';
import { ShieldedWallet } from '@midnight-ntwrk/wallet-sdk-shielded';
import { DustWallet } from '@midnight-ntwrk/wallet-sdk-dust-wallet';
import { WalletFacade } from '@midnight-ntwrk/wallet-sdk-facade';
import { HDWallet, Roles } from '@midnight-ntwrk/wallet-sdk-hd';
import { MidnightBech32m, UnshieldedAddress } from '@midnight-ntwrk/wallet-sdk-address-format';

// Needed by apollo transport in wallet internals
// @ts-expect-error runtime assignment for ws polyfill
globalThis.WebSocket = WebSocket;

const INDEXER = process.env.INDEXER_URL ?? 'http://127.0.0.1:8088/api/v3/graphql';
const INDEXER_WS = process.env.INDEXER_WS_URL ?? 'ws://127.0.0.1:8088/api/v3/graphql/ws';
const NODE = process.env.NODE_URL ?? 'http://127.0.0.1:9944';
const PROOF_SERVER = process.env.PROOF_SERVER_URL ?? 'http://127.0.0.1:6300';
const NETWORK_ID = process.env.NETWORK_ID ?? 'undeployed';

// Genesis-funded seed for local undeployed network only.
const GENESIS_MINT_WALLET_SEED = '0000000000000000000000000000000000000000000000000000000000000001';

const tokenValue = (value: bigint): bigint => value * 10n ** 6n;

const deriveKeysFromSeed = (seed: string) => {
  const hdWallet = HDWallet.fromSeed(Buffer.from(seed, 'hex'));
  if (hdWallet.type !== 'seedOk') {
    throw new Error('Failed to initialize HDWallet from seed');
  }
  const result = hdWallet.hdWallet
    .selectAccount(0)
    .selectRoles([Roles.Zswap, Roles.NightExternal, Roles.Dust])
    .deriveKeysAt(0);
  if (result.type !== 'keysDerived') {
    throw new Error('Failed to derive keys');
  }
  hdWallet.hdWallet.clear();
  return result.keys;
};

async function buildWallet(seed: string) {
  const keys = deriveKeysFromSeed(seed);
  const shieldedSecretKeys = ledger.ZswapSecretKeys.fromSeed(keys[Roles.Zswap]);
  const dustSecretKey = ledger.DustSecretKey.fromSeed(keys[Roles.Dust]);
  const unshieldedKeystore = createKeystore(keys[Roles.NightExternal], getNetworkId());

  const shieldedWallet = ShieldedWallet({
    networkId: getNetworkId(),
    indexerClientConnection: { indexerHttpUrl: INDEXER, indexerWsUrl: INDEXER_WS },
    provingServerUrl: new URL(PROOF_SERVER),
    relayURL: new URL(NODE.replace(/^http/, 'ws')),
  }).startWithSecretKeys(shieldedSecretKeys);

  const unshieldedWallet = UnshieldedWallet({
    networkId: getNetworkId(),
    indexerClientConnection: { indexerHttpUrl: INDEXER, indexerWsUrl: INDEXER_WS },
    txHistoryStorage: new InMemoryTransactionHistoryStorage(),
  }).startWithPublicKey(PublicKey.fromKeyStore(unshieldedKeystore));

  const dustWallet = DustWallet({
    networkId: getNetworkId(),
    costParameters: { additionalFeeOverhead: 300_000_000_000_000n, feeBlocksMargin: 5 },
    indexerClientConnection: { indexerHttpUrl: INDEXER, indexerWsUrl: INDEXER_WS },
    provingServerUrl: new URL(PROOF_SERVER),
    relayURL: new URL(NODE.replace(/^http/, 'ws')),
  } as never).startWithSecretKey(dustSecretKey, ledger.LedgerParameters.initialParameters().dust);

  const wallet = new WalletFacade(shieldedWallet, unshieldedWallet, dustWallet);
  await wallet.start(shieldedSecretKeys, dustSecretKey);

  return { wallet, shieldedSecretKeys, dustSecretKey, unshieldedKeystore };
}

async function waitForSync(wallet: WalletFacade) {
  await Rx.firstValueFrom(
    wallet.state().pipe(
      Rx.throttleTime(2_000),
      Rx.filter((s) => s.isSynced),
    ),
  );
}

async function waitForNight(wallet: WalletFacade) {
  await Rx.firstValueFrom(
    wallet.state().pipe(
      Rx.throttleTime(2_000),
      Rx.filter((s) => s.isSynced),
      Rx.map((s) => (s.unshielded?.balances[ledger.nativeToken().raw] ?? 0n) + (s.shielded?.balances[ledger.nativeToken().raw] ?? 0n)),
      Rx.filter((b) => b > 0n),
    ),
  );
}

async function sendArbitraryUnshieldedToken(
  walletFacade: WalletFacade,
  unshieldedKeystore: UnshieldedKeystore,
  shieldedSecretKeys: ledger.ZswapSecretKeys,
  dustSecretKey: ledger.DustSecretKey,
  toAddress: string,
  amount: bigint,
): Promise<string> {
  const addressBech32m = MidnightBech32m.parse(toAddress);
  const addressHex = UnshieldedAddress.codec.decode(getNetworkId(), addressBech32m);

  const outputs = [
    {
      type: ledger.unshieldedToken().raw,
      value: tokenValue(amount),
      owner: addressHex.hexString,
    },
  ];

  const intent = ledger.Intent.new(new Date(Date.now() + 30 * 60 * 1000));
  intent.guaranteedUnshieldedOffer = ledger.UnshieldedOffer.new([], outputs, []);

  const arbitraryTx = ledger.Transaction.fromParts(getNetworkId(), undefined, undefined, intent);
  const recipe = await walletFacade.balanceUnprovenTransaction(
    arbitraryTx,
    { shieldedSecretKeys, dustSecretKey },
    { ttl: new Date(Date.now() + 30 * 60 * 1000) },
  );

  const signedRecipe = await walletFacade.signRecipe(recipe, (payload) => unshieldedKeystore.signData(payload));
  const finalizedTx = await walletFacade.finalizeRecipe(signedRecipe);
  return walletFacade.submitTransaction(finalizedTx);
}

async function main() {
  const toAddress = process.argv[2] ?? process.env.TARGET_ADDRESS;
  if (!toAddress) {
    throw new Error('Provide target address as arg or TARGET_ADDRESS env var');
  }

  setNetworkId(NETWORK_ID);
  const { wallet, unshieldedKeystore, shieldedSecretKeys, dustSecretKey } = await buildWallet(GENESIS_MINT_WALLET_SEED);

  try {
    await waitForSync(wallet);
    await waitForNight(wallet);

    const addressBech32m = MidnightBech32m.parse(toAddress);
    UnshieldedAddress.codec.decode(getNetworkId(), addressBech32m);

    const txHash = await sendArbitraryUnshieldedToken(
      wallet,
      unshieldedKeystore,
      shieldedSecretKeys,
      dustSecretKey,
      toAddress,
      1_000n,
    );

    console.log(`Fund transfer submitted. txHash=${txHash}`);
    console.log(`Funded address: ${toAddress}`);
  } finally {
    await wallet.stop().catch(() => undefined);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
