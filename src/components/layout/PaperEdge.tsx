import { Box, SxProps, Theme } from '@mui/material';
import { tokens } from '../../theme';

// Die gerissene Papierkante zwischen zwei Flächen. Die Linie entsteht aus festen Startwerten,
// damit sie beim Vorrendern und im Browser gleich aussieht, und sie lässt sich nahtlos kacheln.
const TILE_WIDTH = 1200;
const TILE_HEIGHT = 26;

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tornLine(seed: number): Array<[number, number]> {
  const rnd = seeded(seed);
  const points: Array<[number, number]> = [];
  const phaseA = rnd() * Math.PI * 2;
  const phaseB = rnd() * Math.PI * 2;
  let x = 0;
  while (x < TILE_WIDTH) {
    // Zwei langsame Wellen für den Verlauf, dazu feines Zittern für die Fasern.
    const drift =
      Math.sin((x / TILE_WIDTH) * Math.PI * 2 * 3 + phaseA) * 3.6 +
      Math.sin((x / TILE_WIDTH) * Math.PI * 2 * 7 + phaseB) * 2.2;
    const jitter = (rnd() - 0.5) * 4.6;
    points.push([x, 14 + drift + jitter]);
    x += 4 + rnd() * 11;
  }
  // Letzter Punkt auf Höhe des ersten, damit die Kachel ohne Stufe anschließt.
  points.push([TILE_WIDTH, points[0][1]]);
  return points.map(([px, py]) => [Math.round(px * 10) / 10, Math.round(py * 10) / 10]);
}

function sheet(points: Array<[number, number]>, dy: number, fill: string, opacity = 1) {
  const line = points.map(([x, y]) => `L${x} ${Math.round((y + dy) * 10) / 10}`).join('');
  return `<path d="M0 ${TILE_HEIGHT}${line}L${TILE_WIDTH} ${TILE_HEIGHT}Z" fill="${fill}" fill-opacity="${opacity}"/>`;
}

const cache = new Map<string, string>();

function edgeImage(color: string, seed: number) {
  const key = `${color}|${seed}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const points = tornLine(seed);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_WIDTH}" height="${TILE_HEIGHT}" viewBox="0 0 ${TILE_WIDTH} ${TILE_HEIGHT}" preserveAspectRatio="none">` +
    // Weicher Schatten, darüber der helle Faserrand, darüber das Blatt selbst.
    sheet(points, -3.4, '#2c2c2c', 0.08) +
    sheet(points, -1.8, '#ffffff', 0.95) +
    sheet(points, 0, color) +
    '</svg>';
  const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  cache.set(key, url);
  return url;
}

export interface PaperEdgeProps {
  /** Farbe des Blatts, das hier beginnt. */
  color?: string;
  /**
   * `bottom`: Das folgende Blatt schiebt sich von unten über diese Fläche (Kante am unteren Rand).
   * `top`: Das vorherige Blatt hängt von oben über diese Fläche (Kante am oberen Rand).
   */
  side?: 'bottom' | 'top';
  seed?: number;
  sx?: SxProps<Theme>;
}

/** Rein dekorativ. Der Elternblock braucht `position: relative`. */
export default function PaperEdge({ color = tokens.paper, side = 'bottom', seed = 7, sx }: PaperEdgeProps) {
  return (
    <Box
      aria-hidden="true"
      sx={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          height: TILE_HEIGHT,
          zIndex: 1,
          pointerEvents: 'none',
          backgroundImage: edgeImage(color, seed),
          backgroundRepeat: 'repeat-x',
          backgroundSize: `${TILE_WIDTH}px ${TILE_HEIGHT}px`,
          backgroundPosition: 'center bottom',
          ...(side === 'bottom' ? { bottom: -1 } : { top: -1, transform: 'scaleY(-1)' }),
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  );
}
