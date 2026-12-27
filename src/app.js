import example from "../examples/input.json";
import sample from "../examples/network.json";
import { analyze, departures, lines, minutes } from "./core.js";
import { diagram } from "./map.js";
import { board } from "./view.js";
const $ = (q) => document.querySelector(q),
  editor = $("textarea"),
  route = $("#route"),
  stop = $("#stop"),
  leave = $("#leave"),
  walk = $("#walk"),
  status = $("output");
const historic = lines(analyze(example))[0];
let network, austin;
function render() {
  if (!leave.reportValidity() || !walk.reportValidity()) return;
  const line = network[route.selectedIndex];
  const trips = departures(
    line.rows,
    stop.value,
    leave.value,
    walk.valueAsNumber,
  );
  $("#number").textContent = line.route;
  $("#line").textContent = austin
    ? "Bull Creek"
    : line.direction || "Departure board";
  $("#direction").textContent = austin
    ? "Southbound to Republic Square"
    : stop.value;
  $("#place").textContent = austin
    ? "AUSTIN, TX · HISTORICAL EXAMPLE"
    : "LOCAL TIMETABLE";
  $("#caption").textContent = austin
    ? "Selected stops · schematic, not to scale"
    : "Stop order · schematic";
  $("#map").replaceChildren(
    diagram(line.stops, stop.value, austin, (s) => {
      stop.value = s;
      render();
    }),
  );
  board($("#trips"), trips, minutes(leave.value));
  status.textContent =
    (trips.length ? trips.length + " reachable" : "No remaining departures") +
    " · " +
    (austin ? "Illustrative schedule" : "Imported schedule") +
    " · No live feed";
}
function choose() {
  const line = network[route.selectedIndex];
  austin =
    line.route === historic.route &&
    line.direction === historic.direction &&
    JSON.stringify(line.stops) === JSON.stringify(historic.stops);
  stop.replaceChildren(...line.stops.map((s) => new Option(s, s)));
  if (austin) stop.value = "Guadalupe / 4th";
  render();
}
function apply() {
  try {
    const input = JSON.parse(editor.value);
    const parsed = analyze(input);
    network = lines(parsed);
    route.replaceChildren(
      ...network.map(
        (l) => new Option([l.route, l.direction].filter(Boolean).join(" · ")),
      ),
    );
    choose();
    return true;
  } catch (err) {
    status.textContent = "Check input · " + err.message;
    return false;
  }
}
function load(data) {
  editor.value = JSON.stringify(data, null, 2);
  apply();
}
route.onchange = choose;
stop.onchange = render;
walk.onchange = leave.onchange = render;
$("#apply").onclick = apply;
$("#reset").onclick = () => {
  leave.value = "08:04";
  walk.value = 2;
  load(example);
};
$("#other").onclick = () => load(sample);
$("#download").onclick = () => {
  try {
    const result = analyze(JSON.parse(editor.value));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(result, null, 2)], { type: "application/json" }),
    );
    a.download = "departures.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  } catch (err) {
    status.textContent = "Check input · " + err.message;
  }
};
load(example);
