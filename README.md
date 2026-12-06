# AASTU Rainwater Harvesting Dashboard

A responsive demonstration dashboard for rainwater collection, storage, and water-quality indicators at Addis Ababa Science and Technology University (AASTU).

## Run locally

The project is static and has no build step or package dependencies. Open `index.html` in a browser, or serve the repository root with any static web server, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Dashboard readings

The current interface uses simulated readings, not connected sensors. Values update automatically every 15 seconds; use the refresh button to generate a new sample. The configured ranges are informational display references:

- **pH:** 6.5–8.5, with a narrower monitor band near the edges.
- **Turbidity:** below 1 NTU is the display target; 5 NTU triggers an attention state.
- **Total dissolved solids (TDS):** 600 mg/L is used as a palatability monitor threshold and 1,000 mg/L as an upper display reference; TDS is not presented as a health-based guideline.

These indicators cannot determine whether water is potable. Do not use the demonstration values to make treatment, health, or drinking-water decisions.

## Project files

- `index.html` — dashboard structure and accessible labels.
- `style.css` — responsive layout and visual system.
- `app.js` — simulated readings and status indicators.

## Deployment

No hosting provider or deployment workflow is configured in this repository. Choose and configure a static hosting provider before deploying; the dashboard itself requires only the three static files above.
