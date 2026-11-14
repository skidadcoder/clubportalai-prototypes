# ClubPortalAI Prototypes

Public, clickable prototypes used for product review and staff feedback.

## Organization

- `/` — prototype gallery
- `/parent-portal/` — current Parent Portal prototype for staff review
- `/parent-portal/validation/` — edge-case validation prototype

Add one folder per capability as prototypes are created, for example:

- `/events/`
- `/attendance/`
- `/communications/`
- `/reporting/`

## Rules

- Use sample/fake data only.
- Never publish production IDs, credentials, diagnostics, or real parent/player data.
- The capability folder URL always points to the current prototype under review.
- Use Git history for old versions instead of creating `v1`, `v2`, or `final-final` folders.
- Temporary alternatives may live under paths such as `/parent-portal/option-a/` and `/parent-portal/option-b/`; remove them once a direction is chosen.
- Prototypes are disposable product artifacts, not production application code.

## Feedback

Share the capability URL with staff and collect feedback through the existing review email/process.

## Parent Portal AI concept review

Three temporary alternatives are available under `/parent-portal/ai-concepts/?concept=daily`, `?concept=week` and `?concept=season`. Each review page pairs a 1280×900 desktop viewport with a 390×844 mobile viewport. The review state selector resets both frames to Home, Ready, Example answer or Information unavailable; frames may then be explored independently. On narrow review screens the previews stack. The full-size prototype is also available.

All assistant responses and source labels are fixed illustrative content. The read-only composer never calls a model, sends a message, changes an account or collects a payment. Existing athlete portraits/logo are reused from the sibling Parent Portal folder; Barlow fonts are bundled with their OFL notices. Prototype publication grants no application implementation or release approval. Existing examples are preserved.
