# Site

Static documentation site for the skills, generated from the repo itself: `skills/*/SKILL.md`, `RULES.md` and `site/content.json`. No dependencies.

```bash
node site/build.mjs                                   # writes site/dist/
python3 -m http.server 4321 --directory site/dist     # preview at http://localhost:4321
```

- `content.json` holds what the skill files don't: groups and their order, card titles and taglines, "when to use", "pairs with", example prompts, which thumbnail and which demo a page shows.
- Symptom tables, rule titles, the first paragraph of each fix ("why"), detect patterns and verify targets come from the skill files and `RULES.md`. Edit those, rebuild, and the site follows.
- `assets/` is copied as-is: `style.css`, `app.js`, `icon.svg`.

Pages: overview, one page per skill (with an anchor per rule, e.g. `/skills/desktop-native/#dn-04`), and `/rules/` with a filter. ⌘K / Ctrl+K searches skills and rules.

The demo window on the overview and on the desktop-native, window-chrome and desktop-density pages switches between **Website** and **Desktop app**, and between a **macOS** and **Windows** frame.

Planned: a downloadable "Web vs Native" demo app for behaviors a browser can't show (native context menus, vibrancy, Snap Layouts).
