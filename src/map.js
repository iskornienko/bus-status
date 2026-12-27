const stations = [
  [320, 93],
  [156, 60],
  [160, 151],
  [137, 196],
  [168, 254],
  [243, 297],
  [256, 351],
  [269, 409],
  [269, 449],
];
function element(tag, attrs) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs))
    node.setAttribute(key, value);
  return node;
}
export function diagram(stops, current, austin, select) {
  const height = austin ? 500 : Math.max(110, stops.length * 48 + 24);
  const svg = element("svg", {
    viewBox: "0 0 480 " + height,
    role: "group",
    "aria-label": "Choose a boarding stop",
  });
  if (austin)
    svg.append(
      element("image", { href: "austin.svg", width: 480, height: 500 }),
    );
  else {
    svg.style.maxHeight = "none";
    svg.append(
      element("line", {
        x1: 36,
        y1: 36,
        x2: 36,
        y2: 36 + 48 * (stops.length - 1),
        stroke: "#004a97",
        "stroke-width": 6,
      }),
    );
  }
  stops.forEach((stop, i) => {
    const [x, y] = austin ? stations[i] : [36, 36 + i * 48],
      active = stop === current;
    const g = element("g", {
      role: "button",
      tabindex: 0,
      "aria-pressed": active,
      "aria-label": stop,
      transform: "translate(" + x + " " + y + ")",
    });
    const label = element("text", { x: 18, y: austin && i === 1 ? -10 : 5 });
    label.textContent = stop.length > 42 ? stop.slice(0, 41) + "…" : stop;
    g.append(
      element("circle", {
        r: active ? 12 : 7,
        fill: active ? "#ffbc00" : "white",
        stroke: "#004a97",
        "stroke-width": 4,
      }),
      label,
    );
    g.onclick = () => select(stop);
    g.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        select(stop);
        document.querySelector("#map [aria-pressed=true]").focus();
      }
    };
    svg.append(g);
  });
  return svg;
}
