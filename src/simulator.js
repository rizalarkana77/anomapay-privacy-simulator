// What Does The Chain See? — AnomaPay privacy simulator (pure logic, testable)
// SIMULATION ONLY: no chain calls, no funds, no live Anoma integration.

export function transparentView({ from, to, amount, token = "USDT", memo = "" }) {
  return {
    model: "transparent-erc20",
    public: { from, to, amount, token, memo, history: "fully linkable forever" },
    private: {},
    verifiable: ["sender", "receiver", "amount", "balance changes"],
  };
}

export function shieldedView({ amount, token = "USDT", poolTotal = 1_000_000 }) {
  // Per AnomaPay docs: pool total is public; internal transfers are visible
  // only to the parties involved.
  return {
    model: "anomapay-shielded-simulation",
    public: { poolTotal, token, note: "deposit/withdraw edges only" },
    private: { from: "hidden", to: "hidden", amount: "hidden", memo: "hidden" },
    partiesSee: { amount, token },
    verifiable: ["pool solvency (total)", "validity proofs", "nullifier uniqueness"],
  };
}

export function privacyReceipt(input) {
  const t = transparentView(input);
  const s = shieldedView(input);
  return {
    title: "Privacy Receipt — What Does The Chain See?",
    simulation: true,
    disclaimer:
      "Educational simulation. No real funds moved, no live AnomaPay integration. Model follows docs.anoma.net (shielded pool: total public, internal transfers party-only).",
    transfer: { amount: input.amount, token: input.token || "USDT" },
    transparent: t,
    shielded: s,
    leakedByTransparent: ["who paid whom", "exact amount", "memo", "full history graph"],
    protectedByShielded: ["counterparty link", "amount", "memo", "history graph"],
  };
}

export function simulatedPayAddress(seedHex) {
  // Honest stand-in: NOT a real Anoma Pay Address (real ones come from the
  // official SDK keyring). Prefixed SIM- so it can never be mistaken for one.
  if (!/^[0-9a-fA-F]{16,}$/.test(seedHex)) throw new Error("seed must be >=16 hex chars");
  return "SIM-PAY-" + seedHex.slice(0, 40).toLowerCase();
}

export function paymentLink({ payAddress, amount, token = "USDT", memo = "" }) {
  if (!payAddress.startsWith("SIM-PAY-")) throw new Error("simulator only accepts SIM-PAY- addresses");
  const q = new URLSearchParams({ to: payAddress, amount: String(amount), token, memo });
  return `https://rizalarkana77.github.io/anomapay-privacy-simulator/?${q}`;
}

export function parsePaymentLink(url) {
  const u = new URL(url);
  return {
    payAddress: u.searchParams.get("to"),
    amount: Number(u.searchParams.get("amount")),
    token: u.searchParams.get("token"),
    memo: u.searchParams.get("memo") || "",
  };
}
