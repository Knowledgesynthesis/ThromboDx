import type { RefId } from './references';

export interface MapOption {
  label: string;
  to: string;
}

export interface MapNode {
  id: string;
  /** Short name shown on the overview map. */
  short: string;
  question?: string;
  why?: string;
  options?: MapOption[];
  result?: {
    title: string;
    action: string;
    tone: 'urgent' | 'act' | 'calm';
    lesson?: string;
    tool?: { label: string; to: string };
  };
  refs?: RefId[];
}

export const MAP_ROOT = 'real';

export const mapNodes: Record<string, MapNode> = {
  real: {
    id: 'real',
    short: 'Is it real?',
    question: 'Does the smear show platelet clumps, or is the count normal in a citrate tube?',
    why: 'EDTA-dependent clumping makes the analyzer count low in a well patient. Look before you treat.',
    options: [
      { label: 'Yes, clumps or normal citrate count', to: 'pseudo' },
      { label: 'No, the low count is real', to: 'hemolysis' },
    ],
  },
  pseudo: {
    id: 'pseudo',
    short: 'Pseudothrombocytopenia',
    result: {
      title: 'Pseudothrombocytopenia',
      action: 'No treatment. Report counts from a citrate or heparin tube or the smear, and note it in the record.',
      tone: 'calm',
      lesson: '/learn/approach',
    },
  },
  hemolysis: {
    id: 'hemolysis',
    short: 'Hemolysis + schistocytes?',
    question: 'Is there DAT-negative hemolysis with schistocytes (high LDH, low haptoglobin)?',
    why: 'Low platelets plus microangiopathic hemolysis is a thrombotic microangiopathy (TMA) until proven otherwise. That is a same-day problem.',
    options: [
      { label: 'Yes: TMA picture', to: 'coag' },
      { label: 'No hemolysis or schistocytes', to: 'heparin' },
    ],
    refs: ['icsh2021'],
  },
  coag: {
    id: 'coag',
    short: 'Clotting tests abnormal?',
    question: 'Is the PT prolonged with low or falling fibrinogen and a very high D-dimer?',
    why: 'Tissue factor-driven consumption (DIC) prolongs clotting tests. In TTP and HUS they stay near normal.',
    options: [
      { label: 'Yes, clearly abnormal', to: 'dic' },
      { label: 'No, near normal', to: 'adamts13' },
    ],
  },
  dic: {
    id: 'dic',
    short: 'DIC',
    result: {
      title: 'Disseminated intravascular coagulation',
      action: 'Score it (ISTH overt DIC; SIC in sepsis). Treat the cause. Transfuse for bleeding or procedures, not for numbers.',
      tone: 'urgent',
      lesson: '/learn/dic',
      tool: { label: 'DIC scores', to: '/calculators?tab=dic' },
    },
    refs: ['isthDic2025', 'sic2019'],
  },
  adamts13: {
    id: 'adamts13',
    short: 'ADAMTS13 activity',
    question: 'ADAMTS13 activity (or, while it is pending in an adult, the PLASMIC score)?',
    why: 'Send ADAMTS13 before plasma. Do not wait for the result if pretest probability is high.',
    options: [
      { label: '<10%, or PLASMIC 6–7 while waiting', to: 'ttp' },
      { label: '10–20%: equivocal', to: 'equivocal' },
      { label: '>20%', to: 'diarrhea' },
    ],
    refs: ['isthTtpDx2020', 'plasmic2017'],
  },
  ttp: {
    id: 'ttp',
    short: 'TTP',
    result: {
      title: 'Thrombotic thrombocytopenic purpura',
      action: 'Plasma exchange and corticosteroids now; add caplacizumab and rituximab for immune TTP (ISTH 2020). Avoid platelet transfusion unless bleeding is life-threatening.',
      tone: 'urgent',
      lesson: '/learn/ttp',
      tool: { label: 'PLASMIC and French scores', to: '/calculators?tab=plasmic' },
    },
    refs: ['isthTtpTx2020'],
  },
  equivocal: {
    id: 'equivocal',
    short: 'Equivocal ADAMTS13',
    result: {
      title: 'Equivocal: clinical judgment',
      action: 'ISTH 2020 treats 10–20% as uncertain. Weigh the pretest probability, discuss with hematology, and repeat the test.',
      tone: 'act',
      lesson: '/learn/ttp',
    },
    refs: ['isthTtpDx2020'],
  },
  diarrhea: {
    id: 'diarrhea',
    short: 'Bloody diarrhea / STEC?',
    question: 'Bloody diarrhea in the past 1–2 weeks, or stool Shiga toxin / STEC positive?',
    options: [
      { label: 'Yes', to: 'stec' },
      { label: 'No', to: 'secondary' },
    ],
  },
  stec: {
    id: 'stec',
    short: 'STEC-HUS',
    result: {
      title: 'STEC-HUS',
      action: 'Supportive care: early isotonic fluids unless overloaded, dialysis if needed. Avoid antibiotics, antimotility drugs and NSAIDs. Notify public health.',
      tone: 'urgent',
      lesson: '/learn/hus',
    },
    refs: ['ardissino2016', 'freedman2016'],
  },
  secondary: {
    id: 'secondary',
    short: 'Secondary cause?',
    question: 'Pregnancy or postpartum, drug, transplant, cancer, severe hypertension, infection, or B12 deficiency?',
    why: 'Many TMAs have a cause you can treat or remove. B12 deficiency mimics TMA with a high MCV and low reticulocytes.',
    options: [
      { label: 'Yes, one of these', to: 'secondaryTma' },
      { label: 'None found', to: 'complement' },
    ],
  },
  secondaryTma: {
    id: 'secondaryTma',
    short: 'Secondary TMA',
    result: {
      title: 'Secondary TMA',
      action: 'Treat or remove the cause (deliver for HELLP, stop the drug, treat hypertension, replace B12). If it does not settle, think complement.',
      tone: 'act',
      lesson: '/learn/tma',
    },
  },
  complement: {
    id: 'complement',
    short: 'Complement HUS',
    result: {
      title: 'Complement-mediated HUS',
      action: 'Start eculizumab or ravulizumab with meningococcal vaccination and prophylaxis. Send complement studies and anti-factor H antibodies, but do not wait for them.',
      tone: 'urgent',
      lesson: '/learn/hus',
    },
    refs: ['kdigoAhus2017'],
  },
  heparin: {
    id: 'heparin',
    short: 'Recent heparin?',
    question: 'Heparin of any kind in the past 100 days, with a fall that fits?',
    options: [
      { label: 'Yes', to: 'hit' },
      { label: 'No', to: 'marrow' },
    ],
  },
  hit: {
    id: 'hit',
    short: 'Score the 4Ts',
    result: {
      title: 'Possible HIT: score the 4Ts',
      action: 'Low (≤3): HIT very unlikely, no testing. Intermediate or high: stop all heparin, start a non-heparin anticoagulant, send a PF4 immunoassay (ASH 2018).',
      tone: 'act',
      lesson: '/learn/hit',
      tool: { label: '4Ts calculator', to: '/calculators?tab=hit' },
    },
    refs: ['ashHit2018', 'cuker2012'],
  },
  marrow: {
    id: 'marrow',
    short: 'Other cytopenias or blasts?',
    question: 'Are other counts low, or are there blasts or abnormal cells on the smear?',
    options: [
      { label: 'Yes', to: 'marrowFail' },
      { label: 'No, only platelets', to: 'sick' },
    ],
  },
  marrowFail: {
    id: 'marrowFail',
    short: 'Marrow problem',
    result: {
      title: 'Production problem',
      action: 'Leukemia, marrow infiltration, aplasia or B12/folate deficiency. Same-day hematology review; marrow examination is often needed.',
      tone: 'urgent',
      lesson: '/learn/approach',
    },
  },
  sick: {
    id: 'sick',
    short: 'Unwell?',
    question: 'Is the patient unwell: sepsis, liver disease, intensive care, or a new drug?',
    options: [
      { label: 'Yes', to: 'consumption' },
      { label: 'No, well apart from bleeding signs', to: 'itp' },
    ],
  },
  consumption: {
    id: 'consumption',
    short: 'Sepsis, liver, drugs',
    result: {
      title: 'Consumption, sequestration or a drug',
      action: 'Review every drug, look for sepsis and liver disease with a big spleen, and re-check the clotting tests for evolving DIC.',
      tone: 'act',
      lesson: '/learn/approach',
    },
  },
  itp: {
    id: 'itp',
    short: 'ITP',
    result: {
      title: 'Likely ITP (a diagnosis of exclusion)',
      action: 'Adults: test HIV and hepatitis C. Children with no or skin-only bleeding: observe. Treat for bleeding, not for the number.',
      tone: 'calm',
      lesson: '/learn/itp',
    },
    refs: ['icrItp2019', 'ashItp2019'],
  },
};
