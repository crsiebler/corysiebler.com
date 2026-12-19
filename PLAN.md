# Implementation plan — Portfolio navigation and reading

## Objective and context

Visitors need a consistent path from featured work to résumé and contact in either theme. [Local PRD](tasks/prd-portfolio-frontend-refactor.md) · [master PRD](../design-system/tasks/prd-frontend-architecture-modernization.md) · revision 6, scope APP-001. Local comparison base — corysiebler.com on codex/frontend-refactor at f885f6b43e401adaf7871e7f246ab489520ebe62.

Preserve brand, routes, public contracts, existing supported data and security boundaries. Exclude unrelated upgrades, backend rewrites, new auth behavior, production checks, publication, deployments and changes to game or optimization rules. Keep existing work and evidence intact. No universal framework, store, form library or visual theme.

## Execution readiness

Unattended readiness: ready

**Revision 6 evidence** — Typecheck and 84 tests passed.

**Runtime selection** — On Galena use `export PATH="$HOME/Repositories/design-system/.tools/bin:$HOME/.nvm/versions/node/v26.15.1/bin:$HOME/.bun/bin:$PATH"` for the verified npm 12.2.3 launcher, Node 26.15.1 and Bun 1.5.0. Keep retired runtimes removed.

## Galena browser verification

Only Brave and native Safari count for this refactor. Run the same safe scenarios in both at narrow and wide sizes. Record the browser version, viewport, inputs, state and result independently. Earlier browser evidence is historical and does not qualify this pair. Disable automatic fallback in the harness. Keep keyboard, focus, status, interruption, recovery, accessibility and responsive checks. Use touch, forced colors and motion settings where supported and report missing coverage explicitly. Keep secure cookies and use trusted local HTTPS for private journeys when required.

- Brave — configure Playwright with executablePath `/Applications/Brave Browser.app/Contents/MacOS/Brave Browser` and an isolated profile. Four design-system smoke cases passed on Galena with Brave 159.1.101.66. Other applications still require their own runs.
- Safari — use /usr/bin/safaridriver on loopback. Close the owned W3C session after each run. Following the approved setup Safari 27.2 passed the same four scenarios. Both browsers activated Check with Enter, exposed a visible Ready button, avoided horizontal overflow and reported zero axe violations in main on Vite and Next at 480 and 1280 CSS pixels. These results qualify the harness only.

Before running browser scripts, the first affected story must adapt existing browser-specific launchers or supply equivalent automation for these two targets. US-004 owns the complete paired result. A single passing target cannot close the gate.

Revision 6 · Local preparation complete. Recheck group E at launch. [Portfolio authority and scope](../design-system/tasks/plan-frontend-architecture-modernization.md)

Historical qualification — Isolated Node 22.14.0, original dependencies. Typecheck and all 84 Vitest tests passed. Shared UI guidance now accommodates feature ownership.

**Authority** — The user approved groups A–F in revision 3 for preparation and the bounded changes specified for later implementation. The revised Brave and Safari scope supersedes prior browser selection. No repeated approval for unchanged scope. Implementation awaits an explicit launch, which covers scoped local commits. No publication, push, release, deployment or production changes.

**Runtime** — Codex on macOS arm64. The active dotfiles workspace required per-command escalation outside its write roots. Group E was verified for preparation through noninteractive automated review. Branch and HEAD matched, Git author identity resolved, the index was unstaged and unlocked, worktree and Git metadata were writable, and git add --dry-run succeeded. Browser and test processes ran without further prompts after Safari setup. Readiness depends on continued noninteractive access. Stop if manual intervention becomes mandatory. At launch confirm the target and its Git metadata are writable under the active policy, local test processes and tools can run without human prompts, and independent reviewer and follow-up support remain available. Never disable controls. Recheck branch, HEAD, staged state and ownership of prepared files before starting. Keep unrelated work outside the candidate.



## Approach and dependencies

Consume the verified local DLS builds before shared control integration. No registry publishing. Dependency edges below follow data or component ownership. Independent stories can proceed separately once qualified. US-004 owns all combined behavior and recovery. Keep tests with features and protect the original business rules throughout.

### US-000 — Dependency baseline
- [ ] Story complete
- Priority: 0
- Depends on: none
- Requirements: FR-014 and consolidated proposal F. Tooling evidence above describes the original baseline. Approved A–F scope applies. Recheck the version matrix at launch.
- Relevant paths: package.json. Preserve local workspace references.
- Recommended agent: @reviewer for early independent review of compatibility and lock changes.
- Review risk: High. Common runtime changes can invalidate every downstream check.

