# WindTrace v1.0 verification — 2026-11-29 (Taipei)

Environment: Windows, Node.js 24.22.3, official vendored Relate WASM 1.4.0.

## Passed automated checks

39 tests pass with node --test tests/*.test.mjs. They execute real Relate WASM, not a graph mock.

- 40 turbines, eight strings, five per string; reachable paths, missing-evidence behavior and EDG exclusion.
- Stored voltage interfaces: removing an edge removes its upstream impact. Migration is idempotent and retains historical snapshots.
- Transformer connected-load changes review the grid cap without IAC input/review.
- Charging phase/line and circuit factors, zero capacitance, unity PF, signed Q, independent numerical integration and endpoint maximum. These validate the stated approximation, not a full load flow.
- Finite inputs/overflow, prototype-key rejection and invalid reason types.
- English/Korean static/evidence/dynamic translations preserve numbers; no duplicate keys.
- Async JSON export stays attached to the original proposal when selection changes.
- Generic store inspection supports arbitrary counts and preserves original file contents and modification times.
- Server request-handler tests cover assets, HEAD, traversal and hidden-path denial. These are not browser/network tests.

Build and module syntax checks pass. The release store has been reopened in a separate process: 73 nodes, three proposals, and 5/3/5 review items for turbine/export/transformer cases. All use EXC-CHARGING-1. The archive includes 65 real OPFS catalog/slot files.

## Final review fixes

Corrected manufactured upstream trace starts, missing grid review on connected-load changes, inspector mutation/fixed sample assumptions, async export/status-display races, exact-cap/downrating wording and incomplete graph translations. The UI explains that the single-transformer comparison is hypothetical because the topology has no bus tie. Saved-result context and locked-store retry guidance are explicit.

Separate Codex agents reviewed core correctness, reproducibility and documentation. This is AI-assisted code review, not external API review or engineering certification. The owner canceled the proposed OpenAI API review; earlier attempts failed before reaching the API, so no API model executed a review.

## Not verified or not completed

- Browser end-to-end workflow, browser OPFS reload and desktop/mobile layout. The isolated localhost:4180 preview returned ERR_CONNECTION_TIMED_OUT; executor loopback fetch was denied. No browser pass is claimed.
- External OpenAI API review: canceled by the owner and not required. No API model review was executed; no model response or API approval is claimed.
- Public GitHub/topic, public demo/video and Devpost submission. See HACKATHON-REVIEW.md and SUBMISSION.md.
- Engineering approval, thermal rating, protection, full load flow, compensated operation or achievable N−1.

## Browser acceptance checklist

1. Build/start per README. Use one WindTrace tab; engine must show connected.
2. Run 14 → 15 MW: 600 MW, approximately 90.2% transformer loading, five reviews, no EDG impact.
3. Run 65 km / 275 kV / 800 A: EXC inputs replace IAC, charging and both terminal currents appear, and stored voltage-interface queries support the upstream review.
4. Run 300 MVA / connected turbine rating 15 MW: no IAC input/metric, about 105.3% loading and grid review.
5. Save a note, reload and reopen the proposal. Switch proposals during save/export; the result must remain tied to the original proposal.
6. Switch Chinese/English/Korean, expand and close graph, scroll all eight strings, test narrow viewport, download JSON and export store.
7. Inspect the extracted store via the generic inspector. OPFS slots are not a native CLI database file.

Packaging uses explicit allowlists and credential-pattern scanning. Actual .env.local, .git, workspace state and older sample stores are excluded. RELEASE-MANIFEST.json records included file sizes and SHA-256 values.
