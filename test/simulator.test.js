import { test } from "node:test";
import assert from "node:assert/strict";
import { transparentView, shieldedView, privacyReceipt, simulatedPayAddress, paymentLink, parsePaymentLink } from "../src/simulator.js";

const input = { from: "0xAlice", to: "0xBob", amount: 250, token: "USDT", memo: "salary Dec" };

test("transparent view leaks everything", () => {
  const v = transparentView(input);
  assert.equal(v.public.from, "0xAlice");
  assert.equal(v.public.amount, 250);
  assert.equal(v.public.memo, "salary Dec");
});

test("shielded view hides parties and amount, pool total public", () => {
  const v = shieldedView(input);
  assert.equal(v.private.from, "hidden");
  assert.equal(v.private.amount, "hidden");
  assert.ok(v.public.poolTotal > 0);
  assert.equal(v.partiesSee.amount, 250);
});

test("receipt is labeled simulation with disclaimer", () => {
  const r = privacyReceipt(input);
  assert.equal(r.simulation, true);
  assert.match(r.disclaimer, /No real funds/);
  assert.ok(r.protectedByShielded.includes("amount"));
});

test("simulated pay address is clearly prefixed, rejects bad seed", () => {
  assert.ok(simulatedPayAddress("0123456789abcdef0123").startsWith("SIM-PAY-"));
  assert.throws(() => simulatedPayAddress("xyz"));
});

test("payment link round-trips and rejects non-sim addresses", () => {
  const payAddress = simulatedPayAddress("0123456789abcdef0123456789abcdef");
  const link = paymentLink({ payAddress, amount: 250, memo: "salary Dec" });
  const parsed = parsePaymentLink(link);
  assert.equal(parsed.payAddress, payAddress);
  assert.equal(parsed.amount, 250);
  assert.equal(parsed.memo, "salary Dec");
  assert.throws(() => paymentLink({ payAddress: "0xReal", amount: 1 }));
});
