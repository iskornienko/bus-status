import { format } from "./core.js";
export function board(container, trips, now) {
  container.replaceChildren();
  for (const { arrival, scheduled, delay } of trips) {
    const row = document.createElement("article"),
      time = document.createElement("b"),
      plan = document.createElement("span"),
      diff = document.createElement("small"),
      wait = document.createElement("strong");
    time.textContent = format(arrival);
    plan.textContent = scheduled;
    diff.textContent =
      delay === 0
        ? "On time"
        : Math.abs(delay) + " min " + (delay > 0 ? "late" : "early");
    plan.append(diff);
    wait.textContent = arrival - now + " min";
    row.append(time, plan, wait);
    container.append(row);
  }
}
