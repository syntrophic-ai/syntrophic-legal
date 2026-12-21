import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  digestPayload,
  validateFourRoleStack,
  validateArbiter,
  validateScale1Charter,
  evaluateInstitutionalAct,
} from '../src/index.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

test('Zero runtime dependencies invariant (Seam 5)', () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8'));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.deepEqual(pkg.devDependencies ?? {}, {});
});

test('Four-Role Legal Stack enforces Stewardship Root asset lock & inhabitant veto (SYN-011)', () => {
  const valid = validateFourRoleStack({
    stewardship_root: {
      wrapper: 'mexican_patrimonial_fideicomiso',
      speculative_sale_prohibited: true,
      pledged_as_canopy_debt_collateral: false,
    },
    canopy_operating: {
      wrapper: 'sapi_de_cv',
    },
    inhabitant_governance: {
      wrapper: 'sociedad_cooperativa',
      holds_root_amendment_veto: true,
    },
    open_protocol_firewall: {
      forkable_open_licence: true,
    },
  });
  assert.equal(valid.valid, true);

  // Watched-red: pledging or hypothecating Stewardship Root land for Canopy debt fails Iron Collateral Firewall
  assert.throws(
    () =>
      validateFourRoleStack({
        stewardship_root: {
          speculative_sale_prohibited: true,
          pledged_as_canopy_debt_collateral: true,
        },
        canopy_operating: {},
        inhabitant_governance: { holds_root_amendment_veto: true },
        open_protocol_firewall: { forkable_open_licence: true },
      }),
    /\[ROOT_COLLATERAL_ENCUMBRANCE_FORBIDDEN\]/,
  );

  assert.throws(
    () =>
      validateFourRoleStack({
        stewardship_root: {
          speculative_sale_prohibited: true,
          rootHypothecatedForCanopyDebt: true,
        },
        canopy_operating: {},
        inhabitant_governance: { holds_root_amendment_veto: true },
        open_protocol_firewall: { forkable_open_licence: true },
      }),
    /\[ROOT_COLLATERAL_ENCUMBRANCE_FORBIDDEN\]/,
  );
});

test('Scale 1 Pioneer Charter & Arbiter Test watched-red checks (SYN-012, SYN-016, SYN-028)', () => {
  const ok = validateScale1Charter({
    stewardship_root_locked: true,
    open_six_capital_books_and_non_harm: true,
    consequence_based_voice: true,
    materially_non_punitive_exit: true,
    arbiter: {
      id: 'baja-stewardship-panel',
      constituted_by_participants: true,
      enumerated_mandates: ['lease-compliance', 'return-covenant-remedy'],
      max_term_months: 24,
      recallable_by_participants: true,
      exit_requires_arbiter_permission: false,
      personal_safety_subject_to_vote: false,
    },
  });
  assert.equal(ok.dna_rules_verified, 4);

  // Watched-red: arbiter locking exit behind arbiter's own permission fails SYN-028
  assert.throws(
    () =>
      validateArbiter({
        constituted_by_participants: true,
        enumerated_mandates: ['all'],
        max_term_months: 12,
        recallable_by_participants: true,
        exit_requires_arbiter_permission: true,
      }),
    /\[ARBITER_NOT_EXITABLE\]/,
  );

  // Watched-red: subjecting personal safety to collective vote fails SYN-016
  assert.throws(
    () =>
      validateArbiter({
        constituted_by_participants: true,
        enumerated_mandates: ['community-mediation'],
        max_term_months: 12,
        recallable_by_participants: true,
        exit_requires_arbiter_permission: false,
        personal_safety_subject_to_vote: true,
      }),
    /\[HARM_FLOOR_VIOLATION\]/,
  );

  // Golden & watched-red: Scale-1 Zero-Custody Direct-Settlement Launch Clause (RS-003) & Iron Collateral Firewall (SYN-011)
  const zeroCustodyCharter = validateScale1Charter({
    stewardship_root_locked: true,
    open_six_capital_books_and_non_harm: true,
    consequence_based_voice: true,
    materially_non_punitive_exit: true,
    settlement_mode: 'zero_custody_direct',
    platform_holds_supplier_funds: false,
    two_party_revision_parity_required: true,
  });
  assert.equal(zeroCustodyCharter.settlement_mode, 'zero_custody_direct');

  assert.throws(
    () =>
      validateScale1Charter({
        stewardship_root_locked: true,
        open_six_capital_books_and_non_harm: true,
        consequence_based_voice: true,
        materially_non_punitive_exit: true,
        rootHypothecatedForCanopyDebt: true,
      }),
    /\[ROOT_COLLATERAL_ENCUMBRANCE_FORBIDDEN\]/,
  );

  assert.throws(
    () =>
      validateScale1Charter({
        stewardship_root_locked: true,
        open_six_capital_books_and_non_harm: true,
        consequence_based_voice: true,
        materially_non_punitive_exit: true,
        settlement_mode: 'zero_custody_direct',
        platform_holds_supplier_funds: true,
      }),
    /\[SCALE1_ZERO_CUSTODY_BOUNDARY_BREACH\]/,
  );
});

test('Dual-Clock Detached-Envelope Institutional Acts: golden path & 4 watched-red rejections (SYN-026, Seam 1-2)', () => {
  const payload = {
    act_kind: 'charter_amendment_ratified',
    wall_clock: '2026-12-20T18:30:00.000Z',
    legal_clock: '2026-12-21',
    notice_given_legal_clock: '2026-11-20',
    required_notice_days: 30,
    authorizing_actors: [
      { kind: 'constituted_organisation', id: 'coop-baja-residents' },
      { kind: 'human_individual', id: 'notario-14' },
    ],
  };

  const digest = digestPayload(payload);
  const valid = evaluateInstitutionalAct({
    payload,
    proofs: [{ signer: 'coop-baja-residents', payload_digest: digest, signature: 'ed25519:detached-abc' }],
  });
  assert.equal(valid.outcome, 'valid');

  // 1. Embedded sig inside payload rejected (Seam 2 / RS-001)
  assert.throws(
    () =>
      evaluateInstitutionalAct({
        payload: { ...payload, sig: 'embedded-bad' },
        proofs: [{ signer: 'x', payload_digest: digest }],
      }),
    /\[EMBEDDED_SIGNATURE_FORBIDDEN\]/,
  );

  // 2. Statutory notice window violation on legal_clock rejected (SYN-026)
  const shortNotice = { ...payload, notice_given_legal_clock: '2026-12-10' };
  assert.throws(
    () =>
      evaluateInstitutionalAct({
        payload: shortNotice,
        proofs: [{ signer: 'x', payload_digest: digestPayload(shortNotice) }],
      }),
    /\[NOTICE_WINDOW_UNSATISFIED\]/,
  );

  // 3. AI-only authorizing actor rejected (Seam 1 Agent Rule)
  const aiOnly = {
    ...payload,
    authorizing_actors: [{ kind: 'software_ai_participant', id: 'drafter-agent' }],
  };
  assert.throws(
    () =>
      evaluateInstitutionalAct({
        payload: aiOnly,
        proofs: [{ signer: 'drafter-agent', payload_digest: digestPayload(aiOnly) }],
      }),
    /\[AI_CANNOT_AUTHORIZE_LEGAL_ACT\]/,
  );

  // 4. Tampered payload digest rejected
  assert.throws(
    () =>
      evaluateInstitutionalAct({
        payload,
        proofs: [{ signer: 'coop-baja-residents', payload_digest: 'deadbeef' }],
      }),
    /\[PROOF_DIGEST_MISMATCH\]/,
  );
});
