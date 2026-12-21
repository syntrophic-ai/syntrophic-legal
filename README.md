<!--
provenance:
  source: Phase 3 domain repository seed aligned with syntrophic-ai/syntrophic/profiles/legal.md
  claim-status: proposal
  operational-status: specified
  last-reviewed: 2026-12-21
-->

# syntrophic-legal

> **One Irreducible Commitment:** Provide **jurisdiction-adapted, anti-extractive legal wrappers, Stewardship Root + Market Canopy charters, and scale-matched governance instruments** that achieve organizational closure in law — permanently safeguarding land vitality and inhabitant tenure while enabling courageous market enterprise and compliant fractional co-ownership (`SYN-011`, `SYN-012`, `SYN-028`).

This repository is an independent domain pillar of the Syntrophic constellation, intersecting upstream with [`syntrophic-ai/syntrophic`](https://github.com/syntrophic-ai/syntrophic) (`01-NUCLEUS.md` through `05-AI-CONSTITUTION.md` and [`profiles/legal.md`](https://github.com/syntrophic-ai/syntrophic/blob/main/profiles/legal.md)), the flagship [**Syntrophic Nucleus Whitepaper**](https://github.com/syntrophic-ai/syntrophic/blob/main/papers/syntrophic-nucleus-whitepaper.md), and Algedonic Reality Signals [`RS-001`](https://github.com/syntrophic-ai/syntrophic/blob/main/living/reality-signals/RS-001-fideicomiso-dual-clock-and-detached-proof.md) (*Fideicomiso Dual-Clock & Detached Proof Envelopes*) and [`RS-003`](https://github.com/syntrophic-ai/syntrophic/blob/main/living/reality-signals/RS-003-baja-hospitality-zero-custody-and-biosphere-locks.md) (*Scale-1 Zero-Custody Direct-Settlement Launch & Two-Party Revision Parity*).

> **Architectural Blueprint Notice:** All specifications, matrices, and templates in this repository are open architectural designs (`operational-status: specified`), not legal advice and not assertions that any named entity is currently registered or operating ahead of dated public filings (`04-REALITY-LAW.md`). Every live project adapts these structures with qualified local legal and tax counsel.

## Engineering Status

- **Legal Architecture Specs & Charter Templates (`specs/`, `templates/`):** `specified`
- **Institutional Act & Arbiter-Test Conformance Kernel (`src/`):** `exercised-method` / `implemented-interface` (zero-dependency Node.js ES module kernel verified by two-sided golden and watched-red negative tests).

## Repository Layout

| Path | Role |
|---|---|
| [`CHARTER.md`](CHARTER.md) | Domain scope, upstream Concept ID bindings (`SYN-*`), intersection seams, and explicit non-goals |
| [`specs/01-four-role-legal-stack.md`](specs/01-four-role-legal-stack.md) | The Four-Role Jurisdiction-Adapted Stack (`Stewardship Root`, `Canopy Operating`, `Inhabitant Governance`, `Open Protocol Firewall`) + Mexico / US / EU wrapper matrix |
| [`specs/02-scale-matched-governance-and-arbiter-test.md`](specs/02-scale-matched-governance-and-arbiter-test.md) | Scale 1 Four Ultra-Light DNA Rules (`SYN-012`), Scale 2–3 federated governance safeguards, Threshold of Harm (`SYN-016`), and the Arbiter Test (`SYN-028`) |
| [`specs/03-dual-clock-institutional-acts.md`](specs/03-dual-clock-institutional-acts.md) | Dual-Clock Legal Validity (`wall_clock` + `legal_clock`, `SYN-026`), Detached Proof Envelopes (`Seam 2`), and Descriptive Claims vs. Institutional Acts |
| [`templates/scale-1-pioneer-stewardship-charter.md`](templates/scale-1-pioneer-stewardship-charter.md) | Model Scale 1 Pioneer Micro-Nucleus Founding Charter (carrying the 4 DNA rules without premature municipal overhead) |
| [`templates/cross-boundary-return-agreement.md`](templates/cross-boundary-return-agreement.md) | Model Cross-Boundary Watershed / Neighbor Return Agreement with funded warning and independent review |
| [`src/charter-validator.mjs`](src/charter-validator.mjs) | Pure zero-dependency validator for Four-Role asset locks, Scale 1 DNA rules, the Arbiter Test, and Dual-Clock Detached Institutional Acts |
| [`test/legal-kernel.test.mjs`](test/legal-kernel.test.mjs) | Two-sided golden and watched-red negative test suite (`node --test`) |
| [`checks/check.sh`](checks/check.sh) | Automated provenance, epistemic-claim, and conformance verification gate |

## Run Verification

Runs natively on Node.js $\ge 20$ with zero `npm install`:

```bash
./checks/check.sh
```
