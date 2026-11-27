# Continuation plan corrections

## Objective

Make `PLAN.md` a reliable handoff by removing superseded work, fixing dependencies, and distinguishing verified branch work from production and owner decisions.

## Problem and why

The plan mixes old pre-library instructions with current work. Some phases repeat completed tasks, use past target dates, or describe branch-only changes as shipped. It also contains roadmap actions that conflict with the repository's no-data-capture rule.

## Scope and constraints

- Correct only claims supported by repository files, task evidence, or committed branch state.
- Distinguish production facts last verified on 2026-11-26 from later branch-only work.
- Remove superseded Phase 0 instructions and mark collection-driven guide navigation complete in Phase 7.
- Consolidate overdue Search Console timing into one current verification task; do not infer current indexing or performance.
- Preserve the owner's six-card RelatedGuides decision and update the stale breadcrumb handoff.
- Mark GA4 blocked by `AGENTS.md`'s no-data-capture/cookieless-analytics constraint; do not authorize tracking or consent UX.
- Mark redirect URL mapping, Search Console state, owner actions, Cloudflare state, and old native-review authority as unverified/historical where current evidence is unavailable. Do not invent outcomes or reconstruct authority commands.
- Clarify Phase 9 reuses the existing 1RM, BMI, and TDEE pages; remaining calculator pages are additions, not duplicates.
- Keep edits limited to the requested plan and the directly contradictory breadcrumb handoff.

## Authorized scope

- `PLAN.md`
- `odd/tasks/article-hub-breadcrumb.md`
- `odd/tasks/plan-audit-corrections.md`

## Route and trigger

- Route: delegated direct, one bounded documentation writer.
- Trigger: audit found multiple cross-section corrections and one related task handoff that must stay aligned.
- Documentation verification: read back edited sections and run `git diff --check`; no code or production build changes are planned.

## Checklist

- [x] **PAC-1** — Correct stale statuses, duplicated timing, dependency order, policy conflict, and handoff instructions without resolving owner decisions.

## Acceptance criteria

- No completed work is presented as pending or as newly deployed.
- No branch-only work is described as live in production.
- Stale fixed dates and duplicated Search Console tasks are consolidated without claiming current external results.
- GA4 remains blocked unless the owner changes the repo's analytics policy.
- Old native-review notes are clearly historical and cannot be mistaken for a runnable command.
- Owner-only and external-state items remain explicit open checks.

## Checks

- Structural readback of every edited range in all three modified Markdown files.
- `git diff --check` passes.
- No build, deployment, account access, or external-state checks are required or authorized by this task.

## Progress

- Task started on branch `feat/article-structured-data` at HEAD `51faeb1`; correction work-unit commit is `9ae8987`.
- Recent article work is committed locally but not pushed or deployed.
- Parent verified current `PLAN.md` sections and `AGENTS.md` analytics constraint; explorer mapped the full plan and cross-references.
- Removed the obsolete Phase 0 instructions; marked the guide hub/navigation complete and retained the bilingual route-manifest cleanup as independent remaining work.
- Distinguished the article schema, visible breadcrumb and six-card RelatedGuides work as verified feature-branch changes pending delivery. Updated the breadcrumb handoff to record the owner's six-card decision on 2026-11-27.
- Reframed redirect mapping as a post-publish migration requiring archive-manifest evidence, sample validation and owner/content decisions for gaps; reframed image work for the next image surface; clarified reuse of the existing bilingual 1RM, BMI and TDEE routes.
- Consolidated Search Console timing into one current external review. Preserved the 2026-10-30, 12-URL submission only as a historical baseline before the 1,588-URL sitemap; current indexing, coverage and performance remain unverified.
- Blocked GA4 under the repo's no-data-capture/cookieless-analytics rule. Labeled native review and app status as historical/unverified where appropriate, kept owner-gated tasks open, and marked T17's overflow measurement as requiring reproduction.
- Replaced the stale resume sequence with branch-only delivery status and the next open Search Console and `llms.txt` items.
- Parent review verified further baseline facts in `188ace6`: article alternates, the `Abrir la app` CTA and the `lang-switch` assertion were already present, so only Article JSON-LD remains branch-only from that set. The Phase 3 CTA row is now complete without claiming a new code change.
- Replaced the stale 792-image implication with the 787 published bilingual guides / 787 unique hero paths; clarified that existing images are legacy and future frontmatter requirements apply to new entries.
- Preserved Search Console MCP as a possible independent read-only integration; its credentials and query status remain unverified and need owner authorization. Updated Phase 11 to 787 guides per locale / 1,574 files and documented the section → block → ranked same-locale fallback order.
- Reframed the Phase 6 ordering guard as an ongoing constraint for future additions rather than an incomplete pre-scale pilot step.
- Read back the edited ranges in `PLAN.md`, this task file and `odd/tasks/article-hub-breadcrumb.md`; `git diff --check` passed. No build or external verification was run.
- Documentation work-unit commit: `9ae8987` (`docs(plan): correct roadmap status and dependencies`).
- Committed-only RDD assessment against `188ace6`: `medium`, `review_due=false`, `under_budget` (1,101 changed lines); keep the review boundary at `188ace6`.

## Next step

PAC-1 is corrected and committed. Current Search Console, redirect mappings, Cloudflare/owner actions and the legacy native-review state remain explicitly unverified; resolve them only through their owner-authorized checks.
