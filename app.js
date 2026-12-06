const collectedValues = [52, 48, 62, 70, 88, 125, 194, 248, 220, 182, 136, 108, 76, 62, 55, 70, 96, 142, 186, 218, 172, 127, 89, 61, 43];
const usedValues = [76, 68, 61, 58, 64, 82, 91, 98, 94, 88, 92, 104, 119, 124, 112, 108, 118, 126, 112, 103, 99, 92, 88, 81, 74];
const chartWidth = 720;
const chartHeight = 190;
const chartMax = 400;

function makeLine(values) {
  return values.map((value, index) => {
    const x = (index / (values.length - 1)) * chartWidth;
    const y = chartHeight - (value / chartMax) * chartHeight;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

function makeArea(values) {
  return `${makeLine(values)} L${chartWidth} ${chartHeight} L0 ${chartHeight} Z`;
}

function drawChart() {
  document.querySelector("#collected-line").setAttribute("d", makeLine(collectedValues));
  document.querySelector("#used-line").setAttribute("d", makeLine(usedValues));
  document.querySelector("#collected-area").setAttribute("d", makeArea(collectedValues));
  document.querySelector("#used-area").setAttribute("d", makeArea(usedValues));
  const focusIndex = 19;
  const focus = document.querySelector("#chart-focus");
  focus.setAttribute("cx", ((focusIndex / (collectedValues.length - 1)) * chartWidth).toFixed(1));
  focus.setAttribute("cy", (chartHeight - (collectedValues[focusIndex] / chartMax) * chartHeight).toFixed(1));
}

function refreshReadings() {
  const collected = 1284 + Math.floor(Math.random() * 31) - 15;
  const capacity = 72 + Math.floor(Math.random() * 3) - 1;
  const rainfall = (12.8 + (Math.random() * 0.6 - 0.3)).toFixed(1);
  const litres = Math.round(12000 * capacity / 100);

  document.querySelector("#collected-value").textContent = collected.toLocaleString("en-US");
  document.querySelector("#capacity-value").textContent = capacity;
  document.querySelector("#capacity-bar").style.width = `${capacity}%`;
  document.querySelector("#rainfall-value").textContent = rainfall;
  document.querySelector("#tank-percent").textContent = capacity;
  document.querySelector("#tank-litres").textContent = litres.toLocaleString("en-US");
  document.querySelector(".tank-visual svg").setAttribute("aria-label", `Storage tank is ${capacity} percent full`);
  document.querySelector("#tank-ring").style.strokeDashoffset = `${439.82 * (1 - capacity / 100)}`;
  document.querySelector("#updated-at").textContent = `Updated ${new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date())}`;
}

drawChart();
refreshReadings();
document.querySelector("#refresh-button").addEventListener("click", refreshReadings);
