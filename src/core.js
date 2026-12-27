export function minutes(t) {
  if (typeof t !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(t))
    throw Error("Expected HH:MM");
  return +t.slice(0, 2) * 60 + Number(t.slice(3));
}
export const format = (m) =>
  [Math.floor(m / 60), m % 60].map((n) => String(n).padStart(2, "0")).join(":");
export function analyze(rows) {
  if (!Array.isArray(rows) || !rows.length) throw Error("Add departures");
  return rows
    .map((r, i) => {
      const { stop, route, scheduled, delay, direction = "", sequence } = r;
      if (
        ![stop, route, direction].every((s) => typeof s === "string") ||
        !stop.trim() ||
        !route.trim() ||
        !Number.isInteger(delay) ||
        (sequence != null && !Number.isInteger(sequence))
      )
        throw Error(
          "Check route, stop, direction, sequence and delay in row " + (i + 1),
        );
      const arrival = minutes(scheduled) + delay;
      if (arrival < 0 || arrival >= 1440)
        throw Error("Keep all arrivals within one service day");
      return { stop, route, direction, sequence, scheduled, delay, arrival };
    })
    .sort((a, b) => a.arrival - b.arrival);
}
export const departures = (rows, stop, time, walk) =>
  rows.filter((r) => r.stop === stop && r.arrival >= minutes(time) + walk);
export function lines(rows) {
  const groups = new Map();
  for (const r of rows) {
    const key = JSON.stringify([r.route, r.direction]);
    if (!groups.has(key))
      groups.set(key, { route: r.route, direction: r.direction, rows: [] });
    groups.get(key).rows.push(r);
  }
  return [...groups.values()].map((line) => ({
    ...line,
    stops: [
      ...new Set(
        [...line.rows]
          .sort((a, b) => (a.sequence ?? Infinity) - (b.sequence ?? Infinity))
          .map((r) => r.stop),
      ),
    ],
  }));
}
