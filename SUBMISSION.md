# WindTrace — submission draft

Editable copy, not evidence of a published or accepted entry. Replace pending links and confirm declarations before submitting.

## Title and pitch

**WindTrace — connected offshore wind design reviews**

Trace a turbine, cable or transformer change through electrical equipment, engineering reviews and source evidence.

## Problem and users

Offshore electrical design spans turbines, collector cables, substations, transformers, export cables and the grid interface. One rating or route change may affect several reviews. Electrical designers, technical managers and reviewers need to understand both what changes and why an interface needs attention.

WindTrace demonstrates turbine uprating, export cable rerouting and transformer rating changes on a synthetic wind farm.

## What connects to what

Equipment dependencies link to engineering review items and fictional documents. Proposals connect to the fixed baseline and retain review statuses and notes. Relate executes traversals and retrieves evidence, while the application shows actual Cypher and deterministic calculations.

## Build and limitations

Vanilla JavaScript, HTML and CSS use embedded Relate 1.4.0 WASM in a worker. Browser OPFS persists graph state. A Node filesystem adapter permits inspecting the bundled real store and testing reproducibility. The interface supports Traditional Chinese, English and Korean.

Graph reachability and electrical adequacy are different questions. EXC charging estimates explicitly state the OSS reactive-power boundary. Final cable thermal assessment, load flow and protection studies remain external engineering work.

## Tools and AI disclosure

- Relate: embedded WASM, Cypher traversal, evidence relationships, persistent proposals/reviews and export.
- Other tools: Node.js built-ins and browser APIs.
- ChatGPT/Codex substantially assisted implementation, tests, translation, documentation and review. Hank Yang supplied the use case, engineering constraints and feedback.
- The running application has no LLM dependency and requires no API key. External OpenAI API review was canceled by the owner. Earlier attempts failed before reaching the API; no API model executed a review and no API-derived improvement is claimed.
- Data and review notes are synthetic. No employer drawings or confidential project documents are included.
- The official `@relate/relate-wasm` 1.4.0 Apache-2.0 license is retained. WindTrace's own license has not been selected.

## Confirmations and links remaining

- Public GitHub URL: https://github.com/HankYang-1991/WindTrace — public, with required topic `relate`.
- Public video/demo URL: **pending**. DEMO.md is only a script.
- Actual project start and reuse: the supplied development workspace is dated 2026-11-29. Hank must confirm actual start and identify reused code/assets; filesystem dates alone are not an originality declaration.
- Prior offshore engineering experience informed the idea. Confirm whether earlier software or other materials were reused and disclose them.
- Entrant eligibility, team details, rights and intended project-code license: **entrant confirmation required**.
- Devpost submission: **not performed by this package**.

Reference: <https://relate.devpost.com/rules>. Deadline converts to **2026-12-12 10:00 Asia/Taipei**; check the contest page again before submission.

