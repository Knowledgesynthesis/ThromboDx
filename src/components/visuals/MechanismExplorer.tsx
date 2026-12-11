import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { RefId } from '@/data/references';
import { C } from './colors';
import {
  Antibody,
  Endothelium,
  Enzyme,
  Flow,
  Label,
  Platelet,
  RedCell,
  Schistocyte,
  Strand,
} from './svgParts';
import { LabStrip, Pills, Stepper, VisualFrame } from './parts';
import { useAutoplay, useReducedMotion, type Dir } from './visualUtils';

export type MechanismId = 'ttp' | 'hus' | 'dic' | 'itp' | 'hit';

interface Step {
  title: string;
  text: string;
  labs: { name: string; dir: Dir; note?: string }[];
}

interface Story {
  label: string;
  lesson: string;
  refs: RefId[];
  steps: Step[];
  draw: (step: number, animate: boolean) => ReactNode;
}

const W = 480;
const H = 230;
const TOP = 40;
const BOTTOM = 192;

function Vessel({ children, animate, endoTop, endoBottom, flowOpacity = 1 }: {
  children?: ReactNode;
  animate: boolean;
  endoTop?: ReactNode;
  endoBottom?: ReactNode;
  flowOpacity?: number;
}) {
  return (
    <>
      <rect x={0} y={0} width={W} height={H} fill={C.plasma} />
      <clipPath id="vis-lumen">
        <rect x={0} y={TOP} width={W} height={BOTTOM - TOP} />
      </clipPath>
      <g clipPath="url(#vis-lumen)">
        <Flow top={TOP} bottom={BOTTOM} animate={animate} opacity={flowOpacity} />
      </g>
      {endoTop ?? <Endothelium y={14} h={26} />}
      {endoBottom ?? <Endothelium y={BOTTOM} h={24} />}
      {children}
    </>
  );
}

/** Points along a straight line, for placing platelets on a strand. */
function along(x1: number, y1: number, x2: number, y2: number, n: number) {
  return Array.from({ length: n }, (_, k) => {
    const t = (k + 1) / (n + 1);
    return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t };
  });
}

/** A small platelet-fibrin microthrombus. */
function MicroThrombus({ x, y, fibrin = true, n = 9 }: { x: number; y: number; fibrin?: boolean; n?: number }) {
  return (
    <g>
      {fibrin && (
        <>
          <Strand x1={x - 16} y1={y - 8} x2={x + 16} y2={y + 8} color={C.fibrin} width={1.4} waves={4} amp={2} />
          <Strand x1={x - 14} y1={y + 9} x2={x + 15} y2={y - 9} color={C.fibrin} width={1.4} waves={4} amp={2} />
        </>
      )}
      {Array.from({ length: n }, (_, k) => {
        const a = (k / n) * Math.PI * 2;
        const r = k % 2 ? 6 : 11;
        return <Platelet key={k} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.7} active />;
      })}
    </g>
  );
}

const anchors = [60, 180, 300, 420];

