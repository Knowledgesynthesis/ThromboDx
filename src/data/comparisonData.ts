import type { RefId } from '@/data/references';

export const conditions = [
  { id: 'ttp', label: 'Immune TTP' },
  { id: 'stec', label: 'STEC-HUS' },
  { id: 'chus', label: 'Complement HUS' },
  { id: 'dic', label: 'DIC' },
  { id: 'itp', label: 'ITP' },
  { id: 'hit', label: 'HIT' },
] as const;

export type ConditionId = (typeof conditions)[number]['id'];

export interface CompareRow {
  feature: string;
  cells: Record<ConditionId, string>;
}

export const compareRows: CompareRow[] = [
  {
    feature: 'Mechanism',
    cells: {
      ttp: 'Autoantibody against ADAMTS13 → ultra-large VWF → platelet microthrombi',
      stec: 'Shiga toxin injures glomerular endothelium',
      chus: 'Uncontrolled alternative complement pathway (genetic variant or anti-factor H)',
      dic: 'Systemic coagulation activation secondary to another illness',
      itp: 'Antibody- and T-cell-mediated platelet destruction and reduced production',
      hit: 'IgG against PF4–heparin activates platelets',
    },
  },
  {
    feature: 'Typical patient',
    cells: {
      ttp: 'Adult, often a woman aged 20–50; pregnancy can trigger',
      stec: 'Child under 5, after bloody diarrhea',
      chus: 'Any age; often after infection or postpartum',
      dic: 'Sepsis, trauma, obstetric emergency, APL, cancer',
      itp: 'Child after a viral illness, or any adult',
      hit: '5–10 days after starting heparin',
    },
  },
  {
    feature: 'Platelets ×10⁹/L',
    cells: {
      ttp: 'Usually <30',
      stec: 'Moderate, often 30–100',
      chus: 'Moderate; may be near normal',
      dic: 'Falling; variable',
      itp: 'Often <20, isolated',
      hit: 'Median about 60; rarely <20',
    },
  },
  {
    feature: 'Schistocytes and hemolysis',
    cells: {
      ttp: 'Yes, DAT negative',
      stec: 'Yes, DAT negative',
      chus: 'Yes, DAT negative',
      dic: 'Sometimes, fewer',
      itp: 'No',
      hit: 'No',
    },
  },
  {
    feature: 'PT/INR and fibrinogen',
    cells: {
      ttp: 'Normal or near normal',
      stec: 'Normal',
      chus: 'Normal',
      dic: 'PT prolonged; fibrinogen low or normal (sepsis); D-dimer high',
      itp: 'Normal',
      hit: 'Normal; D-dimer often high',
    },
  },
  {
    feature: 'Kidneys',
    cells: {
      ttp: 'Mild or no injury',
      stec: 'Severe injury, often dialysis',
      chus: 'Severe injury',
      dic: 'Part of organ failure',
      itp: 'Normal',
      hit: 'Normal',
    },
  },
  {
    feature: 'Main danger',
    cells: {
      ttp: 'Stroke, myocardial infarction, death',
      stec: 'Kidney failure; neurologic involvement',
      chus: 'Kidney failure, relapse',
      dic: 'Organ failure or bleeding',
      itp: 'Bleeding (serious bleeding is rare in children)',
      hit: 'Venous and arterial thrombosis',
    },
  },
  {
    feature: 'Key test',
    cells: {
      ttp: 'ADAMTS13 activity <10% (draw before plasma)',
      stec: 'Stool culture and Shiga toxin PCR',
      chus: 'ADAMTS13 >10%, STEC negative; complement genetics, anti-factor H',
      dic: 'ISTH 2025 score; SIC in sepsis',
      itp: 'Diagnosis of exclusion; smear; HIV and hepatitis C in adults',
      hit: '4Ts, then PF4 immunoassay, then functional assay',
    },
  },
  {
    feature: 'First treatment',
    cells: {
      ttp: 'Plasma exchange, steroids, caplacizumab, rituximab',
      stec: 'Isotonic fluids, supportive care, dialysis if needed',
      chus: 'Eculizumab or ravulizumab with meningococcal protection',
      dic: 'Treat the cause',
      itp: 'Observe (children, minor bleeding); steroids ± rituximab or TPO receptor agonist (adults)',
      hit: 'Stop all heparin; non-heparin anticoagulant',
    },
  },
  {
    feature: 'Platelet transfusion',
    cells: {
      ttp: 'Avoid unless life-threatening bleeding',
      stec: 'Only for bleeding or a procedure',
      chus: 'Only for bleeding or a procedure',
      dic: 'Bleeding: keep >50. Otherwise only if very low with high risk',
      itp: 'Life-threatening bleeding only, with IVIG and steroids',
      hit: 'Avoid routinely; bleeding or high-risk procedure only',
    },
  },
  {
    feature: 'Avoid',
    cells: {
      ttp: 'Waiting for ADAMTS13 when suspicion is high',
      stec: 'Antibiotics, antimotility drugs, NSAIDs, fluid restriction when dry',
      chus: 'Waiting for genetics before starting treatment',
      dic: 'Correcting numbers in a patient who is not bleeding',
      itp: 'Steroids beyond 6 weeks (adults) or 7 days (children)',
      hit: 'Low-molecular-weight heparin, heparin flushes, early warfarin',
    },
  },
];

export const compareRefs: RefId[] = [
  'isthTtpDx2020',
  'isthTtpTx2020',
  'kdigoAhus2017',
  'ardissino2016',
  'isthDic2025',
  'ashItp2019',
  'ashItp2026',
  'ashHit2018',
];
