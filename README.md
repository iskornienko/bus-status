# Route 19

Check which Austin bus you can catch after walking to the stop.

![Route 19 running in Chromium](preview.png)

At Guadalupe / 4th, leaving at 08:04 with a two-minute walk catches the delayed 08:03 departure at 08:07. Change the walk to four minutes and the first reachable bus arrives at 08:17.

## Run locally

Use Node 22.12+ and npm. From the repository root run

```sh
npm ci
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173). The static build also works at the [Pages address](https://iskornienko.github.io/bus-status/) once the deployment workflow is enabled and has run.

The two stop names come from the original Route 19 prototype. Schedules and delays are illustrative. The board uses one local service day. It has no live feed, overnight rollover or time-zone conversion. Supply a JSON array of `stop`, `route`, `scheduled` (24-hour HH:MM) and signed integer `delay` in minutes. `analyze` sorts by adjusted minutes since midnight. `departures` filters that list by stop, time and walk.

Start with [the input fixture](examples/input.json). Open **Use your own JSON** to edit it and download the result. Import `analyze` from `src/core.js` for the same calculation outside the browser.

## Verify and publish

```sh
npx playwright install chromium
npm test
```

The suite builds `dist/`, checks core behavior and runs Chromium against the built application. Use `CAPTURE=1 npm test` to refresh the preview. Pull requests run verification. For deployment, choose GitHub Actions as the Pages source and run the experience workflow on the default branch.

[Earlier implementation · MongoDB feed adapter and reference stops](https://github.com/iskornienko/bus-status/tree/1e47b39654a1f2437866db4e7944937f03de6799) · Original code is covered by [MIT](LICENSE). The historical screenshot is included for reference.
