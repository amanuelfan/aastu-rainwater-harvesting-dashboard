"use strict";

const DEMO_INTERVAL_MS = 15_000;
const TANK_CAPACITY_M3 = 50;

const readings = {
  tank: 34.2,
  rainfall: 12.6,
  flow: 8.4,
  ph: 7.2,
  turbidity: 0.7,
  tds: 184,
};

const byId = (id) => document.getElementById(id);
let updateTimer;

function vary(value, amount, minimum, maximum, decimals = 1) {
  const next = value + (Math.random() * 2 - 1) * amount;
  return Number(Math.min(maximum, Math.max(minimum, next)).toFixed(decimals));
}

function setQualityStatus(id, value, state) {
  const element = byId(id);
  element.className = `quality-status${state === "watch" ? " watch" : state === "alert" ? " alert" : ""}`;
  element.textContent = state === "alert" ? "Attention" : state === "watch" ? "Monitor" : "In range";
  element.setAttribute("aria-label", `${value}; ${element.textContent}`);
}

function setReading(id, value, unit) {
  const unitLabel = document.createElement("span");
  unitLabel.textContent = unit;
  byId(id).replaceChildren(document.createTextNode(`${value} `), unitLabel);
}

function updateQuality() {
  byId("ph-value").textContent = readings.ph.toFixed(1);
  setReading("turbidity-value", readings.turbidity.toFixed(1), "NTU");
  setReading("tds-value", String(Math.round(readings.tds)), "mg/L");

  const phState = readings.ph < 6.5 || readings.ph > 8.5 ? "alert" : readings.ph < 6.8 || readings.ph > 8.2 ? "watch" : "normal";
  const turbidityState = readings.turbidity >= 5 ? "alert" : readings.turbidity >= 1 ? "watch" : "normal";
  const tdsState = readings.tds >= 1000 ? "alert" : readings.tds >= 600 ? "watch" : "normal";
  setQualityStatus("ph-status", `${readings.ph.toFixed(1)} pH`, phState);
  setQualityStatus("turbidity-status", `${readings.turbidity.toFixed(1)} NTU`, turbidityState);
  setQualityStatus("tds-status", `${Math.round(readings.tds)} mg/L`, tdsState);

  const hasAlert = [phState, turbidityState, tdsState].includes("alert");
  const hasWatch = [phState, turbidityState, tdsState].includes("watch");
  const status = byId("system-status");
  const check = document.querySelector(".status-check");
  status.textContent = hasAlert ? "Review indicators" : hasWatch ? "Monitor indicators" : "All systems normal";
  status.style.color = hasAlert ? "#b55c4f" : hasWatch ? "#b37b2e" : "";
  check.textContent = hasAlert ? "!" : hasWatch ? "!" : "✓";
  check.style.color = hasAlert ? "#b55c4f" : hasWatch ? "#b37b2e" : "";
  check.style.background = hasAlert ? "#fff0ed" : hasWatch ? "#fff5e6" : "";
}

function updateDashboard(announce = false) {
  readings.tank = vary(readings.tank, 0.25, 0, TANK_CAPACITY_M3, 1);
  readings.rainfall = vary(readings.rainfall, 0.2, 0, 35, 1);
  readings.flow = vary(readings.flow, 1.2, 0, 20, 1);
  readings.ph = vary(readings.ph, 0.08, 6, 9, 1);
  readings.turbidity = vary(readings.turbidity, 0.12, 0.1, 6, 1);
  readings.tds = vary(readings.tds, 12, 50, 1100, 0);

  const fill = Math.round((readings.tank / TANK_CAPACITY_M3) * 100);
  byId("tank-volume").textContent = readings.tank.toFixed(1);
  byId("tank-percent").textContent = `${fill}%`;
  byId("tank-progress").setAttribute("aria-valuenow", String(fill));
  byId("tank-progress").setAttribute("aria-valuetext", `${readings.tank.toFixed(1)} cubic meters, ${fill}% full`);
  byId("tank-progress").querySelector("span").style.width = `${fill}%`;
  byId("rainfall").textContent = readings.rainfall.toFixed(1);
  byId("flow-rate").textContent = readings.flow.toFixed(1);
  byId("last-updated").textContent = `Updated ${new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date())}`;
  updateQuality();

  if (announce) byId("announcements").textContent = "Simulated readings refreshed.";
}

function startUpdates() {
  window.clearInterval(updateTimer);
  updateTimer = window.setInterval(updateDashboard, DEMO_INTERVAL_MS);
}

byId("refresh-button").addEventListener("click", () => {
  updateDashboard(true);
  startUpdates();
});

updateDashboard();
startUpdates();
