/**
 * Syntrophic Legal Conformance Kernel:
 *  - Four-Role Stewardship + Canopy Asset-Lock Validator (SYN-011)
 *  - Scale 1 Pioneer Four-DNA Charter Validator (SYN-012)
 *  - The Arbiter Test & Non-Votable Harm Floor Validator (SYN-016, SYN-028, Seam 4)
 *  - Dual-Clock Detached-Envelope Institutional Act Evaluator (SYN-026, Seam 1 & Seam 2)
 *
 * Zero runtime dependencies.
 */

import { createHash } from 'node:crypto';

export class LegalInvariantError extends Error {
  constructor(code, message) {
    super(`[${code}] ${message}`);
    this.name = 'LegalInvariantError';
    this.code = code;
  }
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ISO_UTC_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

function daysBetween(startIsoDate, endIsoDate) {
  const start = Date.parse(`${startIsoDate}T00:00:00Z`);
  const end = Date.parse(`${endIsoDate}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}

export function canonicalJson(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalJson(item)).join(',')}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`;
}

export function digestPayload(payload) {
  return createHash('sha256').update(canonicalJson(payload)).digest('hex');
}

/**
 * Validates the Four-Role Legal Stack (SYN-011):
 * Ensures Stewardship Root assets cannot be pledged as speculative Canopy debt collateral
 * or sold without Inhabitant Governance bilateral veto.
 */
export function validateFourRoleStack(stack) {
  if (!stack || typeof stack !== 'object') {
    throw new LegalInvariantError('INVALID_STACK', 'Four-role legal stack must be an object.');
  }

  const requiredRoles = [
    'stewardship_root',
    'canopy_operating',
    'inhabitant_governance',
    'open_protocol_firewall',
  ];
  for (const role of requiredRoles) {
    if (!stack[role] || typeof stack[role] !== 'object') {
      throw new LegalInvariantError('MISSING_LEGAL_ROLE', `Missing required legal role "${role}".`);
    }
  }

  if (stack.stewardship_root.speculative_sale_prohibited !== true) {
    throw new LegalInvariantError(
      'ROOT_ASSET_LOCK_MISSING',
      'Stewardship Root must prohibit speculative liquidation (SYN-011).',
    );
  }

  if (
    stack.stewardship_root.pledged_as_canopy_debt_collateral === true ||
    stack.stewardship_root.rootHypothecatedForCanopyDebt === true ||
    stack.stewardship_root.mortgaged_for_canopy_debt === true
  ) {
    throw new LegalInvariantError(
      'ROOT_COLLATERAL_ENCUMBRANCE_FORBIDDEN',
      'Iron Collateral Firewall (SYN-011): Stewardship Root land and living-floor assets cannot be mortgaged, hypothecated, or pledged for commercial Canopy debt.',
    );
  }

  if (stack.inhabitant_governance.holds_root_amendment_veto !== true) {
    throw new LegalInvariantError(
      'MISSING_INHABITANT_VETO',
      'Inhabitant Governance entity must hold bilateral veto over Stewardship Root purpose amendments.',
    );
  }

  if (stack.open_protocol_firewall.forkable_open_licence !== true) {
    throw new LegalInvariantError(
      'PROTOCOL_CAPTURE_RISK',
      'Open Protocol Firewall must preserve forkable open licensing.',
    );
  }

  return { valid: true, roles_verified: 4 };
}

/**
 * Validates the Arbiter Test (SYN-028, Seam 4) and Threshold of Harm floor (SYN-016).
 */
export function validateArbiter(arbiter) {
  if (!arbiter || typeof arbiter !== 'object') {
    throw new LegalInvariantError('INVALID_ARBITER', 'Arbiter definition must be an object.');
  }

  if (arbiter.constituted_by_participants !== true) {
    throw new LegalInvariantError(
      'ARBITER_UNCONSTITUTED',
      'Shared authority fails Arbiter Test (1): must be openly constituted by participants.',
    );
  }

  if (
    !Array.isArray(arbiter.enumerated_mandates) ||
    arbiter.enumerated_mandates.length === 0 ||
    typeof arbiter.max_term_months !== 'number' ||
    arbiter.max_term_months <= 0 ||
    arbiter.max_term_months > 60
  ) {
    throw new LegalInvariantError(
      'ARBITER_UNSCOPED',
      'Shared authority fails Arbiter Test (2): requires enumerated_mandates[] and bounded max_term_months (1..60).',
    );
  }

  if (arbiter.exit_requires_arbiter_permission !== false || arbiter.recallable_by_participants !== true) {
    throw new LegalInvariantError(
      'ARBITER_NOT_EXITABLE',
      'Shared authority fails Arbiter Test (3): must be recallable and exitable without the arbiter\'s own permission.',
    );
  }

  if (arbiter.personal_safety_subject_to_vote === true) {
    throw new LegalInvariantError(
      'HARM_FLOOR_VIOLATION',
      'Personal safety boundaries cannot be subjected to collective voting (SYN-016: protection before reconciliation).',
    );
  }

  return { valid: true, arbiter_id: arbiter.id ?? 'unnamed-arbiter' };
}

/**
 * Validates a Scale 1 Pioneer Micro-Nucleus Charter against the 4 lightweight DNA rules (SYN-012).
 */
export function validateScale1Charter(charter) {
  if (!charter || typeof charter !== 'object') {
    throw new LegalInvariantError('INVALID_CHARTER', 'Charter must be an object.');
  }

  const rules = [
    ['stewardship_root_locked', 'DNA Rule 1 (Stewardship Root Lock)'],
    ['open_six_capital_books_and_non_harm', 'DNA Rule 2 (Open Six-Capital Books & Non-Harm Floor)'],
    ['consequence_based_voice', 'DNA Rule 3 (Consequence-Based Voice)'],
    ['materially_non_punitive_exit', 'DNA Rule 4 (Materially Non-Punitive Exit)'],
  ];

  for (const [key, label] of rules) {
    if (charter[key] !== true) {
      throw new LegalInvariantError('SCALE1_DNA_MISSING', `Scale 1 charter is missing ${label}.`);
    }
  }

  if (
    charter.rootHypothecatedForCanopyDebt === true ||
    charter.pledged_as_canopy_debt_collateral === true ||
    charter.mortgaged_for_canopy_debt === true
  ) {
    throw new LegalInvariantError(
      'ROOT_COLLATERAL_ENCUMBRANCE_FORBIDDEN',
      'Iron Collateral Firewall (SYN-011): Scale 1 charter cannot mortgage, hypothecate, or pledge Stewardship Root assets for Canopy debt.',
    );
  }

  if (charter.settlement_mode === 'zero_custody_direct') {
    if (
      charter.platform_holds_supplier_funds === true ||
      charter.two_party_revision_parity_required === false ||
      charter.unilateral_booking_confirmation === true
    ) {
      throw new LegalInvariantError(
        'SCALE1_ZERO_CUSTODY_BOUNDARY_BREACH',
        'Scale-1 Zero-Custody Direct-Settlement Launch (RS-003, SYN-024) forbids holding supplier escrow funds or unilateral confirmation without two-party C-n parity.',
      );
    }
  }

  if (charter.arbiter) {
    validateArbiter(charter.arbiter);
  }

  return {
    valid: true,
    scale: 'scale-1-pioneer-micro-nucleus',
    dna_rules_verified: 4,
    ...(charter.settlement_mode ? { settlement_mode: charter.settlement_mode } : {}),
  };
}

/**
 * Evaluates a Dual-Clock Detached-Envelope Institutional Act (SYN-026, Seam 1 & Seam 2).
 * Returns { outcome: 'valid', payload_digest } or throws LegalInvariantError (void act).
 */
export function evaluateInstitutionalAct(envelope) {
  if (!envelope || typeof envelope !== 'object' || !envelope.payload) {
    throw new LegalInvariantError('INVALID_ENVELOPE', 'Institutional act requires { payload, proofs }.');
  }

  const { payload, proofs } = envelope;

  // Seam 2: Detached Envelope Rule — payload must NEVER embed signature fields
  for (const forbidden of ['sig', 'signature', 'jws', 'notary_seal']) {
    if (forbidden in payload) {
      throw new LegalInvariantError(
        'EMBEDDED_SIGNATURE_FORBIDDEN',
        `Payload embeds "${forbidden}"; Seam 2 requires detached proofs outside canonical payload bytes.`,
      );
    }
  }

  // SYN-026: Dual-Clock validation
  if (!ISO_UTC_RE.test(payload.wall_clock ?? '')) {
    throw new LegalInvariantError('INVALID_WALL_CLOCK', `Invalid UTC wall_clock "${payload.wall_clock}".`);
  }
  if (!ISO_DATE_RE.test(payload.legal_clock ?? '')) {
    throw new LegalInvariantError('INVALID_LEGAL_CLOCK', `Invalid jurisdictional legal_clock "${payload.legal_clock}".`);
  }

  // Statutory notice / cooling-off check on legal_clock
  if (typeof payload.required_notice_days === 'number' && payload.required_notice_days > 0) {
    if (!ISO_DATE_RE.test(payload.notice_given_legal_clock ?? '')) {
      throw new LegalInvariantError('MISSING_NOTICE_CLOCK', 'Act with required_notice_days must state notice_given_legal_clock.');
    }
    const elapsed = daysBetween(payload.notice_given_legal_clock, payload.legal_clock);
    if (elapsed < payload.required_notice_days) {
      throw new LegalInvariantError(
        'NOTICE_WINDOW_UNSATISFIED',
        `Act requires ${payload.required_notice_days} days on legal_clock; only ${elapsed} elapsed.`,
      );
    }
  }

  // Seam 1: Agent Rule — AI cannot authorize a binding legal act without human/org co-signers
  const actors = payload.authorizing_actors;
  if (!Array.isArray(actors) || actors.length === 0) {
    throw new LegalInvariantError('MISSING_AUTHORIZING_ACTORS', 'Act requires authorizing_actors[].');
  }
  const hasAccountableHumanOrOrg = actors.some(
    (a) => a.kind === 'human_individual' || a.kind === 'constituted_organisation',
  );
  if (!hasAccountableHumanOrOrg) {
    throw new LegalInvariantError(
      'AI_CANNOT_AUTHORIZE_LEGAL_ACT',
      'Binding institutional acts require at least one human_individual or constituted_organisation authorizer (Seam 1).',
    );
  }

  // Verify detached proof digests match canonical payload SHA-256
  if (!Array.isArray(proofs) || proofs.length === 0) {
    throw new LegalInvariantError('MISSING_DETACHED_PROOFS', 'Institutional act envelope requires at least one detached proof.');
  }

  const expectedDigest = digestPayload(payload);
  for (const proof of proofs) {
    if (proof.payload_digest !== expectedDigest) {
      throw new LegalInvariantError(
        'PROOF_DIGEST_MISMATCH',
        `Detached proof digest (${proof.payload_digest}) != canonical payload digest (${expectedDigest}).`,
      );
    }
  }

  return {
    outcome: 'valid',
    act_kind: payload.act_kind,
    payload_digest: expectedDigest,
    proof_count: proofs.length,
  };
}
