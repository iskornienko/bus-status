import assert from "node:assert/strict";
import { analyze } from "../src/core.js";
import sample from "../examples/input.json" with { type: "json" };
assert.throws(() => analyze(null));
assert.deepEqual(analyze(sample), analyze(structuredClone(sample)));
import { departures, minutes } from "../src/core.js";
assert.equal(
  departures(analyze(sample), sample[0].stop, "08:04", 2)[0].arrival,
  487,
);
assert.equal(
  departures(analyze(sample), sample[0].stop, "08:04", 4)[0].arrival,
  497,
);
assert.throws(() => minutes("25:07"));
