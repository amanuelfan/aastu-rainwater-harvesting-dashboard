# AASTU Rainwater Harvesting & Clean Water Dashboard

A public JavaScript web dashboard for monitoring rooftop rainwater collection, filtration performance, storage tank capacity, and potable water quality at Addis Ababa Science and Technology University (AASTU).

## Water Quality & System Standards
Thresholds follow World Health Organization (WHO) drinking-water quality guidelines:
- **pH:** `6.5 – 8.5` (safe neutral range)
- **Turbidity:** `≤ 1.0 NTU` ideal (`< 5.0 NTU` maximum acceptable after filtration)
- **Total Dissolved Solids (TDS):** `< 600 mg/L` optimal palatability (`< 1000 mg/L` upper limit)
- **Storage Volume:** Cubic meters (`m³`) and percentage fill (`%`)
- **Flow Rate:** Liters per minute (`L/min`)

## Project Structure
- `index.html` — Dashboard layout and telemetry cards
- `style.css` — Responsive styling and safety status indicators
- `app.js` — JavaScript sensor simulation, WHO threshold checks, and live updates

## How to Run
1. Clone this repository:
   ```bash
   git clone https://github.com/amanuelfan/aastu-rainwater-harvesting-dashboard.git
   cd aastu-rainwater-harvesting-dashboard
   ```
2. Open `index.html` in your browser, or serve the project locally with a static server.