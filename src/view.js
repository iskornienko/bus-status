import { departures, minutes } from "./core.js";
export function controls(el, run) {
  el.innerHTML =
    '<select aria-label="Stop"></select><label>Leave at <input type=time value="08:04"></label><label>Walk <input type=number min=0 max=90 value=2> min</label>';
  el.oninput = run;
}
export function display(main, tools, rows) {
  const select = tools.querySelector("select"),
    [time, walk] = tools.querySelectorAll("input");
  const previous = select.value;
  select.replaceChildren(
    ...Array.from(
      new Set(rows.map((r) => r.stop)),
      (s) => new Option(s, s, false, s === previous),
    ),
  );
  const next = departures(rows, select.value, time.value, walk.valueAsNumber);
  main.replaceChildren();
  for (const r of next) {
    const row = document.createElement("article");
    for (const [tag, text] of [
      ["strong", r.route],
      ["span", "Scheduled " + r.scheduled],
      [
        "b",
        r.delay === 0
          ? "On time"
          : Math.abs(r.delay) + " min " + (r.delay > 0 ? "late" : "early"),
      ],
      ["strong", r.arrival - minutes(time.value) + " min"],
    ]) {
      const el = document.createElement(tag);
      el.textContent = text;
      row.append(el);
    }
    main.append(row);
  }
  return (
    (next.length
      ? next.length + " reachable departures"
      : "No remaining departures") +
    " · Example timetable / same-day local time · no live feed"
  );
}