#### Acceptance criteria
- [ ] Target Node 26.15.1 with Bun 1.5.0. Audit the pettier declaration and test résumé print styling.
- [ ] Compare the existing full gate against the pinned candidate in isolation before mixing in UI changes. Use the same safe fixtures, preserve strict checks and report pre-existing failures. For new packages use the scaffold smoke checks until the product gate exists.
- [ ] Where applicable, regenerate only the native lock and verify a clean bun install --frozen-lockfile or npm ci in an isolated checkout. Check declared versus resolved versions, peer compatibility and the project checks listed below. Keep the upgrade independently reversible. No implicit engine, service or production changes.

| Public package | Committed declaration or proposal | Proposed exact target |
| --- | --- | --- |
| @eslint/eslintrc | ^3.3.5 | 3.3.7 |
| @eslint/js | ^9.39.4 | 9.39.5 |
| @tailwindcss/postcss | ^4.3.0 | 4.3.5 |
| @testing-library/react | ^16.3.2 | 16.3.3 |
| @types/node | ^20.19.41 | 26.6.12 |
| @types/react | ^19.2.17 | 19.3.4 |
| @types/react-dom | ^19.2.3 | 19.3.0 |
| @vitejs/plugin-react | ^4.7.0 | 6.3.1 |
| baseline-browser-mapping | ^2.11.0 | 2.11.45 |
| clsx | ^2.1.1 | 2.1.1 |
| eslint | ^9.39.4 | 9.39.5 |
| eslint-config-next | 16.4.1 | 16.5.3 |
| eslint-config-prettier | ^10.1.8 | 10.2.0 |
| eslint-plugin-import | ^2.32.0 | 2.32.0 |
| eslint-plugin-jsx-a11y | ^6.10.2 | 6.10.2 |
| eslint-plugin-prettier | ^5.5.5 | 5.5.7 |
| eslint-plugin-react | ^7.37.5 | 7.37.5 |
| eslint-plugin-react-hooks | ^5.2.0 | 7.1.1 |
| husky | ^8.0.3 | 9.1.7 |
| jsdom | ^26.1.0 | 31.3.0 |
| lint-staged | ^15.5.2 | 17.7.0 |
| next | 16.4.1 | 16.5.3 |
| next-cloudinary | ^6.17.5 | 7.1.1 |
| pettier | ^1.1.0 | review for removal |
| postcss | ^8.5.23 | 8.5.35 |
| prettier-plugin-tailwindcss | ^0.6.14 | 0.8.1 |
| react | ^19.2.6 | 19.3.1 |
| react-dom | ^19.2.6 | 19.3.1 |
| tailwindcss | ^4.3.0 | 4.3.5 |
| typescript | ^5.9.3 | 6.0.3 |
| typescript-eslint | ^8.59.4 | 8.76.0 |
| vite | ^7.3.7 | 8.4.4 |
| vite-tsconfig-paths | ^5.1.4 | 6.1.1 |
| vitest | ^4.1.12 | 5.1.2 |
| zustand | ^5.0.13 | 5.1.0 |


### US-001 — Workspace ownership
- [ ] Story complete
- Priority: 1
- Depends on: US-000
- Requirements: APP-001.1
- Relevant paths: app/layout.tsx, components/organisms/WorkspaceHeader, components/molecules/ThemeControl, lib/theme.ts, components/templates
- Recommended agent: @reviewer for independent assessment. Main session owns implementation.
- Review risk: Routine scoped interaction. Perform staged self-review.

#### Acceptance criteria
- [ ] Separate professional profile, portfolio and résumé content from layouts. Trace legacy navigation imports before retirement and give the active navigation one visibility owner.
- [ ] Traverse home, project, back and résumé with keyboard and browser history. Verify section tracking, skip focus and direct URLs.
- [ ] Add automated coverage for this fixture and run `bun run test`. Apply the rendered procedure for visible changes.

### US-002 — Theme preference
- [ ] Story complete
- Priority: 2
- Depends on: US-000
- Requirements: APP-001.2
- Relevant paths: app/layout.tsx, components/organisms/WorkspaceHeader, components/molecules/ThemeControl, lib/theme.ts, components/templates
- Recommended agent: @reviewer for independent assessment. Main session owns implementation.
- Review risk: Routine scoped interaction. Perform staged self-review.

