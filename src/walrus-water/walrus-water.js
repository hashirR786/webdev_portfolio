/* Signed-in Walrus background. No React or external assets required. */
const mountWalrusWaterBackground = (() => {
  const pixelSize = 6;
  const frameMs = 125;
  const loopFrames = 192;
  const charcoal = [24, 24, 21]; // #181815
  const teal = [31, 43, 40]; // #1f2b28
  const light = '#2a3a35';
  const rays = [[0.04, 0.23], [0.19, 0.16], [0.81, -0.18], [0.96, -0.25]];
  const rayLayers = [[1, 0.05], [0.65, 0.08], [0.28, 0.12]];
  const ripples = [
    [0.03, 0.13], [0.20, 0.23], [0.10, 0.36], [0.25, 0.47],
    [0.72, 0.18], [0.87, 0.27], [0.67, 0.36], [0.83, 0.47],
  ];

  function createWaterBase(context, width, height) {
    const base = context.createImageData(width, height);
    for (let y = 0; y < height; y += 1) {
      const depth = Math.max(0, 1 - y / (height * 0.6));
      for (let x = 0; x < width; x += 1) {
        const side = 0.24 + 0.76 * Math.min(1, Math.abs(x / width - 0.5) * 2.5);
        const blend = Math.round(depth * side * 12) / 12;
        const offset = (y * width + x) * 4;
        for (let channel = 0; channel < 3; channel += 1) {
          base.data[offset + channel] = charcoal[channel] + (teal[channel] - charcoal[channel]) * blend;
        }
        base.data[offset + 3] = 255;
      }
    }
    return base;
  }

  function drawWaterLight(context, width, height, phase) {
    const litDepth = height * 0.6;
    context.fillStyle = light;

    rays.forEach(([origin, slope], index) => {
      const sway = Math.sin(phase + index * 1.6);
      for (let y = 0; y < litDepth; y += 1) {
        const depth = y / litDepth;
        const x = origin * width + slope * depth * Math.min(width, litDepth) + sway * (1 + depth * 2);
        const spread = width * (0.018 + depth * 0.018);
        const fade = (1 - depth) * Math.min(1, Math.abs(x / width - 0.5) * 3);
        for (const [layer, opacity] of rayLayers) {
          const edge = Math.max(0.5, spread * layer);
          const left = Math.round(x - edge);
          context.globalAlpha = opacity * fade;
          context.fillRect(left, y, Math.max(1, Math.round(x + edge) - left), 1);
        }
      }
    });

    const rippleWidth = Math.max(4, Math.round(Math.min(width, height) * 0.12));
    ripples.forEach(([left, top], index) => {
      const drift = phase + index * 1.35;
      const x = Math.round(left * width + 1.8 * Math.sin(drift));
      const y = Math.round(top * height + Math.cos(drift));
      context.globalAlpha = (0.19 + 0.05 * Math.cos(drift)) * (1 - top / 0.6);
      for (let step = 0; step < rippleWidth; step += 1) {
        const bend = step / rippleWidth * Math.PI * 2;
        if (Math.cos(bend + drift) < -0.35) continue;
        context.fillRect(x + step, y + Math.round(Math.sin(bend + drift) * 1.5), 1, 1);
      }
    });
    context.globalAlpha = 1;
  }
  const fishRows = [
    '.....#####..',
    '+...#######.',
    '++..#####.#.',
    '+++#########',
    '++..########',
    '+...#######.',
    '.....#####..',
  ];
  const fishPaths = ['stream-left', 'stream-right', 'stream-bottom', 'stream-upper', 'stream-lower'];
  function pixelPath(rows, pixel) {
    return rows.map((row, y) => Array.from(row, (cell, x) => (
      cell === pixel ? `M${x} ${y}h1v1h-1z` : ''
    )).join('')).join('');
  }

  function startWater(canvas) {
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return () => {};

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let base;
    let frame = 0;
    let timer;

    function draw() {
      context.putImageData(base, 0, 0);
      drawWaterLight(context, canvas.width, canvas.height, frame / loopFrames * 2 * Math.PI);
    }

    function syncMotion() {
      window.clearInterval(timer);
      if (!base || motion.matches || document.hidden) return;
      timer = window.setInterval(() => {
        frame = (frame + 1) % loopFrames;
        draw();
      }, frameMs);
    }

    function resize() {
      const width = Math.ceil(canvas.clientWidth / pixelSize);
      const height = Math.ceil(canvas.clientHeight / pixelSize);
      if (!width || !height) {
        base = undefined;
      } else {
        canvas.width = width;
        canvas.height = height;
        base = createWaterBase(context, width, height);
        draw();
      }
      syncMotion();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncMotion);
    };
  }

  function createFish() {
    const svgNs = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNs, "svg");
    const columns = fishRows[0].length;
    const width = 24;
    for (const [name, value] of Object.entries({
      class: "pixel-art", width, height: width * fishRows.length / columns,
      viewBox: "0 0 " + columns + " " + fishRows.length, fill: "currentColor",
      "shape-rendering": "crispEdges", "aria-hidden": "true",
    })) svg.setAttribute(name, value);
    const body = document.createElementNS(svgNs, "path");
    const tail = document.createElementNS(svgNs, "path");
    body.setAttribute("d", pixelPath(fishRows, "#"));
    tail.setAttribute("d", pixelPath(fishRows, "+"));
    tail.setAttribute("class", "pixel-fish-tail");
    svg.append(body, tail);
    return svg;
  }

  return function mountWalrusWaterBackground(host) {
    const backdrop = document.createElement("div");
    backdrop.className = "dashboard-water-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    const bubbles = count => "<span class=\"px-bubble\"></span>".repeat(count);
    backdrop.innerHTML = [
      "<div class=\"dashboard-water-scene\">",
      "<canvas class=\"pixel-water\"></canvas>",
      "<div class=\"water-bubbles\">",
      ("<div class=\"water-bubbles-side\">" + bubbles(4) + "</div>").repeat(2),
      "</div><div class=\"water-bubbles-lower\">" + bubbles(5) + "</div>",
      "<div class=\"water-fish-streams\">",
      ...fishPaths.map(path => "<div class=\"water-fish-track water-fish-" + path + "\">" +
        "<div class=\"water-fish\"><span class=\"water-fish-bubble\"></span>" +
        "<span class=\"water-fish-bubble\"></span></div></div>"),
      "</div></div>",
    ].join("");
    for (const fish of backdrop.querySelectorAll(".water-fish")) fish.prepend(createFish());
    const hadPageClass = host.classList.contains("dashboard-water-page");
    host.classList.add("dashboard-water-page");
    host.prepend(backdrop);
    const stopWater = startWater(backdrop.querySelector("canvas"));
    return () => {
      stopWater();
      backdrop.remove();
      if (!hadPageClass) host.classList.remove("dashboard-water-page");
    };
  };
})();

export default mountWalrusWaterBackground;
