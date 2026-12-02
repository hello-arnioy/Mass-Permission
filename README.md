# Mass Permission — Interactive Design

Unzip the whole folder, then open **index.html** in your browser. Keep the folders together. No installation, build step, or internet connection is required.

## Folder guide

- **index.html** — page structure and ordered stylesheet/script references.
- **css/** — separate fonts, base styles, layout, table, dialogs/components, theme, responsive rules, and permission-specific refinements.
- **js/data/** — original permission codes, labels, systems, groups, flows, people, and starting assignments.
- **js/logic/** — dependency rules and permission calculations copied from the supplied file.
- **js/app/** — preview state, navigation, storage, and event wiring.
- **js/actions/** — permission editing and confirmation behavior.
- **js/ui/** — table rendering, dialogs, review/save, dependency repair, bulk editing, and help.
- **assets/** — separate brand graphics, icons, profile image, and Plus Jakarta Sans fonts.
- **docs/** — editing notes and interaction guide.
- **tests/fixtures/source-data.json** — exact reference data from Mass-Permission-Redesign.html.
- **scripts/** — optional local server and source-data checker.

## Optional commands

Requires Node.js 18 or later; no packages to install.

```sh
node scripts/check-project.mjs
node scripts/serve.mjs
```

The server opens the project at http://127.0.0.1:4174.

## Data and behavior

The project retains all **172 permission codes, 24 sample people, 13 flows, 17 multi-choice groups**, original assignments, company-only restrictions, and dependency rules. Inactive groups remain available under “Show unused permissions.”

Edits save only in this browser. No live account is connected. Use **Reset example** to restore the supplied starting data. The source contains no historical save timestamps, so unchanged rows show “—”.

JavaScript uses ordered deferred scripts so the page also works directly from disk. Preserve script order in index.html; shared declarations intentionally remain available across files.