/* ------------------------------------------------------------------ */
/* TTP                                                                  */
/* ------------------------------------------------------------------ */
const ttp: Story = {
  label: 'TTP',
  lesson: '/learn/ttp',
  refs: ['joly2017', 'isthTtpDx2020'],
  steps: [
    {
      title: 'Normal: ADAMTS13 trims VWF',
      text: 'Endothelium releases ultra-large von Willebrand factor (VWF) strings. ADAMTS13 cuts them into smaller pieces, so platelets do not stick in flowing blood.',
      labs: [],
    },
    {
      title: 'ADAMTS13 is missing',
      text: 'In immune TTP an autoantibody blocks or clears ADAMTS13; in congenital TTP both gene copies are faulty. Activity falls below 10% and the strings stay on the vessel wall.',
      labs: [],
    },
    {
      title: 'Platelets stick under shear',
      text: 'In fast-flowing small vessels, platelets bind the strings and build platelet-rich microthrombi. Platelets are used up, often to below 30 ×10⁹/L.',
      labs: [],
    },
    {
      title: 'Red cells are cut',
      text: 'Red cells forced past the microthrombi are torn into schistocytes. LDH rises, haptoglobin falls, and the DAT is negative. Ischemia can hit the brain, heart and gut.',
      labs: [],
    },
    {
      title: 'Why the clotting tests stay normal',
      text: 'These clots are platelets and VWF, not fibrin made by tissue factor. PT/INR and fibrinogen are usually near normal, which separates TTP from DIC. Kidney injury is usually mild.',
      labs: [],
    },
  ],
  draw: (s, animate) => (
    <Vessel animate={animate}>
      {s === 0 &&
        anchors.map((x) => (
          <g key={x}>
            <Strand x1={x} y1={TOP} x2={x + 26} y2={TOP + 20} color={C.vwf} width={2.4} waves={3} amp={3} />
            <Enzyme x={x + 34} y={TOP + 24} rot={200} />
            <Strand x1={x + 50} y1={TOP + 60} x2={x + 66} y2={TOP + 64} color={C.vwf} width={2} waves={2} amp={2} />
          </g>
        ))}
      {s >= 1 &&
        anchors.map((x, k) => (
          <g key={x}>
            <Strand x1={x} y1={TOP} x2={x + 100} y2={TOP + 34} color={C.vwf} width={2.4} waves={9} amp={3} />
            {k % 2 === 0 && <Strand x1={x + 20} y1={BOTTOM} x2={x + 120} y2={BOTTOM - 30} color={C.vwf} width={2.4} waves={9} amp={3} />}
          </g>
        ))}
      {s >= 1 && (
        <>
          <Enzyme x={40} y={128} rot={20} blocked />
          <Enzyme x={250} y={100} rot={-40} blocked />
        </>
      )}
      {s >= 2 &&
        anchors.flatMap((x, k) => [
          ...along(x, TOP, x + 100, TOP + 34, 5).map((p, j) => <Platelet key={`a${k}${j}`} x={p.x} y={p.y + 3} />),
          ...(k % 2 === 0
            ? along(x + 20, BOTTOM, x + 120, BOTTOM - 30, 5).map((p, j) => <Platelet key={`b${k}${j}`} x={p.x} y={p.y - 3} />)
            : []),
        ])}
      {s >= 3 && (
        <>
          <g>
            {Array.from({ length: 26 }, (_, k) => (
              <Platelet key={k} x={318 + (k % 6) * 9} y={TOP + 10 + Math.floor(k / 6) * 9} active />
            ))}
          </g>
          {[
            [392, 96, 20, 0],
            [420, 130, 110, 1],
            [372, 150, 250, 2],
            [450, 82, 300, 0],
            [440, 165, 60, 1],
          ].map(([x, y, r, v], k) => (
            <Schistocyte key={k} x={x} y={y} rot={r} variant={v} />
          ))}
        </>
      )}
      {s === 0 && <Label x={12} y={118} text="ADAMTS13 cuts VWF strings" />}
      {s === 1 && <Label x={12} y={152} text="Antibodies block ADAMTS13" />}
      {s === 2 && <Label x={150} y={125} text="Platelets bind the long strings" />}
      {s === 3 && <Label x={300} y={186} text="Schistocytes downstream" anchor="start" />}
      {s === 4 && <Label x={240} y={125} text="Platelet + VWF clot, little fibrin: PT normal" anchor="middle" />}
    </Vessel>
  ),
};
const ttpLabs: Step['labs'][] = [
  [
    { name: 'Platelets', dir: 'normal' },
    { name: 'Hemoglobin', dir: 'normal' },
    { name: 'LDH', dir: 'normal' },
    { name: 'Haptoglobin', dir: 'normal' },
    { name: 'PT/INR', dir: 'normal' },
    { name: 'Fibrinogen', dir: 'normal' },
    { name: 'ADAMTS13', dir: 'normal', note: 'normal' },
  ],
];
ttpLabs[1] = ttpLabs[0].map((l) => (l.name === 'ADAMTS13' ? { ...l, dir: 'down2' as Dir, note: '<10%' } : l));
ttpLabs[2] = ttpLabs[1].map((l) => (l.name === 'Platelets' ? { ...l, dir: 'down2' as Dir } : l));
ttpLabs[3] = ttpLabs[2].map((l) =>
  l.name === 'Hemoglobin' ? { ...l, dir: 'down' as Dir } : l.name === 'LDH' ? { ...l, dir: 'up2' as Dir } : l.name === 'Haptoglobin' ? { ...l, dir: 'down2' as Dir } : l
);
ttpLabs[4] = ttpLabs[3];
ttp.steps.forEach((st, k) => (st.labs = ttpLabs[k]));

