import { MechanismExplorer, type MechanismId } from './MechanismExplorer';
import { SmearLab, type FilmId } from './SmearLab';
import { LabFingerprints } from './LabFingerprints';
import { PlateletTimeline } from './PlateletTimeline';
import { DicTimeline } from './DicTimeline';
import { DiagnosticMap } from './DiagnosticMap';

export type VisualSpec =
  | { kind: 'mechanism'; focus: MechanismId }
  | { kind: 'smear'; film?: FilmId }
  | { kind: 'fingerprints' }
  | { kind: 'plateletTimeline' }
  | { kind: 'dicTimeline' }
  | { kind: 'diagnosticMap' };

export function VisualBlock({ spec }: { spec: VisualSpec }) {
  switch (spec.kind) {
    case 'mechanism':
      return <MechanismExplorer initial={spec.focus} locked />;
    case 'smear':
      return <SmearLab initial={spec.film} />;
    case 'fingerprints':
      return <LabFingerprints />;
    case 'plateletTimeline':
      return <PlateletTimeline />;
    case 'dicTimeline':
      return <DicTimeline />;
    case 'diagnosticMap':
      return <DiagnosticMap />;
  }
}
