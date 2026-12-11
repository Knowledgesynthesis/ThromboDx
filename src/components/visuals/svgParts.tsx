/* Small SVG building blocks shared by the visuals. The drawings sit on their own light
   background, so fixed colors read well in both themes. */

import { C } from './colors';


export function RedCell({ x, y, r = 11, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={C.rbc} />
      <circle cx={x} cy={y} r={r * 0.42} fill={C.rbcPale} />
    </g>
  );
}

/** Three shapes of red cell fragment: helmet, triangle, small irregular piece. */
export function Schistocyte({ x, y, rot = 0, variant = 0, s = 1, fill = C.rbc }: { x: number; y: number; rot?: number; variant?: number; s?: number; fill?: string }) {
  const paths = [
    'M-9,4 A10,10 0 1,1 9,4 L11,8 L6,5 L-6,5 L-11,8 Z',
    'M0,-9 L9,7 L-8,6 Z',
    'M-5,-3 L2,-6 L6,0 L3,5 L-4,4 Z',
  ];
  return (
    <path
      d={paths[variant % 3]}
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      fill={fill}
      stroke={fill}
      strokeWidth={2}
      strokeLinejoin="round"
    />
  );
}

export function Platelet({ x, y, active = false, s = 1 }: { x: number; y: number; active?: boolean; s?: number }) {
  if (active) {
    const pts = Array.from({ length: 12 }, (_, k) => {
      const a = (k / 12) * Math.PI * 2;
      const r = (k % 2 ? 3 : 6.5) * s;
      return `${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`;
    }).join(' ');
    return <polygon points={pts} fill={C.plt} />;
  }
  return <ellipse cx={x} cy={y} rx={4.6 * s} ry={2.9 * s} fill={C.plt} />;
}

/** IgG antibody drawn as a Y. */
export function Antibody({ x, y, rot = 0, color = C.ab, s = 1 }: { x: number; y: number; rot?: number; color?: string; s?: number }) {
  return (
    <path
      d="M0,8 L0,0 M0,0 L-5,-6 M0,0 L5,-6"
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      fill="none"
    />
  );
}

/** ADAMTS13 drawn as a cutting enzyme. */
export function Enzyme({ x, y, rot = 0, blocked = false }: { x: number; y: number; rot?: number; blocked?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={blocked ? 0.55 : 1}>
      <path d="M0,0 L8,-4.5 A9,9 0 1,0 8,4.5 Z" fill={C.adamts} />
      {blocked && (
        <>
          <Antibody x={-6} y={-8} rot={-30} />
          <Antibody x={-2} y={10} rot={200} />
        </>
      )}
    </g>
  );
}

export function Label({ x, y, text, anchor = 'start' }: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' }) {
  // A soft backing pill keeps the label readable over moving cells and strands.
  const w = text.length * 6 + 10;
  const left = anchor === 'start' ? x - 5 : anchor === 'middle' ? x - w / 2 : x - w + 5;
  return (
    <g>
      <rect x={left} y={y - 11} width={w} height={15} rx={7.5} fill="#ffffff" opacity={0.88} />
      <text x={x} y={y} fontSize={10.5} fontWeight={600} fill={C.text} textAnchor={anchor}>
        {text}
      </text>
    </g>
  );
}

export function Endothelium({ y, h = 24, tone = C.endo, from = 0, to = 10 }: { y: number; h?: number; tone?: string; from?: number; to?: number }) {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => {
        const fill = i >= from && i < to ? tone : C.endo;
        return (
          <g key={i}>
            <rect x={i * 48 + 1} y={y} width={46} height={h} rx={10} fill={fill} />
            <ellipse cx={i * 48 + 24} cy={y + h / 2} rx={8} ry={4} fill={C.endoNucleus} opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
}

/** Wavy strand from (x1,y1) to (x2,y2). */
export function Strand({ x1, y1, x2, y2, color, width = 2, waves = 6, amp = 4 }: {
  x1: number; y1: number; x2: number; y2: number; color: string; width?: number; waves?: number; amp?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const pts: string[] = [];
  const n = waves * 4;
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    const off = Math.sin(t * waves * Math.PI * 2) * amp;
    pts.push(`${(x1 + dx * t + nx * off).toFixed(1)},${(y1 + dy * t + ny * off).toFixed(1)}`);
  }
  return <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />;
}

/** Red cells flowing left to right inside the lumen. */
export function Flow({ top, bottom, animate, count = 3, opacity = 1 }: { top: number; bottom: number; animate: boolean; count?: number; opacity?: number }) {
  const lanes = Array.from({ length: count }, (_, k) => top + ((k + 1) * (bottom - top)) / (count + 1));
  const cells: { x: number; y: number }[] = [];
  lanes.forEach((y, li) => {
    for (let x = -80 + (li % 2) * 40; x < 560; x += 80) cells.push({ x, y });
  });
  return (
    <g className={animate ? 'vis-flow' : undefined}>
      {cells.map((c, k) => (
        <RedCell key={k} x={c.x} y={c.y} opacity={opacity} />
      ))}
    </g>
  );
}
