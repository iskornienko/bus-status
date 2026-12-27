# Bus Status

Find the next bus you can reach on foot. Select a stop on Austin’s Route 19 or import a timetable for your own routes.

**[▶ Explore the Austin route map](https://iskornienko.github.io/bus-status/)** · [Still preview](preview.png)

[![The departure board updates as different stops are selected along Route 19.](preview.gif)](https://iskornienko.github.io/bus-status/)

> **Just for fun** · I created this repo on June 8, 2017, before I used generative AI. I gave it a quick AI-assisted cleanup for fun, without checking whether the idea is still relevant or useful. Treat it as a playground.

At Guadalupe / 4th, leaving at 08:04 with a two-minute walk catches the delayed 08:03 departure at 08:07. Change the walk to four minutes and the first reachable bus arrives at 08:17.

## Run locally

Use Node 22.12+ and npm. From the repository root run

```sh
npm ci
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173).

## Use your own network

Open **Load another route or timetable** and select **Try two routes**. At Central, switch between K toward Harbor and 72 toward Airport. The board uses each route and direction separately, even when stops have identical names.

Paste a JSON array using [the network example](examples/network.json) as a template. Use strings for `route` and `stop`, local 24-hour `HH:MM` for `scheduled` and signed integer minutes for `delay`. Optional `direction` separates outbound and inbound trips. Use integer `sequence` to order the stops on the schematic. Without it, the first expected arrivals determine the order.

```json
[
  {"route":"72","direction":"Airport","sequence":1,"stop":"Central","scheduled":"08:09","delay":-1},
  {"route":"72","direction":"Airport","sequence":2,"stop":"Terminal","scheduled":"08:44","delay":-1}
]
```

Import `analyze`, `lines` and `departures` from [the calculation module](src/core.js). Apply them in that order, passing the chosen line’s rows to `departures`. The download includes adjusted arrival minutes since midnight. Each board covers one service day and excludes arrivals across midnight.

## About the Austin map

The [SVG](demo/austin.svg) illustrates the historical Bull Creek corridor. The original [route and stop records](https://github.com/iskornienko/bus-status/tree/1e47b39654a1f2437866db4e7944937f03de6799/reference-data) supplied the blue route color and stop names. The [2016 Northwest Austin route description, page 6](https://662126957de34dbcca7a-fdbcf82d3dfc08785157cf0d6fc8ed50.ssl.cf1.rackcdn.com/1610NAC.pdf#page=6) describes the trip from Northcross to Republic Square. This is a schematic with selected stops and illustrative departures. For current service use [CapMetro](https://www.capmetro.org/using-schedmap).

## Verify and publish

```sh
npx playwright install chromium
npm test
```

The suite builds `dist/`, checks core behavior and runs Chromium against the built application. Use `CAPTURE=1 npm test` to refresh the still preview. Pull requests run verification. The published demo uses the static build on `gh-pages`. To switch to automatic deployment on default-branch updates, select GitHub Actions as the Pages source and run the experience workflow.

[Earlier implementation · MongoDB feed adapter and reference stops](https://github.com/iskornienko/bus-status/tree/1e47b39654a1f2437866db4e7944937f03de6799) · Original code is covered by [MIT](LICENSE). The historical screenshot is included for reference.
