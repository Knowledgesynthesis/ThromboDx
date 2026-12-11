import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  FILM_H,
  FILM_W,
  countKind,
  layoutFilm,
  percent,
  redCellKinds,
  schistocyteReading,
  type Cell,
  type CellKind,
  type Population,
} from '@/lib/visuals';
import { Schistocyte } from './svgParts';
import { Pills, VisualFrame } from './parts';

export type FilmId = 'normal' | 'ttp' | 'itp' | 'pseudo' | 'blasts' | 'evans';

const SM = {
  bg: '#fbeee6',
  rbc: '#e58f8c',
  pale: '#f8d9d5',
  sphero: '#cf4f4b',
  poly: '#c6a0b6',
  polyPale: '#dfc7d3',
  plt: '#6b46c1',
  nucleus: '#5b3f8f',
};

interface Film {
  id: FilmId;
  label: string;
  counts: Partial<Record<CellKind, number>>;
  seed: number;
  answer: string;
  explain: string;
}

const diagnoses = [
  'Normal film',
  'Thrombotic microangiopathy',
  'ITP pattern',
  'Pseudothrombocytopenia',
  'Marrow infiltration',
  'Immune hemolysis with low platelets',
];

const films: Film[] = [
  {
    id: 'normal',
    label: 'Film A',
    counts: { rbc: 96, plt: 8, neut: 1 },
    seed: 11,
    answer: 'Normal film',
    explain: 'Round red cells with central pallor and a normal scatter of platelets. Start every low count by checking that the smear agrees.',
  },
  {
    id: 'ttp',
    label: 'Film B',
    counts: { rbc: 88, schisto: 7, poly: 4, plt: 1 },
    seed: 23,
    answer: 'Thrombotic microangiopathy',
    explain: 'Helmet cells, triangles and small fragments, polychromatic young red cells and almost no platelets. This is microangiopathic hemolysis: think TTP, HUS or another TMA today.',
  },
  {
    id: 'itp',
    label: 'Film C',
    counts: { rbc: 96, plt: 1, giant: 2 },
    seed: 37,
    answer: 'ITP pattern',
    explain: 'Normal red cells, few platelets, and the ones present are large. Nothing else is wrong. This fits ITP, which stays a diagnosis of exclusion.',
  },
  {
    id: 'pseudo',
    label: 'Film D',
    counts: { rbc: 94, clump: 3, plt: 1 },
    seed: 41,
    answer: 'Pseudothrombocytopenia',
    explain: 'Platelets are present but stuck in clumps, so the analyzer counts them low. Repeat the count in a citrate or heparin tube. No treatment needed.',
  },
  {
    id: 'blasts',
    label: 'Film E',
    counts: { rbc: 78, blast: 4, plt: 1 },
    seed: 53,
    answer: 'Marrow infiltration',
    explain: 'Large blasts with big nuclei and nucleoli, and few platelets. Low platelets from a marrow that is full of something else. Call hematology the same day.',
  },
  {
    id: 'evans',
    label: 'Film F',
    counts: { rbc: 80, sphero: 12, poly: 4, plt: 1 },
    seed: 67,
    answer: 'Immune hemolysis with low platelets',
    explain: 'Small, dense spherocytes without central pallor, not fragments. Hemolysis plus low platelets here points to immune destruction (send a DAT; Evans syndrome if both are immune), not to TMA.',
  },
];

const cellInfo: Record<CellKind, { name: string; text: string }> = {
  rbc: { name: 'Normal red cell', text: 'Round, with central pallor about a third of its width.' },
  schisto: {
    name: 'Schistocyte',
    text: 'A red cell fragment with straight edges or sharp angles: helmet cell, triangle or small irregular piece. Made when red cells are cut in damaged small vessels.',
  },
  sphero: {
    name: 'Spherocyte',
    text: 'Small, dense and round with no central pallor. Points to immune hemolysis or hereditary spherocytosis, not to TMA. Do not count it as a schistocyte.',
  },
  poly: {
    name: 'Polychromatic red cell',
    text: 'Larger, blue-grey young red cell (reticulocyte). The marrow is answering blood loss or hemolysis.',
  },
  plt: { name: 'Platelet', text: 'Small purple fragment. The smear tells you whether a low count is real.' },
  giant: {
    name: 'Giant platelet',
    text: 'As big as a red cell. Seen in ITP (young platelets) and inherited macrothrombocytopenias; analyzers can miss them as platelets.',
  },
  clump: {
    name: 'Platelet clump',
    text: 'Platelets stuck together. EDTA-dependent clumping makes the analyzer count falsely low. Recount in citrate or heparin.',
  },
  blast: {
    name: 'Blast',
    text: 'Large cell, nucleus filling most of it, fine chromatin and nucleoli. Low platelets with blasts means marrow failure until proven otherwise.',
  },
  neut: { name: 'Neutrophil', text: 'Segmented nucleus. A normal white cell, shown for scale.' },
  lymph: { name: 'Lymphocyte', text: 'Small round nucleus with a thin rim of cytoplasm.' },
};

