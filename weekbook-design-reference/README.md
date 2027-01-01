# ClubPortalAI design reference

[Open the reference](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/) to find the shared styling defaults and illustrated interaction patterns. The examples use local synthetic data.

## Building from a pattern

1. Start with [Foundations](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#foundations). Use its CSS variables for sizing, color, spacing and focus. The Connected and Registration measurements under Screens document the original prototypes.
2. Use one primary action per task. Use the [segmented switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#segmented-switch) to change views inside a section. Use [tabs](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#tabs) for the main sections of a record. Use an [on/off switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#billing-switch) for one reversible setting and a checkbox for a choice submitted with a form.
3. Keep a simple filter inline. Use a centered dialog for several filters, a short edit or a short review. Use a full page for a record or multi-step workflow. Apply the same choices on phones.
4. Open a control or pattern for its example, rules and source links. Copy HTML copies the sample markup. See [styles.css](styles.css) for presentation and [catalog.js](catalog.js) for local preview behavior. Use the existing React components in the app and follow the owning Issue and app contracts for actual behavior.

## Maintaining the reference

The static page uses the Barlow fonts from the sibling Registration prototype. Serve the gallery root when previewing locally.

Add examples to [controls.js](controls.js), [feedback.js](feedback.js) or [patterns.js](patterns.js). Each entry has a stable ID for direct links, a title, a group, a decision rule, sizing or interaction guidance, search terms, synthetic preview markup and source links. Reuse the existing variables and controls. Keep the gallery easy to search by including common names in the search terms.

Verify search, direct links, keyboard behavior, narrow widths, error and disabled states, and copied code before publishing.
