export function minutes(t) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)) throw Error("Expected HH:MM");
  return +t.slice(0, 2) * 60 + Number(t.slice(3));
}
export function analyze(rows) {
  if (!Array.isArray(rows) || !rows.length) throw Error("Add departures");
  return rows
    .map((r) => {
      if (
        typeof r.stop !== "string" ||
        !r.stop ||
        !r.route ||
        !Number.isInteger(r.delay)
      )
        throw Error("Use stop, route, scheduled and integer delay");
      return { ...r, arrival: minutes(r.scheduled) + r.delay };
    })
    .sort((a, b) => a.arrival - b.arrival);
}
export const departures = (rows, stop, time, walk) =>
  rows.filter((r) => r.stop === stop && r.arrival >= minutes(time) + walk);
