// sweep.js without a network or the SDKs: algosdk and Tinyman are replaced by small stand-ins, so only
// this file's own logic runs. The real libraries are exercised by page.test.mjs on TestNet.
//
//   node --test tests/sweep.offline.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

const algosdk = `export default {
  Algodv2: class { sendRawTransaction(s) { return { do: async () => {
    if (s === 'refused') throw new Error('refused'); return { txid: 'TX' + s }; } }; } },
  waitForConfirmation: async (client, txid) => { if (txid === 'TXslow') throw new Error('not confirmed'); },
};`;
const tinyman = 'export const poolUtils = {}, Swap = {}, SwapQuoteType = {}, SwapType = {}, getValidatorAppID = () => 0;';
const stubs = { algosdk, '@tinymanorg/tinyman-js-sdk': tinyman };
const hooks = `const stubs = ${JSON.stringify(stubs)};
export async function resolve(spec, ctx, next) {
  return spec in stubs ? { url: 'data:text/javascript,' + encodeURIComponent(stubs[spec]), shortCircuit: true }
                       : next(spec, ctx);
}`;
register('data:text/javascript,' + encodeURIComponent(hooks));
const { submit, resolve, algo, FEE_BPS, NETWORKS } = await import('../sweep.js');

test('submit returns each group id in order', async () => {
  assert.deepEqual(await submit('testnet', ['a', 'b']), ['TXa', 'TXb']);
});

test('a group refused first means nothing was sent', async () => {
  await assert.rejects(submit('testnet', ['refused', 'b']), e => e.sent.length === 0);
});

test('a later failure names the groups already sent', async () => {
  await assert.rejects(submit('testnet', ['a', 'slow', 'b']), e => e.sent.join() === 'TXa,TXslow');
});

test('an NFD with no verified address is said plainly', async () => {
  globalThis.fetch = async () => ({ ok: true, json: async () => ({}) });
  await assert.rejects(resolve('nobody.algo'), /no verified Algorand address/);
  assert.equal(await resolve('ABC'), 'ABC');
});

test('amounts and the fee rate', () => {
  assert.equal(algo(1_500_000n), '1.500000');
  assert.equal(FEE_BPS, 100n);
  assert.equal(NETWORKS.mainnet.app, 0);
});
