# ClubPortalAI design reference

[Open the reference](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/) for a working [Weekbook Connected](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-connected/) dashboard with synthetic data. **Pages** returns to the dashboard. **Browse** or the slash key opens the search index. Each page ends with design notes, reusable HTML and links to the other page patterns.

## Start with a whole page

Choose the nearest working example before selecting individual controls. Keep its information order, title scale, section spacing, row alignment, destinations and phone behavior. Keep the page background visible between sections. Use dividers for repeated items and a panel only when it groups a record, isolates a form or highlights the next event.

- [Dashboard](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#dashboard-priority) puts the pending decision above the week. The selected day controls the agenda. The single featured event repeats a schedule destination, so it drops out at 620 px and below.
- [Athletes](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#family-workspace) keeps the portrait, club, team and chosen athlete together. The schedule link carries that selection forward. Restricted billing stays separate from activity access.
- [Schedule](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#schedule-and-calendar) uses a compact filter and date-aligned event rows with one destination per row. [Messages](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#inbox-and-thread) keeps the conversation beside the inbox on desktop and opens it with a back action on phones.

The header contains reference navigation. Use the navigation of the destination workspace in the product. Keep the existing orange action, single input focus outline, light and dark palettes, two switch patterns and top-right card menu. The examples use local preview interactions only. No payment, enrollment or message is submitted.

## Building from a pattern

1. Check [Foundations](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#foundations). Use its CSS variables for sizing, color, spacing and focus. The Connected and Registration measurements under Screens document the original prototypes.
2. Use one primary action per task. Use the [segmented switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#segmented-switch) to change views inside a section. Use [tabs](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#tabs) for the main sections of a record. Use an [on/off switch](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#billing-switch) for one reversible setting and a checkbox for a choice submitted with a form.
3. Keep a simple filter inline. Use a centered dialog for several filters, a short edit or a short review. Use a full page for a record or multi-step workflow. Apply the same choices on phones.
4. Open a control or pattern for its example, rules and source links. Copy HTML copies the sample markup. See [styles.css](styles.css) for presentation, [connected.js](connected.js) for the shared page examples and [catalog.js](catalog.js) for the gallery and control behavior. Use the existing React components in the app and follow the owning Issue and app contracts for actual behavior.

## Row and card actions

Use the [vertical ellipsis menu](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#vertical-ellipsis) for secondary actions on one record. Place the button directly inside `.panel.action-card` to pin it 8 px from the top and right inner edges. In tables, use the last column. Keep the primary action visible. Name the record in the button label and omit actions the user cannot perform. Hide the trigger when the menu would be empty.

For a static preview, give each trigger and menu unique IDs, load [action-menu.js](action-menu.js) and call `wireActionMenu(trigger)` once per button. The edit and archive dialogs in [catalog.js](catalog.js) change only sample data. Use the app’s shared dropdown menu for application code.

## Badges and unread counts

The [badge guide](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#alerts-and-status) shows all five colors, a read-state example and exact measurements. Expand **Badge colors** in Foundations to copy each theme’s text and fill values.

- Use `.badge` alone for neutral history (Archived, Closed). Add `.badge--success` for active or confirmed results, `.badge--attention` for drafts and pending work, `.badge--information` for context or type, and `.badge--danger` for confirmed failures or missed deadlines. Due becomes Overdue only after the deadline.
- Keep the blue Announcement label and icon after reading. The orange `.unread-count` shows a positive number with a screen reader description. At zero, hide the number and return the subject to regular weight.
- The Messages header counts only unread announcements. Each group shows its own unread chat count. The examples in [connected.js](connected.js) share simulated read state until reload.

## Light and dark mode

The header defaults to System and follows changes to the device theme. Light and Dark save a preference for this reference in the current browser. Choosing System clears it. The original Weekbook screenshots keep their source colors.

[Foundations](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#color) shows the active colors. Select **Copy CSS variables** to get both palettes and the mobile sizes. Use the named properties from [styles.css](styles.css) and set `data-theme="dark"` on the root for dark mode. Use `data-surface="dark"` for a dark region in a light page. [theme.js](theme.js) applies the preference before the first paint.

Keep primary buttons orange with dark text. Use `--action` for underlined links and action focus outlines. It resolves to ink on light surfaces and orange on dark surfaces. Keep the same sizing, layout and interactions across modes.

Use one 3 px focus outline. On controls, a −1 px offset covers the existing border without resizing the control. Suppress hover shadows while the outline is visible. Use the surface text color on primary buttons. On inline links, replace the underline with the outline at a 2 px offset.

Use `--field-focus` and `--field-focus-bg` whenever an input has focus. Apply `.input` to text fields, [dropdowns](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#selects), [date and time fields](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-design-reference/#calendar-otp) and file pickers. Leave native popups to the browser. Keep read-only backgrounds unchanged and preserve the red outline for invalid fields.

For checkboxes, radios and on/off switches, highlight the containing label. For sliders, highlight the `.range-control` wrapper. For filters and segmented switches, highlight the focused option. Keep the checkmark, thumb and selected value visible. Draw the outline only once per target.

## Maintaining the reference

The static page uses the Barlow fonts and club mark from the sibling Registration prototype and the same sample portraits as Connected from the parent portal. Serve the gallery root when previewing locally.

Add examples to [controls.js](controls.js), [feedback.js](feedback.js) or [patterns.js](patterns.js). Each entry has a stable ID for direct links, a title, a group, a decision rule, sizing or interaction guidance, search terms, synthetic preview markup and source links. Reuse the existing variables and controls. Keep the gallery easy to search by including common names in the search terms.

Verify search, direct links, keyboard behavior, narrow widths, error and disabled states, and copied code before publishing.
