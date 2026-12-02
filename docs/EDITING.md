# Editing the project

## Where to make changes

- Wording and permission codes: js/data/catalog.js.
- Booking systems, groups and multi-step definitions: js/data/definitions.js.
- Required access and company restrictions: js/logic/dependencies.js and js/data/catalog.js.
- Menu grouping and ordering: js/data/permission-items.js.
- People and exact starting assignments: js/data/people.js. Keep its deterministic seed and original corrections to reproduce the source.
- Table and filter rendering: js/ui/render.js.
- Edit/cascade confirmation logic: js/actions/permission-actions.js.
- Review, acknowledgement and save: js/ui/review.js.
- Bulk previews: js/ui/bulk-edit.js.
- Reset, keyboard shortcuts and control bindings: js/app/events.js.
- Design colours and typography: css/base.css and css/fonts.css.
- Mobile layout: css/responsive.css.

## Important implementation details

Scripts share one classic JavaScript scope; they are separated by responsibility, with their dependency order listed in index.html. Do not load them asynchronously or convert one file to a module independently.

The source fixture includes the original incomplete Sara/Davide assignments. They are preserved intentionally, rather than silently repaired during packaging. Dependency repair happens only through a user action.

The original local-storage key is retained, so existing preview drafts may appear. Use Reset example to compare the initial source dataset.

Run node scripts/check-project.mjs after editing. It verifies source-data equality, JavaScript syntax, and local asset references. For intentional data changes, review and explicitly update the fixture.
