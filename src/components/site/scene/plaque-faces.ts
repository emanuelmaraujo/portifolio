/**
 * The printed faces of the Torvya plaques, drawn in code from the product layout. Shared by the WebGL plaques and the
 * 2.5D plaque of the portfolio. The QR pattern is decorative and does not resolve, and the Review face uses a neutral
 * star badge in place of the third-party logo printed on the real product.
 */

const BLUE = "#3345e6", INK = "#0b1020", TEAL = "#3dd6c1";

function qr(c: CanvasRenderingContext2D, x: number, y: number, size: number, frame: string) {
  const n = 21, cell = size / n;
  let seed = 42;
  const next = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  c.fillStyle = INK;
  const finder = (i: number, j: number) => (i < 7 && j < 7) || (i > 13 && j < 7) || (i < 7 && j > 13);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const centre = i > 7 && i < 13 && j > 7 && j < 13;
    if (!finder(i, j) && !centre && next() > 0.52) c.fillRect(x + i * cell, y + j * cell, cell + 0.5, cell + 0.5);
  }
  for (const [i, j] of [[0, 0], [14, 0], [0, 14]]) {
    c.fillRect(x + i * cell, y + j * cell, cell * 7, cell * 7);
    c.fillStyle = "#fff"; c.fillRect(x + (i + 1) * cell, y + (j + 1) * cell, cell * 5, cell * 5);
    c.fillStyle = INK; c.fillRect(x + (i + 2) * cell, y + (j + 2) * cell, cell * 3, cell * 3);
  }
  symbol(c, x + size / 2 - cell * 2, y + size / 2 - cell * 2, cell * 4, BLUE);
  // Scanner corners
  c.strokeStyle = frame; c.lineWidth = size * 0.035; c.lineCap = "round";
  const o = size * 0.13, l = size * 0.2;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const cx = x + size / 2 + sx * (size / 2 + o), cy = y + size / 2 + sy * (size / 2 + o);
    c.beginPath(); c.moveTo(cx - sx * l, cy); c.lineTo(cx, cy); c.lineTo(cx, cy - sy * l); c.stroke();
  }
}

/** The Torvya symbol, redrawn from the brand SVG (viewBox 48). */
function symbol(c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  const k = size / 48;
  c.save(); c.translate(x, y); c.scale(k, k);
  c.strokeStyle = color; c.lineWidth = 8; c.lineCap = "round";
  c.beginPath(); c.moveTo(7, 13); c.lineTo(41, 13); c.stroke();
  c.beginPath(); c.moveTo(18, 13); c.lineTo(18, 25.5); c.bezierCurveTo(18, 31, 21.5, 35, 27, 35); c.stroke();
  c.fillStyle = TEAL; c.beginPath(); c.arc(39.5, 35, 5, 0, Math.PI * 2); c.fill();
  c.restore();
}

function tap(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  c.strokeStyle = color; c.lineWidth = r * 0.09; c.lineCap = "round";
  c.beginPath(); c.ellipse(x, y, r, r * 0.72, 0, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x - r * 0.42, y, r * (0.14 + i * 0.15), -0.75, 0.75); c.stroke(); }
}

function byline(c: CanvasRenderingContext2D, s: number, y: number) {
  c.fillStyle = INK; c.textAlign = "center";
  c.font = `600 ${s * 0.03}px system-ui, sans-serif`;
  c.fillText("by", s * 0.44, y);
  symbol(c, s * 0.465, y - s * 0.034, s * 0.045, BLUE);
  c.font = `700 ${s * 0.04}px system-ui, sans-serif`;
  c.fillText("torvya", s * 0.575, y);
}

export function drawReview(c: CanvasRenderingContext2D, s: number) {
  c.fillStyle = BLUE;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(s, s * 0.47);
  c.bezierCurveTo(s * 0.72, s * 0.58, s * 0.42, s * 0.36, 0, s * 0.5); c.closePath(); c.fill();
  // Neutral review badge
  c.fillStyle = "#fff"; c.beginPath(); c.arc(s * 0.22, s * 0.22, s * 0.11, 0, Math.PI * 2); c.fill();
  star(c, s * 0.22, s * 0.222, s * 0.07, BLUE);
  c.fillStyle = "#fff"; c.textAlign = "left";
  c.font = `800 ${s * 0.088}px system-ui, sans-serif`;
  c.fillText("Avalie", s * 0.39, s * 0.2);
  c.fillText("nossa loja", s * 0.39, s * 0.29);
  for (let i = 0; i < 5; i++) star(c, s * (0.43 + i * 0.085), s * 0.37, s * 0.036, "#ffd21f");
  c.fillStyle = INK; c.font = `700 ${s * 0.037}px system-ui, sans-serif`; c.textAlign = "center";
  c.fillText("Aproxime seu celular", s * 0.27, s * 0.6);
  c.fillText("Escaneie o QR Code", s * 0.72, s * 0.58);
  tap(c, s * 0.25, s * 0.74, s * 0.1, INK);
  c.fillText("ou", s * 0.47, s * 0.75);
  qr(c, s * 0.61, s * 0.64, s * 0.22, INK);
  byline(c, s, s * 0.955);
}

export function drawConnect(c: CanvasRenderingContext2D, s: number) {
  c.fillStyle = BLUE;
  const blob = (x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  blob(s * 0.98, s * 0.03, s * 0.25); blob(s * 0.82, -s * 0.02, s * 0.14);
  blob(s * 0.02, s * 0.97, s * 0.22); blob(s * 0.17, s * 1.02, s * 0.13);
  blob(s * 0.98, s * 0.99, s * 0.2);
  c.textAlign = "left"; c.fillStyle = INK;
  c.font = `800 ${s * 0.092}px system-ui, sans-serif`;
  c.fillText("APROXIME", s * 0.13, s * 0.3);
  const w = c.measureText("APROXIME ").width;
  c.font = `500 ${s * 0.07}px system-ui, sans-serif`;
  c.fillText("ou", s * 0.13 + w, s * 0.3);
  c.fillStyle = BLUE; c.font = `800 ${s * 0.118}px system-ui, sans-serif`;
  c.fillText("ESCANEIE", s * 0.13, s * 0.41);
  c.fillStyle = INK; c.font = `500 ${s * 0.036}px system-ui, sans-serif`;
  c.fillText("Conecte-se em segundos", s * 0.13, s * 0.47);
  tap(c, s * 0.3, s * 0.7, s * 0.11, BLUE);
  c.fillStyle = INK; c.fillRect(s * 0.5, s * 0.59, s * 0.004, s * 0.22);
  qr(c, s * 0.6, s * 0.59, s * 0.22, BLUE);
  byline(c, s, s * 0.94);
}

function star(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  c.fillStyle = color; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.42 : r;
    c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  c.closePath(); c.fill();
}

/** Paints a face on a white square canvas of `size` pixels. */
export function paintFace(canvas: HTMLCanvasElement, kind: "review" | "connect", size = 768) {
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d");
  if (!c) return;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, size, size);
  (kind === "review" ? drawReview : drawConnect)(c, size);
}