function FilmCell({ c }: { c: Cell }) {
  switch (c.kind) {
    case 'rbc':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill={SM.rbc} />
          <circle cx={c.x} cy={c.y} r={c.r * 0.36} fill={SM.pale} />
        </g>
      );
    case 'schisto':
      return <Schistocyte x={c.x} y={c.y} rot={c.rot} variant={c.variant} fill={SM.rbc} s={0.95} />;
    case 'sphero':
      return <circle cx={c.x} cy={c.y} r={c.r} fill={SM.sphero} />;
    case 'poly':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill={SM.poly} />
          <circle cx={c.x} cy={c.y} r={c.r * 0.25} fill={SM.polyPale} />
        </g>
      );
    case 'plt':
      return <circle cx={c.x} cy={c.y} r={2.6} fill={SM.plt} />;
    case 'giant':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill="#8b5cf6" opacity={0.75} />
          {[
            [-3, -2],
            [2, 2],
            [3, -3],
            [-2, 3],
          ].map(([dx, dy], k) => (
            <circle key={k} cx={c.x + dx} cy={c.y + dy} r={1.2} fill="#3b0764" />
          ))}
        </g>
      );
    case 'clump':
      return (
        <g>
          {Array.from({ length: 12 }, (_, k) => {
            const a = (k / 12) * Math.PI * 2 + c.rot;
            const r = k % 3 === 0 ? 3 : k % 2 ? 7 : 11;
            return <circle key={k} cx={c.x + Math.cos(a) * r} cy={c.y + Math.sin(a) * r} r={2.6} fill={SM.plt} />;
          })}
        </g>
      );
    case 'blast':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill="#b9cfea" />
          <circle cx={c.x + 1} cy={c.y} r={c.r * 0.8} fill={SM.nucleus} />
          <circle cx={c.x - 4} cy={c.y - 3} r={2.6} fill="#9a86c4" />
          <circle cx={c.x + 5} cy={c.y + 4} r={2.2} fill="#9a86c4" />
        </g>
      );
    case 'neut':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill="#f0dde4" />
          <circle cx={c.x - 6} cy={c.y - 2} r={5} fill={SM.nucleus} />
          <circle cx={c.x + 1} cy={c.y + 4} r={5} fill={SM.nucleus} />
          <circle cx={c.x + 7} cy={c.y - 3} r={4.5} fill={SM.nucleus} />
        </g>
      );
    case 'lymph':
      return (
        <g>
          <circle cx={c.x} cy={c.y} r={c.r} fill="#b9cfea" />
          <circle cx={c.x} cy={c.y} r={c.r * 0.82} fill={SM.nucleus} />
        </g>
      );
  }
}

type Mode = 'identify' | 'count';

