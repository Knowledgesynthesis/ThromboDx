import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MechanismExplorer } from '@/components/visuals/MechanismExplorer';
import { SmearLab } from '@/components/visuals/SmearLab';
import { LabFingerprints } from '@/components/visuals/LabFingerprints';
import { PlateletTimeline } from '@/components/visuals/PlateletTimeline';
import { DicTimeline } from '@/components/visuals/DicTimeline';
import { DiagnosticMap } from '@/components/visuals/DiagnosticMap';

const visualSections = [
  { id: 'map', title: 'Diagnostic map', blurb: 'Route any low count to its cause', node: <DiagnosticMap /> },
  { id: 'mechanisms', title: 'Mechanism explorer', blurb: 'Watch TTP, HUS, DIC, ITP and HIT happen', node: <MechanismExplorer /> },
  { id: 'smear', title: 'Smear lab', blurb: 'Read six films and count schistocytes', node: <SmearLab /> },
  { id: 'fingerprints', title: 'Lab fingerprints', blurb: 'Compare patterns and name the unknown', node: <LabFingerprints /> },
  { id: 'hit-timeline', title: 'Platelet timeline', blurb: 'Drag the fall and watch the 4Ts', node: <PlateletTimeline /> },
  { id: 'dic-timeline', title: 'DIC over time', blurb: 'See SIC turn positive before overt DIC', node: <DicTimeline /> },
];

export function VisualLab() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [hash]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Visual lab</h1>
        <p className="text-muted-foreground">
          Six hands-on visuals. Each one is also placed inside the lesson it belongs to.
        </p>
        <nav aria-label="Visuals on this page" className="flex flex-wrap gap-2 pt-1">
          {visualSections.map((v) => (
            <a key={v.id} href={`#${v.id}`} className="rounded-full border px-3 py-1 text-sm hover:bg-accent">
              {v.title}
            </a>
          ))}
        </nav>
      </div>
      {visualSections.map((v) => (
        <section key={v.id} id={v.id} className="scroll-mt-20">
          {v.node}
        </section>
      ))}
    </div>
  );
}
