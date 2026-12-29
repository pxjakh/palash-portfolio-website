export interface SurfaceLine {
  d: string;
  opacity: number;
  warm: boolean;
}

/** Height of the surface at strike x and maturity z, both in -1..1. */
function height(x: number, z: number): number {
  const near = (1 - z) / 2;
  const smile = x * x * (0.35 + near * 0.75);
  const ripple = Math.sin(x * 4 + z * 3) * 0.09 + Math.cos(z * 5 - x * 2) * 0.06;
  return smile + ripple;
}

/** Projects the surface to flat SVG paths for places without WebGL. */
export function surfaceLines(width: number, heightPx: number): SurfaceLine[] {
  const rows = 22;
  const cols = 25;
  const steps = 36;

  const project = (x: number, z: number): string => {
    const depth = 1 / (1.9 + z * 0.85);
    const px = width * (0.5 + x * depth * 0.95);
    const py = heightPx * (0.36 + depth * 0.52 - height(x, z) * depth * 0.42);
    return `${Math.round(px)} ${Math.round(py)}`;
  };

  const lines: SurfaceLine[] = [];
  for (let r = 0; r < rows; r++) {
    const z = 1 - (2 * r) / (rows - 1);
    const points = Array.from({ length: steps + 1 }, (_, i) =>
      project(-1 + (2 * i) / steps, z),
    );
    lines.push({
      d: `M${points.join("L")}`,
      opacity: Number((0.2 + (r / rows) * 0.6).toFixed(2)),
      warm: r % 5 === 2,
    });
  }
  for (let c = 0; c < cols; c++) {
    const x = -1 + (2 * c) / (cols - 1);
    const points = Array.from({ length: 19 }, (_, i) => project(x, 1 - (2 * i) / 18));
    lines.push({ d: `M${points.join("L")}`, opacity: 0.32, warm: false });
  }
  return lines;
}