export function SmearLab({ initial = 'normal' }: { initial?: FilmId }) {
  const [filmId, setFilmId] = useState<FilmId>(initial);
  const [mode, setMode] = useState<Mode>(initial === 'ttp' ? 'count' : 'identify');
  const [selected, setSelected] = useState<Cell | null>(null);
  const [guess, setGuess] = useState<Record<string, string>>({});
  const [taps, setTaps] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const [population, setPopulation] = useState<Population>('adult');

  const film = films.find((f) => f.id === filmId)!;
  const cells = useMemo(() => layoutFilm(film.counts, film.seed), [film]);
  const reds = countKind(cells, redCellKinds);
  const trueSchisto = countKind(cells, ['schisto']);

  const pick = (id: FilmId) => {
    setFilmId(id);
    setSelected(null);
    setTaps(new Set());
    setChecked(false);
  };

  const tap = (c: Cell) => {
    if (mode === 'identify') {
      setSelected(c);
      return;
    }
    if (checked || !redCellKinds.includes(c.kind)) return;
    const next = new Set(taps);
    if (next.has(c.id)) next.delete(c.id);
    else next.add(c.id);
    setTaps(next);
  };

  const tapped = cells.filter((c) => taps.has(c.id));
  const hits = tapped.filter((c) => c.kind === 'schisto').length;
  const falseTaps = tapped.length - hits;
  const myPct = percent(tapped.length, reds);
  const truePct = percent(trueSchisto, reds);
  const reading = schistocyteReading(checked ? truePct : myPct, population);
  const answered = guess[filmId];

  return (
    <VisualFrame
      title="Smear lab"
      teaches="Read six blood films the way a hematologist does: name each cell, decide what the film shows, and count schistocytes against the ICSH cut-off."
      refs={['icsh2021']}
    >
      <Pills label="Film" options={films.map((f) => ({ id: f.id, label: f.label }))} value={filmId} onChange={pick} />
      <Pills
        label="Mode"
        options={[
          { id: 'identify', label: 'Tap to identify' },
          { id: 'count', label: 'Count schistocytes' },
        ]}
        value={mode}
        onChange={(m) => {
          setMode(m);
          setSelected(null);
          setTaps(new Set());
          setChecked(false);
        }}
      />
      <div className="overflow-hidden rounded-lg border">
        <svg
          viewBox={`0 0 ${FILM_W} ${FILM_H}`}
          className="w-full h-auto block touch-manipulation"
          role="group"
          aria-label={`${film.label}: blood film with ${cells.length} cells. ${mode === 'count' ? 'Tap each schistocyte.' : 'Tap a cell to name it.'}`}
        >
          <rect width={FILM_W} height={FILM_H} fill={SM.bg} />
          {cells.map((c) => {
            const isTap = taps.has(c.id);
            const ring =
              mode === 'identify'
                ? selected?.id === c.id
                  ? '#2563eb'
                  : null
                : checked
                  ? isTap && c.kind === 'schisto'
                    ? '#16a34a'
                    : isTap
                      ? '#dc2626'
                      : c.kind === 'schisto'
                        ? '#d97706'
                        : null
                  : isTap
                    ? '#2563eb'
                    : null;
            return (
              <g
                key={c.id}
                role="button"
                tabIndex={mode === 'identify' || redCellKinds.includes(c.kind) ? 0 : -1}
                aria-label={mode === 'identify' ? cellInfo[c.kind].name : `Red cell ${c.id + 1}${isTap ? ', marked' : ''}`}
                onClick={() => tap(c)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    tap(c);
                  }
                }}
                className="cursor-pointer outline-none focus-visible:[&>circle:last-child]:stroke-blue-600"
              >
                <FilmCell c={c} />
                {ring && (
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={Math.max(c.r, 6) + 3}
                    fill="none"
                    stroke={ring}
                    strokeWidth={2.2}
                    strokeDasharray={checked && !isTap ? '3 2' : undefined}
                  />
                )}
                <circle cx={c.x} cy={c.y} r={Math.max(c.r, 9)} fill="transparent" stroke="transparent" strokeWidth={2} />
              </g>
            );
          })}
        </svg>
      </div>

      {mode === 'identify' ? (
        <div className="space-y-4">
          <div className="min-h-[4.5rem] rounded-md bg-muted/40 p-3 text-sm" aria-live="polite">
            {selected ? (
              <>
                <p className="font-semibold">{cellInfo[selected.kind].name}</p>
                <p className="text-muted-foreground">{cellInfo[selected.kind].text}</p>
              </>
            ) : (
              <p className="text-muted-foreground">Tap any cell to see what it is and why it matters.</p>
            )}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">What does {film.label} show?</p>
            <div className="grid sm:grid-cols-2 gap-1.5">
              {diagnoses.map((d) => {
                const chosen = answered === d;
                const right = d === film.answer;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={Boolean(answered)}
                    onClick={() => setGuess({ ...guess, [filmId]: d })}
                    className={cn(
                      'rounded-md border px-3 py-2 text-left text-sm',
                      answered && right && 'border-green-600 bg-green-50 dark:bg-green-900/30',
                      answered && chosen && !right && 'border-red-600 bg-red-50 dark:bg-red-900/30',
                      !answered && 'hover:bg-accent'
                    )}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p className="text-sm flex gap-2" aria-live="polite">
                {answered === film.answer ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                )}
                <span>
                  <strong>{film.answer}.</strong> {film.explain}
                </span>
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            Tap every red cell fragment, then check. Spherocytes and young red cells are not schistocytes.
          </p>
          <Pills
            label="Patient"
            options={[
              { id: 'adult', label: 'Adult' },
              { id: 'termNeonate', label: 'Term newborn' },
              { id: 'preterm', label: 'Preterm infant' },
            ]}
            value={population}
            onChange={setPopulation}
          />
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md border p-2">
              <p className="text-xs text-muted-foreground">You marked</p>
              <p className="text-xl font-bold tabular-nums">{tapped.length}</p>
            </div>
            <div className="rounded-md border p-2">
              <p className="text-xs text-muted-foreground">Red cells</p>
              <p className="text-xl font-bold tabular-nums">{reds}</p>
            </div>
            <div className="rounded-md border p-2">
              <p className="text-xs text-muted-foreground">Your count</p>
              <p className="text-xl font-bold tabular-nums">{myPct.toFixed(1)}%</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setChecked(true)}
              disabled={checked}
              className="rounded-md bg-primary px-3 py-2 text-primary-foreground disabled:opacity-50"
            >
              Check my count
            </button>
            <button
              type="button"
              onClick={() => {
                setTaps(new Set());
                setChecked(false);
              }}
              className="rounded-md border px-3 py-2"
            >
              Start again
            </button>
          </div>
          {checked && (
            <div className="rounded-md bg-muted/40 p-3 space-y-1" aria-live="polite">
              <p>
                <strong>
                  {hits} of {trueSchisto}
                </strong>{' '}
                schistocytes found{falseTaps > 0 ? `, ${falseTaps} other cell${falseTaps > 1 ? 's' : ''} marked by mistake` : ''}.
                Green: right. Red: not a schistocyte. Dashed amber: missed.
              </p>
              <p>
                True count: <strong>{truePct.toFixed(1)}%</strong>. {reading.text}
              </p>
              <p className="text-xs text-muted-foreground">
                A real count covers many fields; this single field is practice. Schistocytes support TMA but never diagnose its
                cause.
              </p>
            </div>
          )}
          {!checked && tapped.length > 0 && <p className="text-muted-foreground">{reading.text}</p>}
        </div>
      )}
    </VisualFrame>
  );
}
