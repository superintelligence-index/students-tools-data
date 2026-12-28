#!/usr/bin/env node
// ASI SI — Superintelligence Index · AI for Students (stud-v1.0) Offline Replication Verifier
// Zero dependencies. Fetches the sealed lock JSON and bit-exactly reproduces every composite_score,
// academic_integrity_risk, record SHA-256, Merkle root, and lock SHA-256 hash.
import crypto from "node:crypto";

const BASE = process.env.STUDENTS_BASE_URL || "https://aki1k.com";
const LOCK_URL = process.env.STUDENTS_LOCK_URL || BASE + "/api/v2/students/latest";

const WEIGHTS = {"learning_gain":0.35,"accuracy_grounding":0.25,"student_access_pricing":0.2,"integrity_privacy":0.2};
const PAID_RANK_WEIGHT = 0;
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const round1 = (v) => Number(v.toFixed(1));

function merkle(hashes) {
  if (!hashes.length) return sha256("empty_students_merkle");
  let lvl = [...hashes];
  while (lvl.length > 1) {
    const nxt = [];
    for (let i = 0; i < lvl.length; i += 2) nxt.push(sha256(lvl[i] + ":" + (lvl[i + 1] ?? lvl[i])));
    lvl = nxt;
  }
  return lvl[0];
}

async function main() {
  const res = await fetch(LOCK_URL);
  if (!res.ok) throw new Error("Failed to fetch " + LOCK_URL + " HTTP " + res.status);
  const lock = await res.json();
  let mismatches = 0;
  const recHashes = [];

  if (lock.paid_rank_weight !== 0) {
    console.error("PAID_RANK_WEIGHT_VIOLATION:", lock.paid_rank_weight);
    mismatches++;
  }

  for (const t of lock.tools) {
    const comp = round1(clamp(
      t.learning_gain_input * WEIGHTS.learning_gain +
      t.accuracy_grounding_input * WEIGHTS.accuracy_grounding +
      t.student_access_pricing_input * WEIGHTS.student_access_pricing +
      t.integrity_privacy_input * WEIGHTS.integrity_privacy,
      0, 100
    ));
    const risk = Math.round(clamp(100 - t.integrity_privacy_input + t.ghostwriting_exposure_penalty, 0, 100));
    if (comp !== t.composite_score) {
      console.error("SCORE_MISMATCH:", t.slug, comp, "vs", t.composite_score);
      mismatches++;
    }
    if (risk !== t.academic_integrity_risk) {
      console.error("RISK_MISMATCH:", t.slug, risk, "vs", t.academic_integrity_risk);
      mismatches++;
    }
    const recHash = sha256(JSON.stringify({
      slug: t.slug,
      archetype: t.archetype,
      learning_gain_input: t.learning_gain_input,
      accuracy_grounding_input: t.accuracy_grounding_input,
      student_access_pricing_input: t.student_access_pricing_input,
      integrity_privacy_input: t.integrity_privacy_input,
      ghostwriting_exposure_penalty: t.ghostwriting_exposure_penalty,
      composite_score: comp,
      academic_integrity_risk: risk,
      paid_rank_weight: PAID_RANK_WEIGHT,
      formula_version: lock.formula_version
    }));
    if (recHash !== t.sha256_record_hash) {
      console.error("RECORD_HASH_MISMATCH:", t.slug);
      mismatches++;
    }
    recHashes.push(recHash);
  }

  const mRoot = merkle(recHashes);
  const lockHash = sha256(JSON.stringify({
    lock_id: lock.lock_id,
    formula_version: lock.formula_version,
    pillar_weights: WEIGHTS,
    paid_rank_weight: PAID_RANK_WEIGHT,
    merkle_root: mRoot,
    tools: lock.tools.map((t) => ({
      rank: t.rank,
      slug: t.slug,
      archetype: t.archetype,
      composite_score: t.composite_score,
      academic_integrity_risk: t.academic_integrity_risk,
      sha256_record_hash: t.sha256_record_hash
    }))
  }));

  const rootMatch = mRoot === lock.merkle_root;
  const hashMatch = lockHash === lock.sha256_hash;
  console.log(JSON.stringify({
    status: mismatches === 0 && rootMatch && hashMatch ? "PASS_100_PERCENT_REPRODUCIBLE" : "FAIL",
    lock_id: lock.lock_id,
    formula_version: lock.formula_version,
    tools_verified: lock.tools.length,
    archetypes_covered: lock.counts.archetypes_covered,
    paid_rank_weight: lock.paid_rank_weight,
    mismatches,
    merkle_root_match: rootMatch,
    sha256_match: hashMatch,
    sha256_hash: lockHash
  }, null, 2));
  if (mismatches > 0 || !rootMatch || !hashMatch) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
