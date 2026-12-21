<!--
provenance:
  source: distilled from 02-GRAMMAR.md SYN-026, 03-INTERSECTIONS.md Seam 1-2, & Reality Signal RS-001
  claim-status: proposal
  operational-status: specified
  last-reviewed: 2026-12-20
-->

# 03 — Dual-Clock Institutional Acts & Detached Envelopes (`SYN-026`)

## 1. Descriptive Claims vs. Institutional Acts (`Seam 4`)

Legal and financial interfaces keep two speech acts structurally separate:

- **Descriptive Claims** (*"Aquifer drawdown remained below 4% in dry season 2026"*): evaluated along the evidential axis (`established | contested | falsified`), carrying measurement basis and witness attribution.
- **Institutional Acts** (*"Charter ratified"*, *"Position transferred"*, *"Return covenant invoked"*, *"Office recalled"*): evaluated as **`valid` or `void`** against constituted authority, dual-clock deadlines, notice windows, and asset-lock invariants.

## 2. Dual-Clock Time (`SYN-026`)

Real legal systems never run on UTC milliseconds alone (`RS-001`). Every recorded Institutional Act carries both:

- `wall_clock` — ISO-8601 UTC timestamp (`YYYY-MM-DDTHH:mm:ss.sssZ`) establishing computational ordering; and
- `legal_clock` — ISO-8601 calendar/business date (`YYYY-MM-DD`) in the governing jurisdiction, against which statutory cooling-off periods, notice windows (`notice_given_legal_clock` $\to$ `effective_legal_clock`), lockups, and notarial formalization dates are tested.

## 3. Detached Proof Envelopes (`Seam 2`, `RS-001`) & The Agent Rule (`Seam 1`)

1. **Detached Signatures & Notarial Seals:** Canonical act payloads NEVER embed `sig`, `signature`, or `notary_seal` fields inside the payload object itself. Signatures and notarial attestations sit in an outer `proofs[]` envelope referencing `SHA-256(canonicalPayload)`, ensuring re-signing after key rotation or adding a bank *fiduciario* co-signature never mutates the underlying act identity.
2. **Human Co-Signing on AI-Drafted Acts (`Seam 1`):** An AI assistant (`actor_kind: "software_ai_participant"`) may draft or simulate a proposed charter or notice, but any Institutional Act whose `authorizing_actors` contain only software agents is **`void` (`AI_CANNOT_AUTHORIZE_LEGAL_ACT`)**.
