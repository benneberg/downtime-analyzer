# Summary

Status: BUILT

Working: YES

Portfolio value: HIGH

Production readiness: MEDIUM

---

# Findings

| Area | Status | Evidence |
| :--- | :--- | :--- |
| **Visibility** | UNKNOWN | No `.git` metadata present in environment; README references `https://github.com/benneberg/downtime-analyzer`, but repository access level is unverified from filesystem evidence alone. |
| **Implementation** | BUILT | Full-stack TypeScript repository comprising an Express backend (`server.ts`) and React 19 frontend with 9 modular components across 3 domains (Downtime Analysis, PLC Review, Connected Factory). |
| **Functionality** | WORKING | Successfully executes end-to-end: `/api/key-status`, `/api/analyze`, `/api/opcua/*`, and `/api/plc-review` endpoints return valid data with offline heuristic fallbacks when `GEMINI_API_KEY` is omitted. |
| **README** | ACCURATE | Accurately describes current Express + Vite architecture, `@google/genai` integration, IEC 61131-3 linting, OPC UA / Sparkplug B simulation, and setup commands. |
| **Architecture** | ACCURATE | Matches implementation: single-process Express + Vite architecture, client-side React state container, Recharts telemetry decimation (`decimateAlarms`), and server-side API proxying. |
| **Tags** | ACCURATE | Compliance indicators (IEC 61131-3, ISA-18.2) and tech stack badges match dependencies in `package.json` and algorithmic implementations in `src/components/`. |
| **Tests / CI** | PARTIAL | CI workflows exist in `.github/workflows/ci.yml` and `verify.yml` (running `npm run lint` and `npm run build`), but no automated unit or integration test suites (e.g., Vitest/Jest) are present in `package.json`. |
| **Security** | READY | `GEMINI_API_KEY` is isolated to server-side process memory (`server.ts`) with zero browser exposure; Express body parser enforces a 10MB payload ceiling. |
| **Demo** | UNKNOWN | Development and shared cloud URLs exist in platform runtime metadata, but no verified public live domain is evidenced in repository configuration. |
| **Installable / Published** | INSTALLABLE | Installs and compiles reproducibly via standard `npm install`, `npm run build`, and `npm start`. Application is private/internal and not published to npm registry. |
| **Portfolio** | HIGH | Demonstrates strong domain depth in industrial automation, protocol modeling (OPC UA / Sparkplug B), static AST/regex code linting, and full-stack TypeScript engineering. |

---

# Risks

1. **Zero Automated Unit Test Coverage**: No test framework (Vitest, Jest, or Playwright) is configured to guard against regressions in precursor time delta math, Hungarian notation parser rules, or CSV transformations.
2. **Unguarded User Regular Expressions**: In `src/components/DataTables.tsx`, user-provided log transformation patterns directly instantiate `new RegExp(rule.searchPattern, 'g')` without `try/catch` protection, exposing the client to unhandled syntax exceptions.
3. **Transient In-Memory State**: Application state resides in React `useState` hooks; user-uploaded datasets, custom PLC snippets, and manual edits are lost upon browser reload.
4. **Simulated Protocol Scope**: OPC UA and Sparkplug B modules are simulated software demonstrations rather than authenticated TCP sockets to physical industrial hardware.

---

# Recommended Fixes

1. **Add Automated Unit Testing (Vitest)**: Configure `vitest` in `package.json` with test suites covering precursor window boundaries (`< 2m`, `< 5m`, `< 10m`), IEC 61131-3 Hungarian notation linting, and CSV parsing fallbacks.
2. **Sanitize User Regex Input**: Wrap pattern instantiation in `src/components/DataTables.tsx` with a `try/catch` block and surface visual error feedback on malformed syntax.
3. **Implement Client-Side Session Persistence**: Cache uploaded logs and active working datasets in `localStorage` or `IndexedDB` to preserve user workflows across page refreshes.
4. **Add End-to-End Workflow CI Check**: Add Playwright integration in `.github/workflows/ci.yml` to automatically verify the offline AI fallback pipeline and report generation during continuous integration.

---

# Final Verdict

Factory Insight AI is a well-engineered, domain-rich full-stack application that provides strong portfolio evidence for Senior Full-Stack, AI Engineering, and Industrial IoT / Systems roles. The codebase demonstrates clear architecture, clean separation of concerns, strict API key isolation, and defensive offline fallbacks; adding an automated test suite with Vitest will elevate it to a production-grade showcase project.