#### Acceptance criteria
- [ ] Share preference parsing across pre-paint initialization and the selector. Preserve system fallback and cross-tab updates.
- [ ] Change themes in another tab, reload with storage denied and check the initial theme against the hydrated control.
- [ ] Add automated coverage for this fixture and run `bun run test`. Apply the rendered procedure for visible changes.

### US-003 — Readable portfolio
- [ ] Story complete
- Priority: 3
- Depends on: US-000
- Requirements: APP-001.3
- Relevant paths: app/layout.tsx, components/organisms/WorkspaceHeader, components/molecules/ThemeControl, lib/theme.ts, components/templates
- Recommended agent: @reviewer for independent assessment. Main session owns implementation.
- Review risk: Routine scoped interaction. Perform staged self-review.

#### Acceptance criteria
- [ ] Use shared focus and action styles selectively. Retain workspace identity, readable metadata, project imagery and print hierarchy.
- [ ] Follow a long project title to the résumé at zoom and emulate print. Check headings, contact links and print content remain visible.
- [ ] Add automated coverage for this fixture and run `bun run test`. Apply the rendered procedure for visible changes.

### US-004 — Integrated acceptance
- [ ] Story complete
- Priority: 4
- Depends on: US-000, US-001, US-002, US-003
- Requirements: APP-001.1–3, FR-014 and all listed FR and VR criteria
- Relevant paths: app/layout.tsx, components/organisms/WorkspaceHeader, components/molecules/ThemeControl, lib/theme.ts, components/templates
- Recommended agent: @reviewer for independent assessment. Main session owns implementation.
- Review risk: High due to shared contracts, state integrity or integration. Require independent staged review.

#### Acceptance criteria
- [ ] Verify all three scenarios end to end with the same candidate and applicable shared requirements. Preserve previous successful flows while exercising the documented failures.
- [ ] app/globals.css moves .workspace-button up 3px on hover. Check flicker at the target boundary and focus geometry. Move only its face on fine pointers. Check muted 10–11px labels with fallback fonts and during theme changes. Repeat the source audit in the running product and assert the specified recovery and interface outcomes.
- [ ] Run the full gate and rendered procedure below. Require independent integrated review against the confirmed base before scoped local delivery.

## Verification and coverage

US-000 owns FR-014. US-001 through US-003 own their respective PRD scenarios, including fixture automation. US-004 owns the combined outcome, module boundaries, regression checks and every applicable master gate. Inspect imports and changed consumers for cycles, duplicated state and client exposure. Use synthetic inputs and fake external transports. Require the expected observable results above, green project checks and independent review. Preserve failures.

Full local gate

```sh
bun run lint && bun run tsc --noEmit && bun run test && bun run build
```

Apply the paired Brave and Safari procedure to the local Next.js app via bun run dev. Replay the same fixture narrow and wide, with zoom, keyboard, touch, forced colors, reduced motion and supported themes. Check roles, focus, status counts, bounds, computed contrast and snapshots. Exercise press, drag-off, cancelled transitions and fallback fonts as applicable. Use verify-interface for rendered evidence.

Where corners share tight paired edges, derive the inner radius as max(0, outer radius − actual inset). Include the border, padding and intervening offsets once per axis. Measure the rendered curves at each density. Keep independent wide gaps, squares and pills intentional. Preserve readable solid surfaces without blur. Check gradients over busy imagery and keep optional texture clear of text.

Keep the hit box, focus ring and accessible name stable. Move a child face for press depth, reserve one icon slot and keep text sharp. Announce confirmed results once. Cancel old timers and ignore superseded responses. Handle drag-off, keyboard release and interrupted transitions without waiting for transitionend. Use immediate reduced-motion states. Show real progress or an indeterminate state. Avoid hiding essential controls behind hover.

Inspect grid track and child minimum widths, loaded and fallback fonts, aligned numeric baselines, sticky controls and mobile keyboard clearance. Use growing minimum heights where content expands. Compare equivalent data with and without decoration. Apply these checks only where relevant. Example animation timings and decorative effects are optional.

Shared scope — FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011, FR-012, FR-013. Verification references VR-001 through VR-015 as applicable in the local PRD. Each story maps to its same-numbered requirement or integrated verification. All prerequisites precede consumers, no dangling or cyclic edges. Execution readiness remains separate from coverage.
