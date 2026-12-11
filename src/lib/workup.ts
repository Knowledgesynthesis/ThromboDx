import { num } from '@/lib/utils';

export type Tri = 'unknown' | 'no' | 'yes';

export interface WorkupState {
  age: 'adult' | 'child';
  platelets: string;
  schistocytes: Tri;
  ldhHigh: Tri;
  haptoLow: Tri;
  dat: 'unknown' | 'negative' | 'positive';
  inrProlonged: Tri;
  fibrinogenLow: Tri;
  dDimer: 'unknown' | 'normal' | 'raised' | 'very-high';
  kidney: 'unknown' | 'normal' | 'mild' | 'severe';
  otherCytopenias: boolean;
  mcvHigh: boolean;
  promyelocytes: boolean;
  heparin: boolean;
  bloodyDiarrhea: boolean;
  sepsis: boolean;
  pregnancy: boolean;
  cancerTransplant: boolean;
  drug: boolean;
  neuro: boolean;
  pneumococcus: boolean;
}

export const blank: WorkupState = {
  age: 'adult',
  platelets: '',
  schistocytes: 'unknown',
  ldhHigh: 'unknown',
  haptoLow: 'unknown',
  dat: 'unknown',
  inrProlonged: 'unknown',
  fibrinogenLow: 'unknown',
  dDimer: 'unknown',
  kidney: 'unknown',
  otherCytopenias: false,
  mcvHigh: false,
  promyelocytes: false,
  heparin: false,
  bloodyDiarrhea: false,
  sepsis: false,
  pregnancy: false,
  cancerTransplant: false,
  drug: false,
  neuro: false,
  pneumococcus: false,
};

export const presets: { id: string; label: string; state: Partial<WorkupState> }[] = [
  {
    id: 'ittp',
    label: 'Adult, confusion, platelets 11',
    state: { age: 'adult', platelets: '11', schistocytes: 'yes', ldhHigh: 'yes', haptoLow: 'yes', dat: 'negative', inrProlonged: 'no', fibrinogenLow: 'no', dDimer: 'raised', kidney: 'mild', neuro: true },
  },
  {
    id: 'stec',
    label: 'Child, bloody diarrhea last week',
    state: { age: 'child', platelets: '48', schistocytes: 'yes', ldhHigh: 'yes', haptoLow: 'yes', dat: 'negative', inrProlonged: 'no', fibrinogenLow: 'no', dDimer: 'raised', kidney: 'severe', bloodyDiarrhea: true },
  },
  {
    id: 'dic',
    label: 'Septic shock, falling platelets',
    state: { age: 'adult', platelets: '62', schistocytes: 'no', ldhHigh: 'yes', haptoLow: 'no', dat: 'negative', inrProlonged: 'yes', fibrinogenLow: 'no', dDimer: 'very-high', kidney: 'mild', sepsis: true },
  },
  {
    id: 'itp',
    label: 'Well child, petechiae',
    state: { age: 'child', platelets: '9', schistocytes: 'no', ldhHigh: 'no', haptoLow: 'no', dat: 'negative', inrProlonged: 'no', fibrinogenLow: 'no', dDimer: 'normal', kidney: 'normal' },
  },
  {
    id: 'hit',
    label: 'Day 7 after surgery on heparin',
    state: { age: 'adult', platelets: '95', schistocytes: 'no', ldhHigh: 'no', haptoLow: 'no', dat: 'negative', inrProlonged: 'no', fibrinogenLow: 'no', dDimer: 'raised', kidney: 'normal', heparin: true },
  },
  {
    id: 'ahus',
    label: 'Postpartum, kidneys failing',
    state: { age: 'adult', platelets: '64', schistocytes: 'yes', ldhHigh: 'yes', haptoLow: 'yes', dat: 'negative', inrProlonged: 'no', fibrinogenLow: 'no', dDimer: 'raised', kidney: 'severe', pregnancy: true },
  },
];

export interface Finding {
  level: 'urgent' | 'likely' | 'consider';
  title: string;
  why: string[];
  next: string[];
  link?: { to: string; label: string };
}