/* ------------------------------------------------------------------ */
/* HUS: STEC and complement-mediated                                    */
/* ------------------------------------------------------------------ */
function Toxin({ x, y }: { x: number; y: number }) {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = (k / 6) * Math.PI * 2;
    return `${(x + Math.cos(a) * 5).toFixed(1)},${(y + Math.sin(a) * 5).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={C.toxin} stroke="#a16207" strokeWidth={1} />;
}

function Mac({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return <circle cx={x} cy={y} r={5} fill="none" stroke={C.mac} strokeWidth={2.4} opacity={opacity} />;
}

const husLabs = (s: number, complementBlocked = false): Step['labs'] => [
  { name: 'Platelets', dir: complementBlocked ? 'up' : s >= 1 ? 'down' : 'normal', note: complementBlocked ? 'rising' : undefined },
  { name: 'Hemoglobin', dir: s >= 2 ? 'down' : 'normal' },
  { name: 'LDH', dir: complementBlocked ? 'down' : s >= 2 ? 'up' : 'normal', note: complementBlocked ? 'falling' : undefined },
  { name: 'Haptoglobin', dir: s >= 2 ? 'down' : 'normal' },
  { name: 'Creatinine', dir: s >= 2 ? 'up2' : s >= 1 ? 'up' : 'normal' },
  { name: 'PT/INR', dir: 'normal' },
  { name: 'ADAMTS13', dir: 'normal', note: s >= 3 ? '>10%' : 'normal' },
];

const stec: Story = {
  label: 'STEC-HUS',
  lesson: '/learn/hus',
  refs: ['kdigoAhus2017'],
  steps: [
    {
      title: 'Toxin reaches the kidney',
      text: 'After bloody diarrhea from Shiga toxin-producing E. coli, toxin enters the blood and binds its receptor (Gb3) on endothelium, which is rich in the glomerulus.',
      labs: husLabs(0),
    },
    {
      title: 'Injured endothelium turns pro-thrombotic',
      text: 'Swollen, damaged endothelial cells trap platelets and fibrin in small renal vessels. Creatinine starts to climb.',
      labs: husLabs(1),
    },
    {
      title: 'Red cells are sheared',
      text: 'Red cells squeezed through narrowed vessels become schistocytes. The kidney takes the main hit: oliguria and a sharp creatinine rise.',
      labs: husLabs(2),
    },
    {
      title: 'ADAMTS13 works normally',
      text: 'ADAMTS13 is well above 10%, so this is not TTP. Plasma exchange has shown no benefit in pediatric STEC-HUS; care is supportive, with early fluids and dialysis if needed.',
      labs: husLabs(3),
    },
  ],
  draw: (s, animate) => (
    <Vessel
      animate={animate}
      endoTop={<Endothelium y={14} h={s >= 1 ? 32 : 26} tone={s >= 1 ? C.endoHurt : C.endo} from={2} to={8} />}
      endoBottom={<Endothelium y={s >= 1 ? 186 : BOTTOM} h={s >= 1 ? 30 : 24} tone={s >= 1 ? C.endoHurt : C.endo} from={3} to={9} />}
    >
      {[
        [70, 90],
        [150, 130],
        [210, 70],
        [300, 160],
        [360, 110],
      ].map(([x, y], k) => (
        <Toxin key={k} x={x} y={y} />
      ))}
      {[120, 170, 230, 280, 330].map((x) => (
        <Toxin key={x} x={x} y={s >= 1 ? 49 : 43} />
      ))}
      {s >= 1 && (
        <>
          <MicroThrombus x={250} y={62} />
          <MicroThrombus x={370} y={172} />
          <MicroThrombus x={150} y={170} n={7} />
        </>
      )}
      {s >= 2 &&
        [
          [300, 100, 30, 0],
          [420, 120, 140, 1],
          [440, 80, 260, 2],
          [400, 150, 80, 0],
        ].map(([x, y, r, v], k) => <Schistocyte key={k} x={x} y={y} rot={r} variant={v} />)}
      {s >= 3 && (
        <>
          <Enzyme x={60} y={150} rot={10} />
          <Enzyme x={200} y={110} rot={-20} />
        </>
      )}
      {s === 0 && <Label x={110} y={120} text="Shiga toxin binds Gb3" />}
      {s === 1 && <Label x={240} y={110} text="Platelet-fibrin microthrombi" anchor="middle" />}
      {s === 2 && <Label x={300} y={135} text="Schistocytes" />}
      {s === 3 && <Label x={20} y={120} text="ADAMTS13 normal" />}
    </Vessel>
  ),
};

const complement: Story = {
  label: 'Complement HUS',
  lesson: '/learn/hus',
  refs: ['kdigoAhus2017'],
  steps: [
    {
      title: 'Complement is always ticking over',
      text: 'C3b lands on cell surfaces all the time. Factor H, factor I and CD46 clear it from our own endothelium.',
      labs: husLabs(0),
    },
    {
      title: 'The brakes fail',
      text: 'A variant in CFH, CFI, CD46, C3 or CFB, or an anti-factor H antibody, lets C3b build up. C5 is cleaved and C5b-9 punches holes in the endothelium.',
      labs: husLabs(1),
    },
    {
      title: 'Microthrombi and schistocytes',
      text: 'Damaged endothelium triggers platelet-fibrin microthrombi, mainly in the kidney. There is no diarrhea trigger, ADAMTS13 is above 10% and STEC tests are negative.',
      labs: husLabs(3),
    },
    {
      title: 'Block C5',
      text: 'Eculizumab or ravulizumab block C5, so C5b-9 is no longer made. Platelets and LDH improve. Vaccinate against meningococcus and give prophylaxis.',
      labs: husLabs(3, true),
    },
  ],
  draw: (s, animate) => {
    const surface = [30, 75, 120, 165, 210, 255, 300, 345, 390, 435];
    return (
      <Vessel
        animate={animate}
        endoTop={<Endothelium y={14} h={26} tone={s === 1 || s === 2 ? C.endoHurt : C.endo} from={1} to={9} />}
      >
        {surface.map((x, k) => (
          <circle key={x} cx={x} cy={TOP + 4} r={3.2} fill={C.c3} opacity={s === 0 && k % 2 ? 0 : 1} />
        ))}
        {s === 0 &&
          surface
            .filter((_, k) => k % 2)
            .map((x) => <rect key={x} x={x - 6} y={TOP + 9} width={12} height={7} rx={3} fill={C.fh} />)}
        {s >= 1 &&
          surface.flatMap((x, k) =>
            k % 2 ? [<circle key={`c${x}`} cx={x + 10} cy={TOP + 6} r={3.2} fill={C.c3} />] : []
          )}
        {s >= 1 && surface.filter((_, k) => k % 3 === 1).map((x) => <Mac key={x} x={x} y={TOP - 4} opacity={s === 3 ? 0.2 : 1} />)}
        {s >= 2 && (
          <>
            <MicroThrombus x={200} y={64} />
            <MicroThrombus x={360} y={64} />
            {[
              [270, 120, 40, 0],
              [420, 140, 200, 1],
              [440, 95, 90, 2],
            ].map(([x, y, r, v], k) => (
              <Schistocyte key={k} x={x} y={y} rot={r} variant={v} />
            ))}
          </>
        )}
        {s === 3 && (
          <g>
            <rect x={150} y={150} width={180} height={26} rx={8} fill="#ffffff" stroke={C.ab} />
            <Antibody x={170} y={168} rot={180} />
            <Label x={185} y={167} text="anti-C5 blocks C5b-9" />
          </g>
        )}
        {s === 0 && <Label x={20} y={78} text="Factor H (blue) clears C3b (green)" />}
        {s === 1 && <Label x={20} y={78} text="C3b builds up; C5b-9 rings attack" />}
        {s === 2 && <Label x={240} y={150} text="Kidney-predominant TMA" anchor="middle" />}
      </Vessel>
    );
  },
};

/* ------------------------------------------------------------------ */
/* DIC                                                                  */
/* ------------------------------------------------------------------ */
const dicLabs = (s: number): Step['labs'] => [
  { name: 'Platelets', dir: s >= 2 ? 'down' : 'normal', note: s >= 2 ? '↓ falling' : undefined },
  { name: 'PT/INR', dir: s >= 2 ? 'up' : 'normal' },
  { name: 'Fibrinogen', dir: s >= 2 ? 'var' : 'normal', note: s >= 2 ? 'falls*' : undefined },
  { name: 'D-dimer', dir: s >= 3 ? 'up2' : s >= 1 ? 'up' : 'normal' },
  { name: 'Schistocytes', dir: s >= 3 ? 'var' : 'neg', note: s >= 3 ? 'few' : undefined },
  { name: 'ADAMTS13', dir: 'normal', note: 'not <10%' },
  { name: 'Organs', dir: s >= 2 ? 'var' : 'normal', note: s >= 2 ? 'failing' : 'ok' },
];

const dic: Story = {
  label: 'DIC',
  lesson: '/learn/dic',
  refs: ['isthDic2025', 'isthDic2025review', 'taylor2001'],
  steps: [
    {
      title: 'A trigger exposes tissue factor',
      text: 'Sepsis, trauma, cancer or an obstetric emergency puts tissue factor on endothelium and monocytes. DIC is always secondary to something.',
      labs: dicLabs(0),
    },
    {
      title: 'Thrombin runs through the whole circulation',
      text: 'Thrombin turns fibrinogen into fibrin in many small vessels at once and traps platelets. Microthrombi starve organs.',
      labs: dicLabs(1),
    },
    {
      title: 'Platelets and clotting factors are used up',
      text: 'Consumption lowers platelets and prolongs the PT. *Fibrinogen is an acute-phase protein, so in sepsis it often stays normal; a falling trend matters more than one value.',
      labs: dicLabs(2),
    },
    {
      title: 'Plasmin breaks the fibrin',
      text: 'Fibrinolysis cuts cross-linked fibrin into D-dimer, which climbs very high. A few schistocytes may appear, usually fewer than in TTP or HUS.',
      labs: dicLabs(3),
    },
    {
      title: 'Clotting or bleeding: two faces',
      text: 'In sepsis, fibrinolysis is held back, so microthrombi and organ failure dominate. In acute promyelocytic leukemia, trauma and obstetric DIC, fibrinolysis is strong and bleeding dominates. Treat the cause in both.',
      labs: dicLabs(3),
    },
  ],
  draw: (s, animate) => {
    const tfSpots = [40, 110, 190, 270, 350, 430];
    return (
      <Vessel animate={animate} flowOpacity={s >= 2 ? 0.75 : 1}>
        {tfSpots.map((x) => (
          <polygon key={x} points={`${x - 5},${TOP + 1} ${x + 5},${TOP + 1} ${x},${TOP + 10}`} fill={C.tf} />
        ))}
        {tfSpots.map((x) => (
          <polygon key={`b${x}`} points={`${x + 15},${BOTTOM - 1} ${x + 25},${BOTTOM - 1} ${x + 20},${BOTTOM - 10}`} fill={C.tf} />
        ))}
        {s >= 1 &&
          [
            [70, TOP + 2, 120, BOTTOM - 2],
            [200, TOP + 2, 170, BOTTOM - 2],
            [300, TOP + 2, 350, BOTTOM - 2],
            [420, TOP + 2, 390, BOTTOM - 2],
          ].map(([x1, y1, x2, y2], k) =>
            s >= 3 ? (
              <g key={k}>
                <Strand x1={x1} y1={y1} x2={x1 + (x2 - x1) * 0.35} y2={y1 + (y2 - y1) * 0.35} color={C.fibrin} width={1.8} waves={4} amp={3} />
                <Strand x1={x1 + (x2 - x1) * 0.65} y1={y1 + (y2 - y1) * 0.65} x2={x2} y2={y2} color={C.fibrin} width={1.8} waves={4} amp={3} />
                {[0.45, 0.52, 0.58].map((t) => (
                  <g key={t}>
                    <circle cx={x1 + (x2 - x1) * t - 3} cy={y1 + (y2 - y1) * t} r={2.4} fill="#a16207" />
                    <circle cx={x1 + (x2 - x1) * t + 2} cy={y1 + (y2 - y1) * t} r={2.4} fill="#a16207" />
                  </g>
                ))}
              </g>
            ) : (
              <g key={k}>
                <Strand x1={x1} y1={y1} x2={x2} y2={y2} color={C.fibrin} width={1.8} waves={10} amp={3} />
                <Strand x1={x1 + 12} y1={y1} x2={x2 - 10} y2={y2} color={C.fibrin} width={1.4} waves={10} amp={3} />
                {along(x1, y1, x2, y2, 4).map((p, j) => (
                  <Platelet key={j} x={p.x + 6} y={p.y} active={s >= 2} />
                ))}
              </g>
            )
          )}
        {s >= 3 && (
          <>
            <Schistocyte x={250} y={115} rot={60} variant={0} />
            <Schistocyte x={460} y={140} rot={200} variant={2} />
          </>
        )}
        {s === 0 && <Label x={240} y={120} text="Tissue factor (orange) on the vessel wall" anchor="middle" />}
        {s === 1 && <Label x={240} y={120} text="Fibrin in many vessels at once" anchor="middle" />}
        {s === 2 && <Label x={240} y={120} text="Platelets and factors consumed" anchor="middle" />}
        {s === 3 && <Label x={240} y={100} text="Fibrin cut into D-dimer" anchor="middle" />}
        {s === 4 && <Label x={240} y={100} text="Clots (sepsis) or bleeding (APL, trauma)" anchor="middle" />}
      </Vessel>
    );
  },
};

/* ------------------------------------------------------------------ */
/* ITP                                                                  */
/* ------------------------------------------------------------------ */
const itpLabs = (s: number): Step['labs'] => [
  { name: 'Platelets', dir: s >= 1 ? 'down2' : 'down' },
  { name: 'Hemoglobin', dir: 'normal' },
  { name: 'White cells', dir: 'normal' },
  { name: 'Smear', dir: s >= 3 ? 'var' : 'normal', note: s >= 3 ? 'big plts' : 'normal' },
  { name: 'LDH', dir: 'normal' },
  { name: 'PT/INR', dir: 'normal' },
  { name: 'Fibrinogen', dir: 'normal' },
];

function Megakaryocyte({ x, y, coated, budding }: { x: number; y: number; coated: boolean; budding: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={34} fill="#ddd6fe" />
      <path
        d={`M${x - 16},${y - 4} q8,-18 18,-6 q12,-12 16,6 q8,14 -6,18 q-10,10 -18,-2 q-14,0 -10,-16 Z`}
        fill="#6d28d9"
        opacity={0.85}
      />
      {Array.from({ length: budding }, (_, k) => (
        <Platelet key={k} x={x + 40 + k * 11} y={y - 14 + (k % 2) * 16} />
      ))}
      {coated &&
        [
          [-30, -18, -60],
          [28, -22, 40],
          [-26, 24, 220],
          [30, 20, 140],
        ].map(([dx, dy, r], k) => <Antibody key={k} x={x + dx} y={y + dy} rot={r} />)}
    </g>
  );
}

const itp: Story = {
  label: 'ITP',
  lesson: '/learn/itp',
  refs: ['icrItp2019', 'ashItp2019'],
  steps: [
    {
      title: 'Antibodies coat platelets',
      text: 'IgG autoantibodies bind platelet glycoproteins, most often GPIIb/IIIa. The coated platelets are marked for removal.',
      labs: itpLabs(0),
    },
    {
      title: 'The spleen clears them',
      text: 'Macrophages in the spleen grab antibody-coated platelets by their Fc receptors. Platelet survival is shortened.',
      labs: itpLabs(1),
    },
    {
      title: 'Production is held back too',
      text: 'Antibodies and T cells also hit megakaryocytes in the marrow, and thrombopoietin is not raised enough to compensate. This is why TPO receptor agonists work.',
      labs: itpLabs(2),
    },
    {
      title: 'What is left works well',
      text: 'The remaining platelets are young and large, and the rest of the blood count and smear are normal. Bleeding, not the number, decides treatment.',
      labs: itpLabs(3),
    },
  ],
  draw: (s) => (
    <>
      <rect x={0} y={0} width={W} height={H} fill={C.plasma} />
      <rect x={0} y={0} width={150} height={H} fill="#f5f3ff" />
      <rect x={330} y={0} width={150} height={H} fill="#fff1f2" />
      <Label x={75} y={20} text="Bone marrow" anchor="middle" />
      <Label x={240} y={20} text="Blood" anchor="middle" />
      <Label x={405} y={20} text="Spleen" anchor="middle" />
      <Megakaryocyte x={70} y={120} coated={s >= 2} budding={s >= 2 ? 1 : 3} />
      {[
        [180, 60],
        [230, 95],
        [280, 70],
        [200, 150],
        [260, 175],
        [300, 130],
      ].map(([x, y], k) => {
        const gone = s >= 1 && k % 3 !== 0;
        if (gone) return null;
        const big = s >= 3;
        return (
          <g key={k}>
            <Platelet x={x} y={y} s={big ? 1.8 : 1} />
            {s <= 2 && (
              <>
                <Antibody x={x - 6} y={y - 8} rot={-30} />
                <Antibody x={x + 7} y={y + 8} rot={160} />
              </>
            )}
          </g>
        );
      })}
      <RedCell x={240} y={130} />
      <RedCell x={170} y={110} />
      <RedCell x={310} y={190} />
      <g>
        <path d="M360,120 q10,-55 60,-50 q50,10 40,60 q-5,55 -55,50 q-50,-5 -45,-60 Z" fill="#fda4af" />
        <ellipse cx={420} cy={110} rx={14} ry={9} fill="#9f1239" opacity={0.7} />
        {s >= 1 &&
          [
            [395, 140],
            [430, 150],
            [405, 90],
          ].map(([x, y], k) => (
            <g key={k}>
              <Platelet x={x} y={y} />
              <Antibody x={x + 6} y={y - 7} rot={30} />
            </g>
          ))}
      </g>
      {s >= 1 && <path d="M310,100 L352,110" stroke={C.muted} strokeWidth={2} markerEnd="url(#vis-arrow)" />}
      <defs>
        <marker id="vis-arrow" markerWidth={8} markerHeight={8} refX={6} refY={4} orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill={C.muted} />
        </marker>
      </defs>
      {s === 0 && <Label x={240} y={215} text="IgG (blue) on platelets" anchor="middle" />}
      {s === 1 && <Label x={405} y={215} text="Macrophages eat them" anchor="middle" />}
      {s === 2 && <Label x={75} y={215} text="Fewer platelets made" anchor="middle" />}
      {s === 3 && <Label x={240} y={215} text="Few, large platelets" anchor="middle" />}
    </>
  ),
};

/* ------------------------------------------------------------------ */
/* HIT                                                                  */
/* ------------------------------------------------------------------ */
function Pf4Heparin({ x, y, ab = false }: { x: number; y: number; ab?: boolean }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((k) => (
        <circle key={k} cx={x - 12 + k * 6} cy={y} r={2.2} fill={C.heparin} />
      ))}
      <rect x={x - 10} y={y - 8} width={7} height={7} fill={C.pf4} />
      <rect x={x + 2} y={y - 8} width={7} height={7} fill={C.pf4} />
      {ab && (
        <>
          <Antibody x={x - 6} y={y - 16} rot={0} />
          <Antibody x={x + 6} y={y - 16} rot={0} />
        </>
      )}
    </g>
  );
}

const hitLabs = (s: number): Step['labs'] => [
  { name: 'Platelets', dir: s >= 2 ? 'down' : 'normal', note: s === 4 ? 'rising' : s >= 2 ? '↓ >50%' : undefined },
  { name: 'D-dimer', dir: s >= 3 ? 'up' : 'normal' },
  { name: 'PT/INR', dir: 'normal' },
  { name: 'Fibrinogen', dir: 'normal' },
  { name: 'Schistocytes', dir: 'neg' },
  { name: 'PF4 antibody', dir: s >= 1 ? 'pos' : 'neg' },
  { name: 'Clot', dir: s >= 3 ? 'pos' : 'neg', note: s >= 3 ? 'yes' : 'no' },
];

const hit: Story = {
  label: 'HIT',
  lesson: '/learn/hit',
  refs: ['greinacher2015', 'ashHit2018'],
  steps: [
    {
      title: 'Heparin meets PF4',
      text: 'Platelets release platelet factor 4 (PF4, orange). Heparin (green chain) binds PF4 and changes its shape, exposing new targets for the immune system.',
      labs: hitLabs(0),
    },
    {
      title: 'IgG appears, typically 5–10 days in',
      text: 'The body makes IgG against PF4–heparin complexes. With heparin in the last 30 days, the antibodies are already there and the fall can start within a day.',
      labs: hitLabs(1),
    },
    {
      title: 'Immune complexes fire platelets',
      text: 'Antibody-coated complexes bind FcγRIIa on platelets and activate them. Activated platelets release more PF4, which feeds the cycle, and are cleared. Counts fall by over 50% but rarely below 20 ×10⁹/L.',
      labs: hitLabs(2),
    },
    {
      title: 'A thrombin burst makes clots',
      text: 'Platelet, monocyte and endothelial activation generate thrombin. The danger is thrombosis, venous more than arterial, not bleeding.',
      labs: hitLabs(3),
    },
    {
      title: 'Stop every heparin',
      text: 'Stop all heparin, including flushes, and start a non-heparin anticoagulant. Do not start warfarin until platelets have recovered (ASH 2018).',
      labs: hitLabs(4),
    },
  ],
  draw: (s, animate) => (
    <Vessel animate={animate}>
      {s < 4 &&
        [
          [70, 75],
          [170, 140],
          [260, 80],
          [360, 150],
          [430, 70],
        ].map(([x, y], k) => <Pf4Heparin key={k} x={x} y={y} ab={s >= 1} />)}
      {s === 4 &&
        [
          [70, 75],
          [260, 80],
          [430, 70],
        ].map(([x, y], k) => (
          <g key={k} opacity={0.5}>
            <Pf4Heparin x={x} y={y} />
            <line x1={x - 16} y1={y - 12} x2={x + 16} y2={y + 6} stroke={C.mac} strokeWidth={2.5} />
          </g>
        ))}
      {[
        [110, 110],
        [215, 115],
        [310, 110],
        [400, 115],
      ].map(([x, y], k) => (
        <g key={k}>
          <Platelet x={x} y={y} active={s >= 2 && s < 4} s={1.3} />
          {s >= 2 && s < 4 && (
            <>
              <Antibody x={x} y={y - 12} rot={0} />
              <rect x={x - 4} y={y - 26} width={7} height={7} fill={C.pf4} />
            </>
          )}
        </g>
      ))}
      {s >= 3 && (
        <g>
          {Array.from({ length: 22 }, (_, k) => (
            <Platelet key={k} x={360 + (k % 7) * 10} y={BOTTOM - 8 - Math.floor(k / 7) * 9} active />
          ))}
          <Strand x1={350} y1={BOTTOM - 4} x2={440} y2={BOTTOM - 34} color={C.fibrin} width={1.6} waves={6} amp={3} />
          <Strand x1={352} y1={BOTTOM - 30} x2={438} y2={BOTTOM - 6} color={C.fibrin} width={1.6} waves={6} amp={3} />
        </g>
      )}
      {s === 0 && <Label x={240} y={186} text="PF4 (orange) + heparin (green)" anchor="middle" />}
      {s === 1 && <Label x={240} y={186} text="IgG binds the complexes" anchor="middle" />}
      {s === 2 && <Label x={240} y={186} text="FcγRIIa: platelets activated" anchor="middle" />}
      {s === 3 && <Label x={180} y={186} text="Thrombus" anchor="middle" />}
      {s === 4 && <Label x={240} y={186} text="No heparin, no new complexes" anchor="middle" />}
    </Vessel>
  ),
};

const stories: Record<Exclude<MechanismId, 'hus'> | 'stec' | 'complement', Story> = {
  ttp,
  stec,
  complement,
  dic,
  itp,
  hit,
};

type StoryId = keyof typeof stories;

const tabs: { id: StoryId; label: string }[] = [
  { id: 'ttp', label: 'TTP' },
  { id: 'stec', label: 'STEC-HUS' },
  { id: 'complement', label: 'Complement HUS' },
  { id: 'dic', label: 'DIC' },
  { id: 'itp', label: 'ITP' },
  { id: 'hit', label: 'HIT' },
];

export function MechanismExplorer({ initial = 'ttp', locked = false }: { initial?: MechanismId; locked?: boolean }) {
  const start: StoryId = initial === 'hus' ? 'stec' : initial;
  const [id, setId] = useState<StoryId>(start);
  const story = stories[id];
  const { step, setStep, playing, setPlaying, reset } = useAutoplay(story.steps.length, 5500);
  const reduced = useReducedMotion();
  const visibleTabs = locked ? tabs.filter((t) => (initial === 'hus' ? t.id === 'stec' || t.id === 'complement' : t.id === start)) : tabs;
  const s = story.steps[step];

  return (
    <VisualFrame
      title="Mechanism explorer"
      teaches="Step through what happens inside the vessel, and watch the lab results change at each step."
      refs={story.refs}
    >
      {visibleTabs.length > 1 && (
        <Pills
          label="Condition"
          options={visibleTabs}
          value={id}
          onChange={(v) => {
            setId(v);
            reset();
          }}
        />
      )}
      <div className="overflow-hidden rounded-lg border">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" role="img" aria-label={`${story.label}: ${s.title}. ${s.text}`}>
          {story.draw(step, !reduced)}
        </svg>
      </div>
      <div className="min-h-[6.5rem]" aria-live="polite">
        <p className="font-semibold">
          {step + 1}. {s.title}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
      </div>
      <Stepper step={step} total={story.steps.length} onStep={setStep} playing={playing} onPlay={setPlaying} />
      <LabStrip labs={s.labs} />
      {!locked && (
        <p className="text-xs">
          <Link to={story.lesson} className="text-primary hover:underline">
            Read the {story.label} lesson
          </Link>
        </p>
      )}
    </VisualFrame>
  );
}
