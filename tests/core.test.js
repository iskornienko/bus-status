import assert from "node:assert/strict";
import { analyze } from "../src/core.js";
import sample from "../examples/input.json" with { type: "json" };
assert.throws(() => analyze(null));
assert.deepEqual(analyze(sample), analyze(structuredClone(sample)));
import { departures, minutes } from "../src/core.js";
assert.equal(
  departures(analyze(sample), "Guadalupe / 4th", "08:04", 2)[0].arrival,
  487,
);
assert.equal(
  departures(analyze(sample), "Guadalupe / 4th", "08:04", 4)[0].arrival,
  497,
);
assert.throws(() => minutes("25:07"));
import { lines } from "../src/core.js";
import network from "../examples/network.json" with { type: "json" };
const routes = lines(analyze(network));
assert.equal(routes.length, 3);
assert.deepEqual(routes.find((l) => l.direction === "Uptown").stops, [
  "Pier",
  "Central",
]);
assert.equal(
  routes.find((l) => l.direction === "Airport").rows[0].arrival,
  488,
);
assert.throws(() =>
  analyze([{ ...network[0], scheduled: "00:00", delay: -2 }]),
);
