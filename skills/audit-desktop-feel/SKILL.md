---
name: audit-desktop-feel
description: Read-only audit of a whole web-built desktop app (Tauri, Electron) against every desktop-feel rule, written as prioritized, self-contained plans that another agent or a cheaper model can execute. Use when the user wants to know why the app "feels like a website" across the board, wants a survey before a polish pass, or wants work they can hand off.
disable-model-invocation: true
---

# Auditing Desktop Feel

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> Ready to audit the app. I'll read the codebase, change nothing, and write plans you can hand off.

**Read-only.** This skill never edits app code. Its output is plan files.

## Process

Follow [AUDIT.md](AUDIT.md) step by step. In short:

1. Detect shell, framework, OS targets (Tauri bundle targets, or electron-builder / Electron Forge targets) and component library.
2. Run every detect pattern from [RULES.md](../../RULES.md) across the codebase. Confirm each match by reading the code.
3. Group confirmed findings into plans: one plan per area that one agent can finish in one sitting (for example "shell CSS", "window frame on Windows", "density tokens").
4. Write each plan with [PLAN-TEMPLATE.md](PLAN-TEMPLATE.md) to `desktop-feel-plans/NN-<slug>.md` in the project.
5. Write `desktop-feel-plans/README.md`: the plans in priority order, one line each, with severity and the OSes each needs for verification.

## Priority

1. High-severity rules (see `review-desktop-ui`) that affect every screen.
2. Window frame and launch — seen on every open.
3. Integration (single instance, unsaved changes on quit) — rare but costly when it fails.
4. Density and keyboard — seen constantly, larger change.
5. Low-severity polish.

Within a level, cheaper plans first.

## Output

Tell the user how many plans were written, list them in priority order, and name what you couldn't assess without running the app.
