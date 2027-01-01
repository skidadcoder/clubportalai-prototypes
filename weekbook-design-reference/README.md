# ClubPortalAI design reference

[Open the reference](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/) to find the shared styling defaults and illustrated interaction patterns. The examples use local synthetic data.

## Building from a pattern

1. Start with [Foundations](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#foundations). Use its CSS variables for sizing, color, spacing and focus. The Connected and Registration measurements under Screens document the original prototypes.
2. Use one primary action per task. Use the [segmented switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#segmented-switch) to change views inside a section. Use [tabs](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#tabs) for the main sections of a record. Use an [on/off switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#billing-switch) for one reversible setting and a checkbox for a choice submitted with a form.
3. Keep a simple filter inline. Use a centered dialog for several filters, a short edit or a short review. Use a full page for a record or multi-step workflow. Apply the same choices on phones.
4. Open a control or pattern for its example, rules and source links. Copy HTML copies the sample markup. See [styles.css](styles.css) for presentation and [catalog.js](catalog.js) for local preview behavior. Use the existing React components in the app and follow the owning Issue and app contracts for actual behavior.

## Row and card actions

Use the [vertical ellipsis menu](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#vertical-ellipsis) for secondary actions on one record. Place the button directly inside `.panel.action-card` to pin it 8 px from the top and right inner edges. In tables, use the last column. Keep the primary action visible. Name the record in the button label and omit actions the user cannot perform. Hide the trigger when the menu would be empty.

For a static preview, give each trigger and menu unique IDs, load [action-menu.js](action-menu.js) and call `wireActionMenu(trigger)` once per button. The edit and archive dialogs in [catalog.js](catalog.js) change only sample data. Use the app’s shared dropdown menu for application code.

## Light and dark mode

The header defaults to System and follows changes to the device theme. Light and Dark save a preference for this reference in the current browser. Choosing System clears it. The original Weekbook screenshots keep their source colors.

[Foundations](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#color) shows the active colors. Select **Copy CSS variables** to get both palettes and the mobile sizes. Use the named properties from [styles.css](styles.css) and set `data-theme="dark"` on the root for dark mode. Use `data-surface="dark"` for a dark region in a light page. [theme.js](theme.js) applies the preference before the first paint.

Keep primary buttons orange with dark text. Use `--action` for underlined links and action focus outlines. It resolves to ink on light surfaces and orange on dark surfaces. Keep the same sizing, layout and interactions across modes.

Use one 3 px focus outline. On controls, a −1 px offset covers the existing border without resizing the control. Suppress hover shadows while the outline is visible. Use the surface text color on primary buttons. On inline links, replace the underline with the outline at a 2 px offset.

Use `--field-focus` and `--field-focus-bg` whenever an input has focus. Apply `.input` to text fields, [dropdowns](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#selects), [date and time fields](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#calendar-otp) and file pickers. Leave native popups to the browser. Keep read-only backgrounds unchanged and preserve the red outline for invalid fields.

For checkboxes, radios and on/off switches, highlight the containing label. For sliders, highlight the `.range-control` wrapper. For filters and segmented switches, highlight the focused option. Keep the checkmark, thumb and selected value visible. Draw the outline only once per target.

## Maintaining the reference

The static page uses the Barlow fonts from the sibling Registration prototype. Serve the gallery root when previewing locally.

Add examples to [controls.js](controls.js), [feedback.js](feedback.js) or [patterns.js](patterns.js). Each entry has a stable ID for direct links, a title, a group, a decision rule, sizing or interaction guidance, search terms, synthetic preview markup and source links. Reuse the existing variables and controls. Keep the gallery easy to search by including common names in the search terms.

Verify search, direct links, keyboard behavior, narrow widths, error and disabled states, and copied code before publishing.
