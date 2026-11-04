// A sampled torus knot. Depth controls point size and brightness.
(() => {
  const canvas = document.querySelector("#mesh");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function center(t) {
    const radius = 1.25 + 0.57 * Math.cos(3 * t);
    return [radius * Math.cos(2 * t), radius * Math.sin(2 * t), 0.9 * Math.sin(3 * t)];
  }

  const points = [];
  for (let ring = 0; ring < 202; ring++) {
    const t = ring * Math.PI * 2 / 202;
    const c = center(t);
    const next = center(t + 0.001);
    const delta = next.map((v, i) => v - c[i]);
    const [x, y, z] = delta.map(v => v / Math.hypot(...delta));
    const length = Math.hypot(x, y);
    const normal = [-y / length, x / length, 0];
    const binormal = [-z * x / length, -z * y / length, length];
    for (let j = 0; j < 34; j++) {
      const a = j * Math.PI * 2 / 34;
      const [u, v, w] = c.map((v, i) => v + 0.4 * (normal[i] * Math.cos(a) + binormal[i] * Math.sin(a)));
      points.push([u * 0.96 + w * 0.28, -0.20 * u + 0.70 * v + 0.69 * w, -0.20 * u - 0.71 * v + 0.67 * w]);
    }
  }
  points.sort((a, b) => a[2] - b[2]);

  function draw() {
    const { width, height } = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const scale = Math.min(width / 4.4, height / 3.6);
    const color = getComputedStyle(canvas).color;
    ctx.fillStyle = color;
    for (const [x, y, depth] of points) {
      const light = Math.max(0, Math.min(1, (depth + 1.7) / 3.4));
      ctx.globalAlpha = 0.12 + 0.88 * light ** 1.4;
      ctx.beginPath();
      ctx.arc(width * 0.5 + x * scale, height * 0.5 - y * scale, scale * (0.005 + 0.01 * light), 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  new ResizeObserver(draw).observe(canvas);
})();
