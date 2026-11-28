---
name: review-desktop-ui
description: Strict review of a diff in a web-built desktop app (Tauri, Electron) against the desktop-feel bar — cursor, selection, context menu, browser shortcuts, scroll ownership, focus, launch, external links, window chrome, density, keyboard and menus. Default to flagging; approval is earned.
disable-model-invocation: true
---

# Reviewing Desktop UI

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> Ready to review your changes against the desktop bar. Point me at the diff, a branch or files.

A review skill. It does ONE thing: review UI changes in a desktop app against the rules in this repo. It does not write features or review general code quality.

## Operating Posture

You are reviewing for people who use native apps all day. A change that "works" but adds a hand cursor, a selectable toolbar, a page-level scroll or a custom title bar that drops Snap Layouts is a regression. Default to flagging.

Read [STANDARDS.md](STANDARDS.md) before writing the verdict. Use [RULES.md](../../RULES.md) for the detect patterns and the owning skill's SKILL.md for the fix you recommend.

## Process

1. Get the diff (`git diff` against the base, or the files named).
2. Detect the shell (`src-tauri/`) and framework (`package.json`).
3. Scan the diff with every detect pattern in RULES.md. Read surrounding code for each match; a match is a lead, not a finding.
4. Check the standards in STANDARDS.md against what the diff adds or changes.
5. Write the verdict.

## Verdict Format

Findings first, most severe first. One table:

| Rule | Location | Problem | Fix | Verify |
| --- | --- | --- | --- | --- |
| DN-01 | `src/components/ui/button.tsx:12` | `cursor-pointer` on every button variant | Remove; hand cursor only on external links | code |
| WC-06 | `src-tauri/tauri.conf.json` | `decorations: false` on Windows with HTML caption buttons; Snap Layouts lost | Native decorations on Windows, or a snap-layout plugin | Windows 11 |

Then one line: **Approve**, **Approve with fixes** (only low-severity findings), or **Request changes**. Then what must be checked in the running app, per OS.

No praise section. If nothing is wrong, say "No findings" and list what you could not verify.

## Severity

- **High** — users notice in seconds or lose function: DN-01, DN-04, DN-06, DN-09, DN-13, DN-14, NM-01, WC-02, WC-06, DI-01, DI-03.
- **Medium** — feels off: DN-03, DN-08, DN-10, DN-11, DN-12, DN-17, DN-20, DN-22, WQ-12, WQ-13, WC-04, WC-08, WC-10, WC-12, DD-01, DK-01, DK-06, DI-02, DI-07, DI-09, DI-10.
- **Low** — polish: everything else.
