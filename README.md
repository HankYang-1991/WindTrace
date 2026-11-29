# WindTrace v1.0

Trace offshore wind design changes through equipment, engineering reviews and supporting evidence.

WindTrace helps electrical designers and technical managers understand which interfaces need another review when turbine ratings, export cable routes or transformer ratings change. All equipment, parameters and source documents in this release are synthetic.

## Setup and first result

Node.js 22+ (tested with 24) and Chrome or Edge with module workers and OPFS are required. No npm installation, API key or database server is required for the application.

From the extracted project directory:

```sh
node scripts/build.mjs
node scripts/serve.mjs
```

Windows users can run `START-WINDTRACE.cmd`. Keep the server window open and visit <http://127.0.0.1:4173/>. Do not open the HTML file directly. Wait for the Relate connected indicator.

1. Select **Turbine uprating / 風機容量提升**, leave **15 MW**, and analyse.
2. Inspect **600 MW** installed capacity and approximately **90.2%** loading per transformer.
3. Open a review card and follow the equipment path to a review and document. EDG remains outside the change path.
4. Save a review status and note, reload, then select that proposal from history.
5. Inspect the executed Cypher and export the analysis JSON or actual Relate store.

The header switches Traditional Chinese, English and Korean. User-written reasons/notes and raw JSON retain their original content. The graph shows 40 turbines and eight strings; scroll horizontally or expand it.

## How and why it uses Relate

**Mode: persistent directory in browser OPFS**, opened as `opfs://windtrace-v2` in a dedicated worker. This provides local graph queries and durable proposals without a database service. No silent in-memory fallback is used.

The graph starts with 57 equipment nodes, six review nodes, six fictional documents and a baseline. `FEEDS` connects electrical dependencies, `REQUIRES_REVIEW` connects equipment to checks, and `SUPPORTED_BY` connects checks to documents. Proposals persist through `BASED_ON` and `FLAGS` relationships, including review status and notes.

Each analysis executes bounded Cypher traversals and evidence queries. Application rules choose scenario-relevant reviews; Relate supplies reachable paths and stored evidence. Deterministic calculations remain separate from graph queries. Removing a supporting relationship removes that evidence-backed result. Graph reachability establishes a dependency, not electrical adequacy.

## Scenarios and engineering boundaries

| Scenario | Inputs | Main output |
| --- | --- | --- |
| Turbine uprating | MW per turbine; installed IAC collection-end ampacity | Wind farm/string power, current, utilisation and downstream reviews |
| Export cable rerouting | Length per circuit; EXC voltage; installed EXC ampacity | Charging current, OSS/ONS currents, maximum-terminal utilisation, conductor loss and charging MVAr |
| Transformer rating | MVA per transformer; MW per connected turbine | 20 connected turbines per transformer, required MVA, loading and capacity/protection reviews |

Baseline: 40 × 14 MW; eight 66 kV strings of five turbines; two 350 MVA transformers; two 220 kV, 50 km export circuits; pf 0.95; 60 Hz; fictional 580 MW export cap. Proposals independently compare against BASE-R0 and do not compound.

Five turbines per string is a demo topology constraint, not a universal 66 kV cable limit. Turbine proposals are not capped at 15 MW. The entered IAC ampacity applies only to the five-turbine collection-end segment. Other segments need separate ratings; IAC charging effects are excluded.

EXC charging **is included** under a uniform-voltage distributed-capacitance approximation. The fixed boundary is OSS pf 0.95 with positive reactive export toward ONS and no shunt compensation. The larger terminal current is compared to ampacity; conductor loss integrates current squared along the cable. R = 0.03 Ω/km/phase and C = 0.18 μF/km/phase are demo values. See [CHARGING-MODEL.md](CHARGING-MODEL.md).

This is not a protection-grade SLD, solved AC load flow, final thermal rating or engineering approval. Voltage changes trigger interface review; they do not upgrade equipment. Installed MW above the export cap is a review trigger, not proof of a grid breach. Old proposals retain their calculation snapshots.

## Where the persistent data lives

The release sample is `data/opfs-v1-release/relate/windtrace-v2/`; readable snapshots are `data/results/v1-scenarios.json`. It contains real Relate WASM files generated through the production worker with a Node filesystem adapter for OPFS.

```sh
node scripts/store-tool.mjs inspect data/opfs-v1-release
```

The inspector reopens proposals and review states from a temporary copy, leaving the source unchanged. It accepts arbitrary proposal counts. The release examples are 15 MW turbines; 65 km / 275 kV / 800 A EXC; and 300 MVA transformers with 15 MW connected turbines. This WASM `catalog` / `slot-*` layout is **not a native CLI .rl file**. The adapter supports reproducibility; it does not replace browser acceptance tests.

A browser export ZIP contains `windtrace-v2/`. Inspect its extracted parent directory or the `windtrace-v2` folder directly; an OPFS root containing `relate/windtrace-v2/` also works. Do not overwrite another store when extracting.

For an independent sample, choose a fresh directory:

```sh
node scripts/store-tool.mjs generate data/my-demo-store
node scripts/store-tool.mjs inspect data/my-demo-store
```

Generation accepts an optional third argument for the readable JSON output path; its default is `data/results/v1-scenarios.json`.

The browser opens its own per-origin store; the packaged sample is not automatically imported. Records remain tied to the browser profile, host and port. Export before clearing site data. If storage is locked, close other WindTrace tabs and reload.

## Verification and submission status

```sh
node --test tests/*.test.mjs
node scripts/store-tool.mjs inspect data/opfs-v1-release
```

See [VERIFICATION.md](VERIFICATION.md) for actual test and browser results. Automated checks exercise real WASM, tracing, missing evidence, charging-current boundaries, numerical loss integration, validation, localisation and persistence.

This v1.0 package is for submission preparation; it is not a published or accepted entry. Public repository: https://github.com/HankYang-1991/WindTrace (topic: `relate`). Accessible demo/video and Devpost submission remain external steps. See [HACKATHON-REVIEW.md](HACKATHON-REVIEW.md), [SUBMISSION.md](SUBMISSION.md) and [DEMO.md](DEMO.md).

## No API setup required

The proposed external OpenAI API review was canceled at the owner's request. Earlier attempts failed before reaching the API; no review was executed by an API model and no API-derived improvement is claimed. The released application is deterministic, runs locally and requires no API key. Do not publish local credential files.

## Development and third-party disclosure

Hank Yang supplied the use case, topology constraints and engineering feedback. ChatGPT/Codex substantially assisted implementation, translation, tests, documentation and code review. These tools are not a runtime LLM inside WindTrace. The entrant must confirm actual project dates and disclose prior-code reuse in SUBMISSION.md.

Relate 1.4.0 comes from the official npm `@relate/relate-wasm` package. Apache-2.0 text is retained at `vendor/package/LICENSE-APACHE-2.0.txt` and in the build. Upstream: <https://github.com/relatedb/relate>. Acquisition tarball SHA-512: `lpnuS2iPzUaQPXNw8TRU1d53BJ122KiiOx8RTQSPAoWQvbqUqHm1xRxWpFn1tHl79azYOh+Gsje4oDHzIOV9rw==`.

No employer drawings or confidential project data are included. WindTrace's own code license has not been selected; this package makes no new license grant. Relate's license covers its bundled code, not WindTrace.

