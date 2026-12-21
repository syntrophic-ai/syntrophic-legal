#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "── 1. Provenance & dual-axis status headers on markdown docs"
for f in README.md CHARTER.md specs/*.md templates/*.md; do
  if ! head -n 10 "$f" | grep -q "claim-status:" || ! head -n 10 "$f" | grep -q "operational-status:"; then
    echo "FAIL: missing dual-axis provenance header in $f"
    exit 1
  fi
done
echo "ok    all markdown files carry dual-axis provenance headers"

echo "── 2. Epistemic & legal claim hygiene (no unregistered present-tense DAO/trust claim, no 2.8x)"
hits=$(grep -rniE --include='*.md' --include='*.mjs' \
  '2\.8x|governed by our DAO|registered DAO operates|SEC-immune' README.md CHARTER.md specs/ templates/ src/ || true)
if [ -n "$hits" ]; then
  echo "FAIL: prohibited legal overclaim or multiplier found:"
  echo "$hits"
  exit 1
fi
echo "ok    prose and templates clean"

echo "── 3. Two-sided legal conformance & watched-red invariant tests"
node --test test/*.test.mjs

echo "ALL SYNTROPHIC-LEGAL GATES GREEN."
