# What Does The Chain See? — AnomaPay Privacy Simulator

**Live demo:** https://rizalarkana77.github.io/anomapay-privacy-simulator/

An educational, interactive simulator built for the **BNB Chain Privacy
Hackathon**, AnomaPay track **“Onchain Privacy Made Easy”** ($10,000 pool,
deadline 16 Jan 2027 06:59 WIB). The track explicitly welcomes technical,
LLM-assisted, and non-code entries that make onchain privacy easier to use
**or understand** — this entry attacks the “understand” half.

> **Honest scope:** this is a **simulation**. No real funds move, no wallet
> is connected, and there is **no live AnomaPay integration** in this repo.
> AnomaPay on BSC is mainnet-only (no BSC testnet in the official SDK), and
> its backend/indexer may require Heliax credentials, so a free, honest demo
> cannot move real shielded funds. Simulated Pay Addresses are prefixed
> `SIM-PAY-` so they can never be mistaken for real Anoma Pay Addresses.

## What it does

1. **Two-column comparison** — enter a payment (e.g. a salary) and see
   exactly what the chain reveals for a transparent ERC-20 transfer on BSC
   (sender, receiver, amount, memo, forever-linkable history) versus a
   shielded AnomaPay transfer (pool total public; internal transfer visible
   only to the parties involved — per docs.anoma.net).
2. **Privacy receipt** — download a JSON receipt: what leaks, what is
   protected, and what stays verifiable (pool solvency, validity proofs,
   nullifier uniqueness).
3. **Simulated payment link** — generate a `SIM-PAY-` address and a shareable
   link carrying amount + memo; opening the link pre-fills the simulator.
4. **Guided real flow** — shield → send → unshield checklist pointing to the
   official app (anomapay.app), including gas paid in the transfer token.

## Run / test

```bash
npm test          # node --test, 5 tests over the pure simulator logic
python3 -m http.server 8000   # then open http://localhost:8000
```

## Architecture

- `src/simulator.js` — pure, dependency-free model: `transparentView`,
  `shieldedView`, `privacyReceipt`, `simulatedPayAddress`, `paymentLink`.
- `index.html` — static UI importing the same module (GitHub Pages).
- `test/simulator.test.js` — node:test suite.

## Roadmap to live

- Swap `SIM-PAY-` generation for the official `@anomaorg/anoma-app-sdk`
  keyring + real Pay Address (browser-side, no funds).
- Optional Ethereum Sepolia mint/transfer/burn spike if backend access is
  granted; BSC shielded demo only with real funds and explicit approval.

## Submission

See `docs/SUBMISSION.md` for the HackQuest draft (4 required links).
