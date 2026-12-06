# AASTU Rainwater Harvesting & Clean Water Dashboard

A public JavaScript web dashboard for monitoring rooftop rainwater collection, filtration performance, storage tank capacity, and potable water quality at Addis Ababa Science and Technology University (AASTU).

## Water Quality & System Standards
Thresholds follow World Health Organization (WHO) drinking-water quality guidelines:
- **pH:** `6.5 – 8.5` (safe neutral range)
- **Turbidity:** `≤ 1.0 NTU` ideal (`< 5.0 NTU` maximum acceptable after filtration)
- **Total Dissolved Solids (TDS):** `< 600 mg/L` optimal palatability (`< 1000 mg/L` upper limit)
- **Storage Volume:** Cubic meters (`m³`) and percentage fill (`%`)
- **Flow Rate:** Liters per minute (`L/min`)

## Dashboard
The responsive dashboard summarizes rainwater collection, tank capacity, rainfall, and simulated water-quality readings. It includes a 24-hour flow chart, storage visualization, and recent system activity. Sensor readings are illustrative demo data; the dashboard is not connected to live campus hardware.

## Run locally
Clone this repository:
   ```bash
   git clone https://github.com/amanuelfan/aastu-rainwater-harvesting-dashboard.git
   cd aastu-rainwater-harvesting-dashboard
   ```
Open `index.html` in a browser, or serve the repository root with any static web server.

## Deployment
The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the static site to GitHub Pages when changes are pushed to `main`. It can also be started manually from the repository's Actions tab. The repository must allow GitHub Actions to deploy Pages.