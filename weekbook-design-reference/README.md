# ClubPortalAI design reference

This is a standalone draft reference for the [prototype gallery](https://skidadcoder.github.io/clubportalai-prototypes/). The [Connected](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-connected/) and [Registration](https://skidadcoder.github.io/clubportalai-prototypes/weekbook-registration/) prototypes supply the visual examples. The [app interaction standards](https://github.com/clubportalai/club-ops/blob/main/docs/domain/product.md#interaction-standards) supply the behavior rules.

## Use the reference

Start with the foundation measurements in `index.html`. The comparison records the prototypes' observed values. Shared sizing choices are draft defaults. In the catalog, open **View example code** to copy the exact preview markup. Use the app source links to find the React component to reuse in the application.

The public examples use synthetic data. The site uses static files and local preview interactions. The same-repository Registration prototype supplies the Barlow fonts.

## Browse or maintain the code

- `styles.css` defines the design values and styles the example markup.
- `controls.js`, `feedback.js`, and `patterns.js` define the examples for their catalog groups.
- `catalog.js` renders the gallery and handles search, copy, and preview interactions.
- `assets/` contains screenshots captured from the published Weekbook prototypes.

To add an example, give it a stable ID, plain-language guidance, searchable names for the controls it covers, synthetic preview markup, and links to the shared app components. Include the states and mobile changes that affect how a person completes the task. Open the page from a static server, try the preview, and read the copied markup before publishing.
