import { CampaignLogMapPosition } from '../../models';

/** Moldura 16:9 em unidades do SVG: as coordenadas do mapa (0–100) viram 160 × 90, sem distorção. */
export const MAP_W = 160;
export const MAP_H = 90;

export interface RouteGeometry {
  /** Caminho suave (Catmull-Rom → Bézier cúbica) por todos os pontos. */
  d: string;
  /** Fração do comprimento do caminho em que cada ponto fica (0 no primeiro, 1 no último). */
  stops: readonly number[];
}

type Point = readonly [number, number];

function cubic(a: Point, c1: Point, c2: Point, b: Point, t: number): Point {
  const u = 1 - t;
  const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [
    k[0] * a[0] + k[1] * c1[0] + k[2] * c2[0] + k[3] * b[0],
    k[0] * a[1] + k[1] * c1[1] + k[2] * c2[1] + k[3] * b[1],
  ];
}

/** Rota do capítulo e a posição de cada marco ao longo dela (comprimento medido por amostragem). */
export function routeGeometry(positions: readonly CampaignLogMapPosition[]): RouteGeometry {
  const p: Point[] = positions.map((m) => [(m.x * MAP_W) / 100, (m.y * MAP_H) / 100]);
  if (p.length < 2) return { d: p.length ? `M${p[0][0]} ${p[0][1]}` : '', stops: [0] };
  let d = `M${p[0][0]} ${p[0][1]}`;
  const lengths = [0];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] ?? c;
    const c1: Point = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: Point = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${c[0]} ${c[1]}`;
    let length = 0;
    let last = b;
    for (let s = 1; s <= 24; s++) {
      const point = cubic(b, c1, c2, c, s / 24);
      length += Math.hypot(point[0] - last[0], point[1] - last[1]);
      last = point;
    }
    lengths.push(lengths[i] + length);
  }
  const total = lengths[lengths.length - 1] || 1;
  return { d, stops: lengths.map((l) => l / total) };
}