export function analyse(s: WorkupState): { pattern: string; findings: Finding[] } {
  const plt = num(s.platelets);
  const low = plt !== null && plt < 150;
  const hemolysis = s.ldhHigh === 'yes' || s.haptoLow === 'yes';
  const maha = s.schistocytes === 'yes' && hemolysis && s.dat !== 'positive';
  const immuneHemolysis = hemolysis && s.dat === 'positive';
  const coag = s.inrProlonged === 'yes' || s.fibrinogenLow === 'yes' || s.dDimer === 'very-high';
  const findings: Finding[] = [];

  if (s.promyelocytes) {
    findings.push({
      level: 'urgent',
      title: 'Possible acute promyelocytic leukemia',
      why: ['Abnormal promyelocytes or blasts on the smear'],
      next: ['Start ATRA on suspicion, before genetic confirmation', 'Platelet and fibrinogen support', 'Hematology now'],
      link: { to: '/learn/dic', label: 'DIC lesson' },
    });
  }

  if (s.heparin && low) {
    findings.push({
      level: 'urgent',
      title: 'Heparin exposure with a falling count: score the 4Ts',
      why: ['Heparin within the last 100 days'],
      next: ['Low 4Ts: no HIT testing', 'Intermediate or high: stop all heparin, start a non-heparin anticoagulant, send an immunoassay'],
      link: { to: '/calculators?tab=hit', label: '4Ts calculator' },
    });
  }

  if (maha && low) {
    const ttpWhy: string[] = [];
    if (plt !== null && plt < 30) ttpWhy.push('Platelets <30 ×10⁹/L');
    if (s.kidney === 'normal' || s.kidney === 'mild') ttpWhy.push('Kidney injury absent or mild');
    if (s.neuro) ttpWhy.push('Neurologic symptoms');
    findings.push({
      level: ttpWhy.length >= 2 ? 'urgent' : 'consider',
      title: 'TTP must be excluded',
      why: ['DAT-negative hemolysis with schistocytes and low platelets', ...ttpWhy],
      next: [
        'Send ADAMTS13 activity and inhibitor before any plasma',
        s.age === 'adult' && !s.pregnancy ? 'Calculate PLASMIC and French scores' : 'PLASMIC is not validated here; judge clinically',
        'High suspicion: plasma exchange and corticosteroids without waiting for the result',
      ],
      link: { to: '/calculators?tab=plasmic', label: 'PLASMIC and French scores' },
    });

    if (s.bloodyDiarrhea || (s.age === 'child' && !s.pneumococcus)) {
      findings.push({
        level: s.bloodyDiarrhea ? 'likely' : 'consider',
        title: 'STEC-HUS',
        why: [s.bloodyDiarrhea ? 'Bloody diarrhea in the preceding 2 weeks' : 'Child with a TMA', ...(s.kidney === 'severe' ? ['Severe kidney injury'] : [])],
        next: ['Stool culture and Shiga toxin PCR', 'Isotonic fluids unless overloaded', 'No antibiotics, antimotility drugs or NSAIDs', 'Platelets only for bleeding or procedures'],
        link: { to: '/learn/hus', label: 'HUS lesson' },
      });
    }

    if (s.kidney === 'severe' && !s.bloodyDiarrhea) {
      findings.push({
        level: s.pregnancy ? 'likely' : 'consider',
        title: 'Complement-mediated (atypical) HUS',
        why: ['Severe kidney injury without diarrhea', ...(s.pregnancy ? ['Pregnancy or postpartum'] : [])],
        next: ['ADAMTS13 >10% and stool negative support it', 'C3, C4, factor H, factor I, anti-factor H antibodies, genetics (do not wait for them)', 'Eculizumab or ravulizumab with meningococcal protection'],
        link: { to: '/learn/hus', label: 'HUS lesson' },
      });
    }

    if (s.pregnancy) {
      findings.push({
        level: 'consider',
        title: 'Preeclampsia / HELLP',
        why: ['Pregnancy after 20 weeks or postpartum'],
        next: ['Blood pressure, liver enzymes, urine protein', 'Should improve within days of delivery; if not, rethink TTP and complement-mediated HUS'],
        link: { to: '/learn/special', label: 'Pregnancy lesson' },
      });
    }

    if (s.drug || s.cancerTransplant) {
      findings.push({
        level: 'consider',
        title: 'Secondary TMA',
        why: [s.drug ? 'Drug associated with TMA' : '', s.cancerTransplant ? 'Cancer, chemotherapy or transplant' : ''].filter(Boolean),
        next: ['Stop the culprit drug', 'Treat the underlying condition', 'Still exclude TTP with ADAMTS13'],
        link: { to: '/learn/tma', label: 'TMA lesson' },
      });
    }
  }

  if (s.mcvHigh && hemolysis && low) {
    findings.push({
      level: 'consider',
      title: 'Severe B12 deficiency (pseudo-TMA)',
      why: ['High MCV with hemolysis and low platelets'],
      next: ['B12, homocysteine, methylmalonic acid, reticulocytes (low in B12 deficiency) before plasma exchange'],
      link: { to: '/learn/tma', label: 'TMA lesson' },
    });
  }

  if (s.pneumococcus && hemolysis && low) {
    findings.push({
      level: 'likely',
      title: 'Pneumococcal HUS',
      why: ['Invasive pneumococcal infection', ...(s.dat === 'positive' ? ['Positive DAT'] : [])],
      next: ['Treat the infection', 'Many centres avoid plasma and use washed red cells'],
      link: { to: '/learn/hus', label: 'HUS lesson' },
    });
  }

  if (immuneHemolysis && low && !s.pneumococcus) {
    findings.push({
      level: 'likely',
      title: 'Evans syndrome or another immune cytopenia',
      why: ['DAT-positive hemolysis with low platelets'],
      next: ['Look for lupus, lymphoproliferative disease, immunodeficiency (in children)', 'Hematology referral'],
    });
  }

  if (coag && low) {
    const cause = s.sepsis || s.cancerTransplant || s.pregnancy || s.promyelocytes;
    findings.push({
      level: cause ? 'likely' : 'consider',
      title: 'DIC',
      why: [
        ...(s.inrProlonged === 'yes' ? ['Prolonged PT/INR'] : []),
        ...(s.fibrinogenLow === 'yes' ? ['Low fibrinogen'] : []),
        ...(s.dDimer === 'very-high' ? ['Very high D-dimer'] : []),
        cause ? 'A recognised cause is present' : 'No clear cause yet: consider liver disease, dilution, anticoagulants',
      ],
      next: ['Score with ISTH 2025 (and SIC in sepsis)', 'Treat the cause; transfuse for bleeding or procedures only'],
      link: { to: '/calculators?tab=dic', label: 'DIC and SIC calculators' },
    });
  }

  if (low && !hemolysis && !coag && s.schistocytes !== 'yes') {
    findings.push({
      level: 'likely',
      title: s.otherCytopenias ? 'Bone marrow problem or systemic illness' : 'Isolated thrombocytopenia',
      why: s.otherCytopenias ? ['Other cell lines are low too'] : ['No hemolysis and normal clotting tests'],
      next: s.otherCytopenias
        ? ['Smear for blasts and dysplasia, B12 and folate, viral studies, consider bone marrow']
        : [
            'Smear first: exclude platelet clumping (repeat in citrate)',
            'Then ITP, drugs, alcohol or liver disease, inherited thrombocytopenia (large or small platelets, family history)',
            s.age === 'child' ? 'Child with no or skin-only bleeding: observation (ASH 2019)' : 'Adult: HIV and hepatitis C tests',
          ],
      link: { to: '/learn/itp', label: 'ITP lesson' },
    });
  }

  let pattern = 'Enter a platelet count and the findings you have.';
  if (plt !== null && !low) pattern = 'Platelet count is not low. These patterns apply to counts below 150 ×10⁹/L (a large relative fall still matters in HIT).';
  else if (low && maha && coag) pattern = 'Microangiopathic hemolysis with abnormal clotting tests: DIC is likely, but TTP can coexist and must still be excluded.';
  else if (low && maha) pattern = 'Thrombotic microangiopathy pattern: DAT-negative hemolysis, schistocytes, low platelets, clotting tests near normal.';
  else if (low && coag) pattern = 'Consumptive coagulopathy pattern.';
  else if (low && immuneHemolysis) pattern = 'Immune hemolysis with low platelets.';
  else if (low && hemolysis && s.schistocytes !== 'yes') pattern = 'Hemolysis without confirmed schistocytes: review the smear yourself and check the DAT.';
  else if (low) pattern = 'Low platelets without hemolysis or coagulopathy.';

  const order = { urgent: 0, likely: 1, consider: 2 };
  findings.sort((a, b) => order[a.level] - order[b.level]);
  return { pattern, findings };
}
