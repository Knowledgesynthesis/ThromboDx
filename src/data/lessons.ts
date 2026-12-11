import type { RefId } from './references';
import type { VisualSpec } from '@/components/visuals/VisualBlock';

export interface QuizOption {
  text: string;
  correct?: boolean;
  why: string;
}

export interface QuizQuestion {
  id: string;
  stem: string;
  options: QuizOption[];
  refs?: RefId[];
}

export interface LessonSection {
  heading: string;
  body?: string[];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  /** Interactive visual shown at the end of this section. */
  visual?: VisualSpec;
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  goal: string;
  sections: LessonSection[];
  pitfalls: string[];
  tools?: { label: string; to: string }[];
  refs: RefId[];
  quiz: QuizQuestion[];
}

export const lessons: Lesson[] = [
  /* ================================================================ */
  {
    id: 'approach',
    title: '1. Approach to low platelets',
    minutes: 8,
    goal: 'Sort any low platelet count into the right bucket within minutes, using five questions and a smear.',
    sections: [
      {
        heading: 'Five questions, in order',
        visual: { kind: 'diagnosticMap' },
        bullets: [
          '**Is it real?** Look at the smear. Platelet clumps in EDTA (pseudothrombocytopenia) give a falsely low count; repeat in a citrate tube.',
          '**Isolated, or with other cytopenias?** Isolated thrombocytopenia with a normal smear points to ITP, drugs or an inherited cause. Two or three low lines point to marrow disease, sepsis, hypersplenism or B12/folate deficiency.',
          '**Is there hemolysis, and is it mechanical?** Schistocytes, high LDH, low haptoglobin, high reticulocytes, indirect bilirubin. Check a DAT: positive points to immune hemolysis (Evans syndrome), negative fits microangiopathy.',
          '**Are the clotting tests abnormal?** Prolonged PT, low or falling fibrinogen and a very high D-dimer point to DIC. TTP and HUS usually have near-normal PT and fibrinogen.',
          '**What is the setting?** Heparin in the last 100 days, sepsis, pregnancy, bloody diarrhea, transplant, chemotherapy, a new drug, liver disease.',
        ],
      },
      {
        heading: 'Pattern recognition',
        visual: { kind: 'smear' },
        table: {
          headers: ['Pattern', 'Smear', 'Clotting tests', 'Think of'],
          rows: [
            ['Isolated low platelets', 'Normal, some large platelets', 'Normal', 'ITP, drug-induced, inherited, pseudothrombocytopenia'],
            ['Low platelets + DAT-negative hemolysis', 'Schistocytes', 'Normal or near normal', 'TTP, HUS, other TMA'],
            ['Low platelets + abnormal clotting', 'Few or no schistocytes', 'PT up, fibrinogen low or falling, D-dimer very high', 'DIC, liver disease'],
            ['Fall of >50% 5–10 days into heparin', 'Normal', 'Normal (unless DIC too)', 'HIT: thrombosis, not bleeding'],
            ['Low platelets + DAT-positive hemolysis', 'Spherocytes', 'Normal', 'Evans syndrome, lupus'],
          ],
        },
      },
      {
        heading: 'Why this matters',
        body: [
          'The dangerous diagnoses (TTP, HIT, DIC with an acute cause such as acute promyelocytic leukemia) are treatable but kill quickly when missed. In each of them, a platelet transfusion given by reflex can be useless or harmful. The order above stops you from treating the number before you know the cause.',
        ],
      },
    ],
    pitfalls: [
      'Calling severe thrombocytopenia "ITP" before looking at the smear. Schistocytes change everything.',
      'Missing pseudothrombocytopenia: a well patient with a count of 30 and no bleeding needs a smear, not steroids.',
      'Forgetting inherited thrombocytopenia (giant platelets, lifelong low counts, family history), which does not respond to ITP treatment.',
    ],
    tools: [{ label: 'Open the workup navigator', to: '/workup' }],
    refs: ['icrItp2019', 'isthTtpDx2020'],
    quiz: [
      {
        id: 'ap1',
        stem: 'A healthy 30-year-old has a routine count of 42 ×10⁹/L, no bleeding and a normal exam. What is the first step?',
        options: [
          { text: 'Start prednisone for presumed ITP', why: 'Treating before confirming the count is real exposes a well person to steroids for a possible lab artifact.' },
          { text: 'Review the smear and repeat the count in a citrate tube', correct: true, why: 'EDTA-dependent platelet clumping is a common cause of a falsely low count. The smear shows clumps; a citrate sample gives the true count.' },
          { text: 'Bone marrow biopsy', why: 'Not a first step for isolated thrombocytopenia in a well adult; the smear comes first.' },
          { text: 'Transfuse platelets', why: 'No bleeding and the count is not confirmed. Transfusion has no role here.' },
        ],
      },
      {
        id: 'ap2',
        stem: 'Platelets 18 ×10⁹/L, hemoglobin 8.1 g/dL, LDH 1,450 U/L, haptoglobin undetectable, DAT negative, PT and fibrinogen normal. Which smear finding do you expect?',
        options: [
          { text: 'Spherocytes', why: 'Spherocytes fit immune hemolysis, which a negative DAT argues against.' },
          { text: 'Schistocytes', correct: true, why: 'DAT-negative hemolysis with low platelets and normal clotting tests is the signature of a thrombotic microangiopathy (TMA). Fragmented red cells confirm the mechanical hemolysis.' },
          { text: 'Blasts', why: 'Blasts would come with other features of leukemia; this pattern is microangiopathic.' },
          { text: 'Platelet clumps', why: 'Clumps explain a falsely low count, not hemolysis.' },
        ],
      },
      {
        id: 'ap3',
        stem: 'Which finding best separates DIC from TTP at the bedside?',
        options: [
          { text: 'Schistocytes on the smear', why: 'Both can show schistocytes, although usually fewer in DIC.' },
          { text: 'Elevated LDH', why: 'LDH is raised in both (hemolysis and tissue injury).' },
          { text: 'Prolonged PT with a low or falling fibrinogen', correct: true, why: 'DIC consumes clotting factors, so the PT lengthens and fibrinogen falls. In TTP the clotting tests are usually near normal, which is why the PLASMIC score uses INR <1.5.' },
          { text: 'Thrombocytopenia', why: 'Present in both.' },
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'tma',
    title: '2. Thrombotic microangiopathy: the map',
    minutes: 8,
    goal: 'Know every cause of TMA and the one test that separates TTP from the rest.',
    sections: [
      {
        heading: 'Definition',
        body: [
          'Thrombotic microangiopathy (TMA) is microangiopathic hemolytic anemia (DAT-negative, schistocytes) plus thrombocytopenia plus organ injury from platelet-rich microthrombi. It is a pattern, not a diagnosis. Your job is to find the cause, because treatment is completely different for each.',
        ],
      },
      {
        heading: 'Causes',
        visual: { kind: 'fingerprints' },
        table: {
          headers: ['Cause', 'Clue', 'Key test', 'Treatment'],
          rows: [
            ['TTP (immune or congenital)', 'Platelets often <30, creatinine often <2 mg/dL, neurologic signs', 'ADAMTS13 activity <10%', 'Immune: plasma exchange + steroids + rituximab ± caplacizumab'],
            ['STEC-HUS', 'Bloody diarrhea 5–10 days before, young child', 'Stool Shiga toxin PCR/culture', 'Supportive care, fluids, no antibiotics'],
            ['Complement-mediated (atypical) HUS', 'Severe AKI, no STEC, family history, postpartum', 'ADAMTS13 >10% and STEC negative; complement genetics later', 'Eculizumab or ravulizumab'],
            ['Pneumococcal HUS', 'Child <2 years with pneumonia or empyema', 'Pneumococcus in blood or pleural fluid, often DAT positive', 'Antibiotics, supportive care'],
            ['Cobalamin C defect', 'Infant, failure to thrive, neurologic signs', 'High homocysteine and methylmalonic acid', 'Hydroxocobalamin'],
            ['Drug-induced TMA', 'Quinine (immune); gemcitabine, calcineurin or VEGF inhibitors (dose-related)', 'History', 'Stop the drug'],
            ['Pregnancy-related', 'HELLP after 20 weeks; aHUS often postpartum', 'Liver enzymes, blood pressure, ADAMTS13', 'Delivery for HELLP; complement inhibitor for aHUS'],
            ['Other secondary TMA', 'Malignant hypertension, scleroderma renal crisis, transplant-associated TMA, catastrophic antiphospholipid syndrome, cancer', 'Context, antiphospholipid tests', 'Treat the cause'],
          ],
        },
      },
      {
        heading: 'The rules that never change',
        bullets: [
          '**Draw ADAMTS13 before any plasma.** Plasma replaces ADAMTS13 and makes the result uninterpretable.',
          '**ADAMTS13 <10% means TTP** in the right setting. Activity ≥20% argues against TTP: look for another cause. 10–20% is equivocal and needs clinical judgment (ISTH 2020).',
          '**Do not wait for the result** if the pretest probability is high. Start plasma exchange and steroids while ADAMTS13 is pending.',
          '**Low C3 supports complement activation, but a normal C3 does not exclude atypical HUS.**',
          '**Severe B12 deficiency can mimic TMA** (pseudo-TMA: very high LDH, low reticulocytes, high MCV). Check B12 before plasma exchange when the MCV is high.',
        ],
      },
    ],
    pitfalls: [
      'Waiting for the full "pentad" (fever, neurologic signs, renal failure, anemia, thrombocytopenia). Most TTP patients never have all five.',
      'Labeling every adult TMA "TTP" and every child TMA "HUS". Age shifts the odds but does not decide the cause.',
      'Giving plasma before drawing ADAMTS13.',
    ],
    tools: [
      { label: 'PLASMIC and French scores', to: '/calculators?tab=plasmic' },
      { label: 'Workup navigator', to: '/workup' },
    ],
    refs: ['isthTtpDx2020', 'kdigoAhus2017', 'hasInternational2016'],
    quiz: [
      {
        id: 'tma1',
        stem: 'An adult with a TMA picture has ADAMTS13 activity of 45%. What does this mean?',
        options: [
          { text: 'TTP is confirmed', why: 'TTP needs severe deficiency (<10%).' },
          { text: 'TTP is unlikely; look for other causes such as complement-mediated HUS, drugs or a secondary cause', correct: true, why: 'Activity ≥20% argues strongly against TTP (ISTH 2020). The workup moves to STEC testing, complement, drugs, blood pressure, pregnancy, cancer and transplant history.' },
          { text: 'The result is equivocal; repeat it', why: 'The equivocal zone is 10–20%. 45% is clearly above it, unless plasma was given before the sample.' },
          { text: 'Start caplacizumab', why: 'Caplacizumab is for immune TTP. With normal ADAMTS13 it has no role.' },
        ],
        refs: ['isthTtpDx2020'],
      },
      {
        id: 'tma2',
        stem: 'A 4-year-old has a TMA with acute kidney injury and no diarrhea. C3 is normal. Which statement is correct?',
        options: [
          { text: 'Normal C3 rules out atypical HUS', why: 'Many patients with complement-mediated HUS have a normal C3. It cannot be used to exclude the diagnosis.' },
          { text: 'Normal C3 does not exclude atypical HUS; check ADAMTS13, stool Shiga toxin, anti-factor H antibodies and start a complement inhibitor if TTP and STEC are excluded', correct: true, why: 'This is the KDIGO and HUS International approach. Do not wait for genetic results, which take weeks.' },
          { text: 'Plasma exchange is first-line in children with atypical HUS', why: 'In children, early complement inhibition is preferred; plasma exchange is technically harder and less effective.' },
          { text: 'This is STEC-HUS until proven otherwise', why: 'STEC-HUS occasionally presents without diarrhea, so stool testing is still needed, but the absence of diarrhea should raise suspicion for other causes.' },
        ],
        refs: ['kdigoAhus2017', 'hasInternational2016'],
      },
      {
        id: 'tma3',
        stem: 'Before starting plasma exchange in a patient with a suspected TMA and an MCV of 118 fL, which test helps avoid an unnecessary procedure?',
        options: [
          { text: 'Vitamin B12 (and homocysteine or methylmalonic acid)', correct: true, why: 'Severe B12 deficiency causes ineffective erythropoiesis with schistocytes, very high LDH and low platelets. The high MCV and low reticulocyte count are the clues.' },
          { text: 'Ferritin', why: 'Iron studies do not explain a microangiopathic picture with macrocytosis.' },
          { text: 'Blood cultures', why: 'Useful if infection is suspected, but they do not identify pseudo-TMA.' },
          { text: 'Antinuclear antibodies', why: 'ANA can support immune TTP but does not address the macrocytosis.' },
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'ttp',
    title: '3. TTP',
    minutes: 12,
    goal: 'Recognise TTP early, start the right treatment the same day, and know what changed in 2020 and 2025.',
    sections: [
      {
        heading: 'Mechanism',
        visual: { kind: 'mechanism', focus: 'ttp' },
        body: [
          'ADAMTS13 cuts von Willebrand factor (VWF) multimers. When its activity falls below 10%, ultra-large VWF strings trap platelets in small vessels of the brain, heart, kidneys and gut.',
          '**Immune TTP (iTTP)** is caused by autoantibodies against ADAMTS13 and accounts for most adult cases. **Congenital TTP (cTTP, Upshaw-Schulman syndrome)** is caused by variants in both ADAMTS13 genes. cTTP can present with severe neonatal jaundice, in childhood, or for the first time in pregnancy.',
        ],
      },
      {
        heading: 'Diagnosis (ISTH 2020)',
        visual: { kind: 'smear', film: 'ttp' },
        bullets: [
          'Estimate pretest probability with **PLASMIC** (adults) or the **French score**. High: PLASMIC 6–7 or French 2.',
          'Send **ADAMTS13 activity and inhibitor / anti-ADAMTS13 IgG** before plasma.',
          '**<10%** confirms TTP in context. **≥20%**: stop caplacizumab and look for another cause. **10–20%** is equivocal: decide with clinical judgment (ISTH 2020).',
          'High pretest probability and no same-day ADAMTS13 result: start plasma exchange and corticosteroids now.',
          'Clues for cTTP: low ADAMTS13 **without** an inhibitor, young age, pregnancy, sibling with TTP. Confirm with genetics.',
        ],
      },
      {
        heading: 'Treatment of immune TTP (ISTH 2020, unchanged in 2025)',
        table: {
          headers: ['Intervention', 'ISTH recommendation', 'Practical note'],
          rows: [
            ['Plasma exchange + corticosteroids', 'Strong', 'Daily exchange until platelets recover. If exchange is delayed, give plasma infusion as a bridge.'],
            ['Rituximab', 'Conditional, first episode and relapse', 'Lowers relapse risk. Now standard up front, not only for refractory disease.'],
            ['Caplacizumab', 'Conditional, first episode and relapse', 'Blocks VWF–platelet binding (HERCULES trial). Continue after exchange stops, guided by ADAMTS13 recovery. Watch mucocutaneous bleeding.'],
            ['Pre-emptive rituximab in remission', 'Conditional', 'For patients whose ADAMTS13 falls again (commonly <20%) without clinical relapse.'],
            ['Platelet transfusion', 'Avoid unless life-threatening bleeding', 'No benefit for the count; historically linked to thrombosis.'],
          ],
        },
      },
      {
        heading: 'Congenital TTP (ISTH 2025 focused update)',
        bullets: [
          '**Recombinant ADAMTS13 prophylaxis is recommended over plasma** (strong recommendation). In the phase 3 trial it restored activity to about 100% with fewer adverse events than plasma.',
          'If recombinant ADAMTS13 is not available, give regular plasma prophylaxis rather than watch and wait.',
          'Pregnancy in cTTP needs prophylaxis throughout (ISTH 2020: strong recommendation for plasma prophylaxis).',
          'The 2025 update also says low-molecular-weight heparin thromboprophylaxis may be considered once platelets are above 50 ×10⁹/L.',
        ],
      },
      {
        heading: 'Response and follow-up',
        bullets: [
          '**Clinical response:** platelets ≥150 ×10⁹/L and LDH <1.5× the upper limit of normal.',
          '**Remission** also needs ADAMTS13 recovery. Clinical response with persistently low ADAMTS13 means high relapse risk.',
          'Follow ADAMTS13 for life after iTTP; relapse risk persists for years.',
          'Long-term survivors have more depression, cognitive problems, hypertension and stroke. Screen for them.',
        ],
      },
    ],
    pitfalls: [
      'Using PLASMIC in children or in pregnancy. It was derived and validated in adults.',
      'Treating rituximab as a "refractory only" drug. ISTH 2020 places it in the first episode.',
      'Stopping caplacizumab when platelets recover while ADAMTS13 is still undetectable: early exacerbation.',
      'Forgetting cTTP in a first pregnancy presentation, which changes management for every future pregnancy.',
    ],
    tools: [{ label: 'PLASMIC and French scores', to: '/calculators?tab=plasmic' }],
    refs: ['isthTtpDx2020', 'isthTtpTx2020', 'isthTtp2025', 'plasmic2017', 'french2010', 'hercules2019', 'radamts13_2024'],
    quiz: [
      {
        id: 'ttp1',
        stem: 'A 38-year-old woman: platelets 12, schistocytes, LDH 1,900, indirect bilirubin 3.1 mg/dL, MCV 88, INR 1.1, creatinine 1.2, no cancer or transplant. ADAMTS13 will take 3 days. What now?',
        options: [
          { text: 'Wait for ADAMTS13 before treatment', why: 'PLASMIC is 7 (high). Untreated TTP is often fatal within days. Do not wait.' },
          { text: 'Draw ADAMTS13, then start plasma exchange and corticosteroids today', correct: true, why: 'High pretest probability. ISTH 2020 supports starting treatment while ADAMTS13 is pending. Adding caplacizumab and rituximab is reasonable once the sample is drawn, guided by local access.' },
          { text: 'Platelet transfusion to 50 ×10⁹/L', why: 'Not indicated without life-threatening bleeding.' },
          { text: 'IVIG and high-dose steroids for ITP', why: 'Schistocytes and hemolysis rule against ITP.' },
        ],
        refs: ['plasmic2017', 'isthTtpDx2020', 'isthTtpTx2020'],
      },
      {
        id: 'ttp2',
        stem: 'Per the ISTH 2020 guideline, when should rituximab be used in immune TTP?',
        options: [
          { text: 'Only if the disease is refractory to plasma exchange', why: 'This was older practice. ISTH 2020 suggests rituximab in the first episode and in relapse.' },
          { text: 'In the first acute episode and in relapse, and pre-emptively for low ADAMTS13 in remission', correct: true, why: 'All three are conditional recommendations in the 2020 guideline, unchanged by the 2025 update.' },
          { text: 'Never; caplacizumab replaces it', why: 'Caplacizumab controls the microvascular thrombosis but does not remove the antibody. Immunosuppression is still needed.' },
          { text: 'Only in congenital TTP', why: 'Congenital TTP has no antibody; rituximab has no role there.' },
        ],
        refs: ['isthTtpTx2020'],
      },
      {
        id: 'ttp3',
        stem: 'A 22-year-old in her first pregnancy develops TMA at 30 weeks. ADAMTS13 is <5% with no detectable inhibitor. What is the most important next consideration?',
        options: [
          { text: 'This is HELLP; deliver and no follow-up is needed', why: 'HELLP does not cause ADAMTS13 <10%.' },
          { text: 'Congenital TTP: confirm with genetics and plan ADAMTS13 replacement now and for every future pregnancy', correct: true, why: 'Pregnancy is a classic first presentation of cTTP. Replacement (plasma, or recombinant ADAMTS13 where available) treats it, and prophylaxis is needed in later pregnancies.' },
          { text: 'Start rituximab', why: 'Without an inhibitor, an immune cause is less likely. Rituximab does not treat cTTP.' },
          { text: 'Start eculizumab', why: 'Severe ADAMTS13 deficiency defines TTP, not complement-mediated HUS.' },
        ],
        refs: ['isthTtpTx2020', 'isthTtp2025'],
      },
      {
        id: 'ttp4',
        stem: 'What did the 2025 ISTH focused update change?',
        options: [
          { text: 'It removed caplacizumab from immune TTP treatment', why: 'The iTTP recommendations did not change.' },
          { text: 'It recommends recombinant ADAMTS13 over plasma for congenital TTP prophylaxis', correct: true, why: 'Strong recommendation, based on the phase 3 crossover trial.' },
          { text: 'It replaced ADAMTS13 testing with the PLASMIC score', why: 'ADAMTS13 remains the diagnostic test; scores estimate pretest probability.' },
          { text: 'It recommends routine platelet transfusion', why: 'No such change.' },
        ],
        refs: ['isthTtp2025', 'radamts13_2024'],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'hus',
    title: '4. HUS in children and adults',
    minutes: 12,
    goal: 'Manage STEC-HUS safely, recognise when it is not STEC, and start complement inhibition without delay when needed.',
    sections: [
      {
        heading: 'STEC-HUS: the common one',
        visual: { kind: 'mechanism', focus: 'hus' },
        bullets: [
          'Most HUS in children follows Shiga toxin-producing E. coli (often O157:H7). Peak age is under 5 years.',
          'Bloody diarrhea comes first; HUS typically starts 5–10 days after diarrhea begins, when the diarrhea may already be improving.',
          'Confirm with stool culture and Shiga toxin PCR. Notify public health.',
        ],
      },
      {
        heading: 'STEC-HUS: what helps and what harms',
        table: {
          headers: ['Action', 'Evidence', 'Practice'],
          rows: [
            ['Early isotonic volume expansion', 'Historical-control study: dialysis 26% vs 58% (Ardissino 2016)', 'Give IV isotonic fluid early in the diarrheal phase or at HUS onset, unless the child is overloaded or anuric. Reassess weight and output often.'],
            ['Antibiotics', 'Prospective cohort (Wong 2000); meta-analysis OR 2.24 in low-bias studies (Freedman 2016)', 'Avoid during suspected STEC infection.'],
            ['Antimotility drugs, NSAIDs', 'Associated with worse outcomes', 'Avoid.'],
            ['Platelet transfusion', 'May worsen thrombosis', 'Only for active bleeding or a necessary procedure.'],
            ['Red cell transfusion', 'Supportive', 'For symptomatic anemia or a very low hemoglobin (commonly <6–7 g/dL).'],
            ['Eculizumab', 'RCT in 100 children: no acute benefit; fewer renal sequelae at 1 year (Garnier 2023)', 'Not routine. Some centres use it for severe neurologic involvement.'],
            ['Plasma exchange', 'No benefit shown in children', 'Not indicated in pediatric STEC-HUS.'],
          ],
        },
      },
      {
        heading: 'Follow-up after STEC-HUS',
        body: [
          'About a quarter of survivors have long-term kidney sequelae (hypertension, proteinuria, reduced GFR). Check blood pressure, urine protein and creatinine yearly for at least 5 years, longer if abnormal.',
        ],
      },
      {
        heading: 'Complement-mediated (atypical) HUS',
        bullets: [
          'Caused by uncontrolled alternative complement pathway activity: variants in CFH, CFI, CD46, C3, CFB, or **anti-factor H antibodies** (common in children aged roughly 5–12).',
          'Triggers: infection, pregnancy (often postpartum), surgery. Family history or relapse is a strong clue.',
          'Diagnose by exclusion: ADAMTS13 >10%, STEC negative, no secondary cause. Send complement genetics and anti-factor H antibodies, but **do not wait** for them.',
          '**Treatment: eculizumab or ravulizumab.** In children, complement inhibition is first-line; plasma exchange is a bridge only where an inhibitor is not immediately available (or with anti-factor H antibodies, alongside immunosuppression).',
          'Before or with the first dose: meningococcal vaccination (ACWY and B) plus antibiotic prophylaxis per local policy. Complement blockade raises meningococcal risk many-fold.',
        ],
      },
      {
        heading: 'Other childhood TMA to remember',
        bullets: [
          '**Pneumococcal HUS:** under 2 years, pneumonia or empyema, often DAT positive. Many centres avoid plasma and use washed red cells; evidence is limited.',
          '**Cobalamin C defect:** infants; very high homocysteine and methylmalonic acid; treat with hydroxocobalamin.',
          '**DGKE nephropathy:** infancy onset, does not respond to complement inhibition.',
        ],
      },
    ],
    pitfalls: [
      'Restricting fluids in a child with STEC-HUS who is not overloaded: hemoconcentration is linked to worse outcomes.',
      'Prescribing antibiotics for bloody diarrhea before STEC is ruled out.',
      'Waiting weeks for complement genetics before starting eculizumab in suspected atypical HUS.',
      'Assuming a normal C3 excludes atypical HUS.',
      'Starting a complement inhibitor without meningococcal protection.',
    ],
    refs: ['ardissino2016', 'wong2000', 'freedman2016', 'garnier2023', 'kdigoAhus2017', 'hasInternational2016'],
    quiz: [
      {
        id: 'hus1',
        stem: 'A 3-year-old has 4 days of bloody diarrhea. Platelets 140, hemoglobin 11.5, creatinine normal, euvolemic to slightly dry. Stool Shiga toxin PCR is positive. What do you do?',
        options: [
          { text: 'Start azithromycin to clear the organism', why: 'Antibiotics are associated with a higher risk of HUS in STEC infection (Wong 2000; Freedman 2016).' },
          { text: 'Give loperamide for symptom control', why: 'Antimotility agents are associated with worse outcomes.' },
          { text: 'Admit or arrange close follow-up, start IV isotonic fluids, and check counts and creatinine daily', correct: true, why: 'This child is at risk of HUS in the next days. Early volume expansion is associated with less need for dialysis, and daily labs catch HUS onset.' },
          { text: 'Restrict fluids to prevent overload', why: 'This child is not overloaded. Fluid restriction leads to hemoconcentration, which is linked to more severe disease.' },
        ],
        refs: ['ardissino2016', 'wong2000', 'freedman2016'],
      },
      {
        id: 'hus2',
        stem: 'What did the randomized trial of eculizumab in children with STEC-HUS show?',
        options: [
          { text: 'Shorter dialysis and faster recovery', why: 'The primary end point (dialysis <48 h) did not differ: 38% vs 48%, P = 0.31.' },
          { text: 'No acute benefit, but fewer renal sequelae at 1 year (43% vs 64%)', correct: true, why: 'This is why eculizumab is not routine in STEC-HUS, although some centres use it for severe neurologic disease.' },
          { text: 'Higher mortality with eculizumab', why: 'No safety signal of that kind was reported.' },
          { text: 'It was equivalent to plasma exchange', why: 'Plasma exchange was not a comparator.' },
        ],
        refs: ['garnier2023'],
      },
      {
        id: 'hus3',
        stem: 'An 8-year-old has a TMA with severe AKI, no diarrhea, ADAMTS13 62%, stool negative. Eculizumab is planned. What must happen with the first dose?',
        options: [
          { text: 'Pneumococcal vaccine only', why: 'The main risk from terminal complement blockade is Neisseria meningitidis.' },
          { text: 'Meningococcal vaccination (ACWY and B) plus antibiotic prophylaxis', correct: true, why: 'Vaccination takes weeks to protect, so antibiotic prophylaxis covers the gap. Do not delay the first dose for vaccination.' },
          { text: 'Wait 2 weeks after vaccination before starting', why: 'Delaying complement inhibition risks permanent kidney loss. Cover the gap with antibiotics instead.' },
          { text: 'Confirm a complement gene variant first', why: 'Genetics take weeks and are negative in a large share of patients. Treatment starts on clinical grounds.' },
        ],
        refs: ['hasInternational2016', 'kdigoAhus2017'],
      },
      {
        id: 'hus4',
        stem: 'A 14-month-old with pneumococcal empyema develops anemia, thrombocytopenia and AKI. DAT is positive. What is the leading diagnosis?',
        options: [
          { text: 'Evans syndrome', why: 'The DAT is positive, but AKI and the clinical setting point elsewhere.' },
          { text: 'Pneumococcal HUS', correct: true, why: 'Pneumococcal neuraminidase exposes the Thomsen-Friedenreich antigen on cells, giving a positive DAT. Treat the infection and support; many centres avoid plasma.' },
          { text: 'STEC-HUS', why: 'No diarrhea and an invasive pneumococcal infection.' },
          { text: 'Immune TTP', why: 'Very rare at this age and not linked to pneumococcal infection.' },
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'dic',
    title: '5. DIC',
    minutes: 12,
    goal: 'Diagnose DIC early with the 2025 ISTH criteria, match treatment to the phenotype, and transfuse only when it helps.',
    sections: [
      {
        heading: 'The 2025 ISTH definition',
        visual: { kind: 'mechanism', focus: 'dic' },
        body: [
          '"An acquired, life-threatening intravascular disorder characterized by systemic coagulation activation, dysregulated fibrinolysis, and endothelial injury, resulting in microthrombosis. DIC arises from various underlying etiologies and progresses from a potentially asymptomatic early phase to an advanced phase with hemorrhage and/or organ dysfunction."',
          'The update splits DIC into an **early phase** (detected with cause-specific criteria such as the sepsis-induced coagulopathy score) and **overt DIC** (the revised overt score). The aim is to act before the advanced phase.',
        ],
      },
      {
        heading: 'Scores',
        visual: { kind: 'dicTimeline' },
        table: {
          headers: ['Item', 'Overt DIC (ISTH 2025)', 'SIC (sepsis, early phase)'],
          rows: [
            ['Platelets ×10⁹/L', '50–<100: 1; <50: 2', '100–<150: 1; <100: 2'],
            ['D-dimer', '>3× ULN: 2; >7× ULN: 3', 'Not used'],
            ['PT / INR', 'PT prolonged 3–<6 s: 1; ≥6 s: 2', 'INR >1.2–1.4: 1; >1.4: 2'],
            ['Fibrinogen', '<1 g/L: 1', 'Not used'],
            ['Organ failure', 'Not used', 'SOFA (respiratory, cardiovascular, hepatic, renal) 1: 1; ≥2: 2'],
            ['Positive', '≥5 with an underlying cause', '≥4 and platelet + INR points >2'],
          ],
        },
        body: [
          'The 2001 score graded the fibrin marker as "moderate" or "strong" increase, which varied by lab. The 2025 version uses multiples of the assay upper limit, which makes scores comparable between hospitals.',
          'Scores are dynamic. A falling platelet count or fibrinogen over 24 hours matters more than one value.',
        ],
      },
      {
        heading: 'Two phenotypes',
        table: {
          headers: ['', 'Thrombotic / organ failure', 'Hyperfibrinolytic / bleeding'],
          rows: [
            ['Typical causes', 'Sepsis, severe infection', 'Acute promyelocytic leukemia, trauma, obstetric (abruption, amniotic fluid embolism), aortic aneurysm, prostate cancer'],
            ['Main danger', 'Organ failure from microthrombi', 'Bleeding'],
            ['Fibrinogen', 'Often normal (acute-phase reactant)', 'Low, falls fast'],
            ['Tranexamic acid', 'Avoid', 'Consider for bleeding (not in APL without specialist input)'],
          ],
        },
      },
      {
        heading: 'Management',
        bullets: [
          '**Treat the cause.** This is the only thing that stops DIC.',
          '**Transfuse for bleeding or a procedure, not for numbers** (ISTH harmonized guidance).',
          'Bleeding: platelets to keep >50 ×10⁹/L; plasma 15–30 mL/kg for bleeding with prolonged PT/aPTT; fibrinogen concentrate or cryoprecipitate for fibrinogen <1.5 g/L.',
          'No bleeding: prophylactic platelets only with very low counts (about 10–20 ×10⁹/L) and high bleeding risk.',
          'Non-bleeding patients need standard VTE prophylaxis. Therapeutic heparin is for thrombosis-dominant DIC (large-vessel thrombosis, purpura fulminans).',
          '**Suspected acute promyelocytic leukemia:** start all-trans retinoic acid (ATRA) immediately on suspicion, before genetic confirmation, with aggressive product support.',
          'Neonatal purpura fulminans: think homozygous protein C deficiency; give protein C concentrate or plasma.',
        ],
      },
    ],
    pitfalls: [
      'Ruling out DIC because fibrinogen is normal. In sepsis it often is.',
      'Waiting for an overt score of 5 in sepsis. Use SIC to catch the early phase.',
      'Giving plasma and platelets "to correct the labs" in a patient who is not bleeding.',
      'Delaying ATRA in suspected APL while waiting for PML-RARA.',
      'Using qSOFA alone to screen for sepsis (Surviving Sepsis 2021 recommends against it).',
    ],
    tools: [{ label: 'DIC and SIC calculators', to: '/calculators?tab=dic' }],
    refs: ['isthDic2025', 'isthDic2025review', 'taylor2001', 'sic2019', 'wada2013', 'ssc2021'],
    quiz: [
      {
        id: 'dic1',
        stem: 'Septic shock. Platelets 95, INR 1.5, D-dimer 13× ULN, PT 2.7 s above normal, fibrinogen 1.8 g/L, SOFA (4 items) 3. Which is correct?',
        options: [
          { text: 'Overt DIC score 5: overt DIC', why: 'Platelets 1 + D-dimer 3 + PT 0 (under 3 s) + fibrinogen 0 = 4. Not overt.' },
          { text: 'Overt score 4 (not overt) but SIC 6: early-phase DIC', correct: true, why: 'SIC: platelets 2 + INR 2 + SOFA 2 = 6, and platelet + INR points (4) exceed 2. This is the early phase the 2025 framework wants you to catch.' },
          { text: 'No coagulopathy because fibrinogen is normal', why: 'Fibrinogen rises in inflammation; it is often normal in septic DIC.' },
          { text: 'Give plasma to bring the INR below 1.5', why: 'No bleeding and no procedure: plasma is not indicated.' },
        ],
        refs: ['isthDic2025', 'sic2019'],
      },
      {
        id: 'dic2',
        stem: 'A non-bleeding ICU patient with overt DIC has platelets 35 and fibrinogen 1.2 g/L. No procedure is planned. What do you transfuse?',
        options: [
          { text: 'Platelets, plasma and cryoprecipitate to normalise the labs', why: 'Prophylactic correction without bleeding adds risk (volume, reactions) without proven benefit.' },
          { text: 'Nothing now; treat the cause, give VTE prophylaxis if not contraindicated, and recheck', correct: true, why: 'ISTH harmonized guidance: transfuse for bleeding or before procedures. Prophylactic platelets are reserved for counts around 10–20 with high bleeding risk.' },
          { text: 'Platelets only, to 50', why: '50 is the target during active bleeding, not for a non-bleeding patient.' },
          { text: 'Tranexamic acid', why: 'Antifibrinolytics in thrombotic-type (septic) DIC may worsen organ failure.' },
        ],
        refs: ['wada2013'],
      },
      {
        id: 'dic3',
        stem: 'A 34-year-old has gum bleeding, platelets 22, fibrinogen 0.6 g/L, and abnormal promyelocytes on the smear. What is the single most important action?',
        options: [
          { text: 'Wait for PML-RARA confirmation before treatment', why: 'Early death in APL is mostly from bleeding in the first days; waiting costs lives.' },
          { text: 'Start ATRA immediately and support with platelets and fibrinogen', correct: true, why: 'ATRA corrects the coagulopathy and is started on suspicion alone.' },
          { text: 'Start therapeutic heparin', why: 'This is hyperfibrinolytic, bleeding-type DIC.' },
          { text: 'Plasma exchange', why: 'No role in APL.' },
        ],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'itp',
    title: '6. ITP in children and adults',
    minutes: 12,
    goal: 'Diagnose ITP by exclusion, observe most children, and treat adults according to ASH 2026.',
    sections: [
      {
        heading: 'Diagnosis and phases',
        visual: { kind: 'mechanism', focus: 'itp' },
        bullets: [
          'Isolated thrombocytopenia (<100 ×10⁹/L) with a normal smear apart from large platelets, and no other cause. There is no confirmatory test.',
          'Adults: test for HIV and hepatitis C; consider H. pylori. Bone marrow only for atypical features (other cytopenias, systemic symptoms, abnormal smear, no response to treatment).',
          'Phases: **newly diagnosed** <3 months, **persistent** 3–12 months, **chronic** >12 months. "Refractory" is reserved for failure after splenectomy or multiple therapies, not for disease that is simply still present at 6 months.',
          'Bleeding, not the count, drives treatment.',
        ],
      },
      {
        heading: 'Children (ASH 2019, still current)',
        bullets: [
          'Most children recover without treatment, usually within months.',
          '**No bleeding or skin-only bleeding: observe**, whatever the count. Outpatient follow-up is reasonable if the family is reliable and can return quickly.',
          'Non-life-threatening mucosal bleeding or poor quality of life: **corticosteroids** are suggested over IVIG or anti-D.',
          '**Course of 7 days or less** (strong recommendation): prednisone 2–4 mg/kg/day, maximum 120 mg/day, for 5–7 days, rather than dexamethasone.',
          'Life-threatening bleeding: IVIG plus high-dose corticosteroids plus platelet transfusion, with specialist input.',
          'Counsel on avoiding contact sports while the count is very low, and avoiding NSAIDs and aspirin.',
        ],
      },
      {
        heading: 'Adults (ASH 2026 update)',
        table: {
          headers: ['Situation', 'Recommendation', 'Strength'],
          rows: [
            ['Initial therapy', 'Rituximab + corticosteroids, or TPO receptor agonist + corticosteroids, over corticosteroids alone', 'Conditional, low certainty'],
            ['If those are not available', 'Corticosteroids alone: dexamethasone 40 mg/day × 4 days (1–3 cycles) or prednisone 0.5–2 mg/kg/day, total ≤6 weeks', 'Good practice'],
            ['IVIG', 'Adjunct when a rapid rise is needed', 'Optional'],
            ['After corticosteroid failure', 'TPO receptor agonist (eltrombopag, romiplostim, avatrombopag)', 'Strong, moderate certainty'],
            ['After corticosteroid failure, alternative', 'Rituximab', 'Conditional'],
            ['If neither works or is suitable', 'Rilzabrutinib (BTK inhibitor), fostamatinib (SYK inhibitor) or mycophenolate', 'Conditional, very low certainty'],
            ['Splenectomy', 'Delay at least 12 months from diagnosis; vaccinate at least 2 weeks before', 'Good practice'],
          ],
        },
        body: [
          'Switching from one TPO receptor agonist to another is reasonable when the first fails or is not tolerated.',
        ],
      },
    ],
    pitfalls: [
      'Admitting and treating a well child with skin bruising and a count of 8 ×10⁹/L "because the number is low".',
      'Prolonged steroids (>6 weeks in adults, >7 days in children): harm without lasting benefit.',
      'Calling ITP "refractory" at 6 months. It is persistent ITP.',
      'Missing inherited thrombocytopenia (lifelong, family history, giant or tiny platelets) or Evans syndrome (check DAT).',
    ],
    refs: ['ashItp2026', 'ashItp2019', 'icrItp2019'],
    quiz: [
      {
        id: 'itp1',
        stem: 'A 4-year-old has bruises and petechiae 2 weeks after a viral illness. Platelets 9 ×10⁹/L, normal hemoglobin and white count, normal smear except large platelets. No mucosal bleeding. The family lives 10 minutes from the hospital. What does ASH suggest?',
        options: [
          { text: 'Admit and give IVIG', why: 'ASH 2019 suggests observation for children with no or skin-only bleeding, regardless of the count.' },
          { text: 'Observation, with outpatient follow-up', correct: true, why: 'Most children recover spontaneously, serious bleeding is rare, and treatment does not change long-term outcome.' },
          { text: 'Prednisone for 4 weeks', why: 'If steroids are needed, ASH suggests ≤7 days.' },
          { text: 'Bone marrow aspirate before any decision', why: 'Typical features (isolated thrombocytopenia, normal smear) do not require marrow examination.' },
        ],
        refs: ['ashItp2019'],
      },
      {
        id: 'itp2',
        stem: 'A 45-year-old with newly diagnosed ITP has platelets 12 and gum bleeding. Rituximab and TPO receptor agonists are available. What does ASH 2026 suggest as initial therapy?',
        options: [
          { text: 'Dexamethasone alone', why: 'Corticosteroids alone are the fallback when combinations are not available.' },
          { text: 'Corticosteroids combined with rituximab or a TPO receptor agonist', correct: true, why: 'Conditional recommendation (low certainty) in the 2026 update: combinations give more durable responses.' },
          { text: 'Splenectomy', why: 'Splenectomy should be delayed at least 12 months from diagnosis.' },
          { text: 'Observation', why: 'Adults with counts <30 and bleeding warrant treatment.' },
        ],
        refs: ['ashItp2026'],
      },
      {
        id: 'itp3',
        stem: 'An adult relapses after a full course of corticosteroids. Which second-line option carries a strong ASH 2026 recommendation?',
        options: [
          { text: 'Rituximab', why: 'Recommended, but conditionally.' },
          { text: 'A TPO receptor agonist', correct: true, why: 'Strong recommendation, moderate certainty.' },
          { text: 'Fostamatinib', why: 'Conditional, very low certainty, after TPO receptor agonists and rituximab.' },
          { text: 'Another 3 months of prednisone', why: 'Prolonged steroids cause harm without durable benefit.' },
        ],
        refs: ['ashItp2026'],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'hit',
    title: '7. HIT and other anti-PF4 disorders',
    minutes: 10,
    goal: 'Use the 4Ts correctly, stop the right drugs, and start the right anticoagulant.',
    sections: [
      {
        heading: 'Mechanism',
        visual: { kind: 'mechanism', focus: 'hit' },
        body: [
          'IgG antibodies against platelet factor 4 (PF4)–heparin complexes activate platelets through FcγRIIa. The result is a falling count and **thrombosis** (venous more than arterial). Bleeding is unusual, and counts rarely fall below 20 ×10⁹/L.',
        ],
      },
      {
        heading: 'Timing',
        visual: { kind: 'plateletTimeline' },
        bullets: [
          'Typical: 5–10 days after starting heparin.',
          'Rapid onset (within 24 hours): heparin exposure in the previous 30 days, sometimes up to 100 days.',
          'Delayed onset: after heparin has been stopped.',
        ],
      },
      {
        heading: 'What to do (ASH 2018)',
        table: {
          headers: ['4Ts', 'Probability', 'Action'],
          rows: [
            ['0–3 (low)', 'Negative predictive value 99.8%', 'No testing, no empiric treatment. Continue heparin and look for another cause.'],
            ['4–5 (intermediate)', 'About 14% have HIT', 'Stop all heparin, start a non-heparin anticoagulant at treatment dose, send an immunoassay.'],
            ['6–8 (high)', 'About 64% have HIT', 'Same as intermediate.'],
          ],
        },
      },
      {
        heading: 'Treatment details',
        bullets: [
          'Stop **all** heparin, including flushes and low-molecular-weight heparin.',
          'Options: argatroban (hepatic clearance), bivalirudin, fondaparinux, danaparoid, or a **direct oral anticoagulant** in stable patients.',
          'Immunoassay positive → confirm with a functional assay (serotonin release or heparin-induced platelet activation assay). A higher ELISA optical density means a higher probability.',
          'Do not start warfarin until platelets recover (≥150 ×10⁹/L). If the patient is already on warfarin, give vitamin K: warfarin-induced protein C depletion causes venous limb gangrene.',
          'Avoid routine platelet transfusion; consider it only for bleeding or a high-risk procedure.',
          'Screen for silent DVT with bilateral leg compression ultrasound.',
          'Duration, isolated HIT: at least until platelet recovery; ASH suggests against 3 months or longer unless platelets have not recovered.',
          'Duration, HIT with thrombosis: typically 3–6 months (ASH 2018 did not grade this).',
        ],
      },
      {
        heading: 'The wider anti-PF4 family',
        bullets: [
          '**Spontaneous HIT:** after knee surgery or infection, without heparin.',
          '**VITT:** after adenoviral-vector COVID-19 vaccines, with cerebral or splanchnic vein thrombosis.',
          'These antibodies are detected by **PF4 ELISA**, and are often missed by rapid immunoassays. Treat with a non-heparin anticoagulant and IVIG.',
        ],
      },
    ],
    pitfalls: [
      'Sending a HIT test on a patient with a low 4Ts score: false positives lead to unnecessary, risky anticoagulant switches.',
      'Stopping heparin without starting another anticoagulant: the thrombosis risk persists.',
      'Starting warfarin while platelets are still low.',
      'Leaving heparin flushes running.',
    ],
    tools: [{ label: '4Ts calculator', to: '/calculators?tab=hit' }],
    refs: ['ashHit2018', 'lo2006', 'cuker2012', 'vitt2021'],
    quiz: [
      {
        id: 'hit1',
        stem: 'Day 7 after hip surgery on enoxaparin. Platelets fell from 260 to 110. New calf DVT. No other cause. What is the 4Ts score and action?',
        options: [
          { text: '4: send a test and continue enoxaparin', why: 'Fall 58% with nadir ≥20 (2), day 7 (2), new thrombosis (2), no other cause (2): 8.' },
          { text: '8: stop all heparin, start a non-heparin anticoagulant, send an immunoassay', correct: true, why: 'High probability. ASH 2018 recommends stopping heparin and starting a non-heparin anticoagulant at treatment dose while testing.' },
          { text: '8: stop heparin and transfuse platelets', why: 'Platelet transfusion is not routine in HIT and the patient has a clot that needs anticoagulation.' },
          { text: '6: switch to warfarin', why: 'Warfarin is not started until the count recovers.' },
        ],
        refs: ['ashHit2018', 'lo2006'],
      },
      {
        id: 'hit2',
        stem: 'An ICU patient with septic shock on prophylactic heparin: platelets 180 → 90 on day 2 of heparin (first exposure), no thrombosis, sepsis is an obvious cause. Next step?',
        options: [
          { text: 'Send HIT ELISA and stop heparin', why: '4Ts: fall 50% (1), day 2 with no prior exposure (0), no thrombosis (0), definite other cause (0) = 1, low. ASH 2018 says do not test.' },
          { text: 'No HIT testing; continue heparin prophylaxis and treat sepsis', correct: true, why: 'Low 4Ts has a negative predictive value of about 99.8%.' },
          { text: 'Switch to argatroban', why: 'Exposes the patient to a riskier anticoagulant without reason.' },
          { text: 'Functional assay only', why: 'No testing is indicated at a low score.' },
        ],
        refs: ['ashHit2018', 'cuker2012'],
      },
      {
        id: 'hit3',
        stem: 'A patient with confirmed HIT has been on warfarin for 2 days, INR 3.1, platelets 60. What do you do?',
        options: [
          { text: 'Continue warfarin; the INR is therapeutic', why: 'Warfarin early in HIT can cause venous limb gangrene through protein C depletion.' },
          { text: 'Stop warfarin, give vitamin K, and use a non-heparin parenteral anticoagulant or DOAC', correct: true, why: 'ASH 2018 recommends reversing warfarin started during acute HIT and restarting only after platelet recovery.' },
          { text: 'Add low-molecular-weight heparin', why: 'All heparins are contraindicated in HIT.' },
          { text: 'Transfuse platelets before stopping warfarin', why: 'Not indicated.' },
        ],
        refs: ['ashHit2018'],
      },
    ],
  },

  /* ================================================================ */
  {
    id: 'special',
    title: '8. Pregnancy and newborns',
    minutes: 10,
    goal: 'Separate the pregnancy-specific causes of low platelets and know the newborn emergencies.',
    sections: [
      {
        heading: 'Pregnancy',
        table: {
          headers: ['Condition', 'Timing and clues', 'Management'],
          rows: [
            ['Gestational thrombocytopenia', 'Mild, late pregnancy, no prior history', 'None; resolves after delivery'],
            ['ITP', 'Any trimester, may predate pregnancy, can be severe', 'Corticosteroids or IVIG when treatment is needed; check the newborn count'],
            ['Preeclampsia / HELLP', 'After 20 weeks; hypertension, raised liver enzymes, hemolysis', 'Delivery; improves within days after birth'],
            ['TTP (immune or congenital)', 'Any time; ADAMTS13 <10%', 'Plasma exchange or ADAMTS13 replacement; cTTP may first appear in pregnancy'],
            ['Complement-mediated HUS', 'Often postpartum; severe AKI', 'Eculizumab or ravulizumab'],
            ['Acute fatty liver of pregnancy', 'Third trimester; hypoglycemia, liver failure, coagulopathy', 'Delivery, supportive care'],
          ],
        },
        bullets: [
          'A TMA that does not improve within a few days after delivery is not HELLP: check ADAMTS13 and think about complement-mediated HUS.',
          'PLASMIC has not been validated in pregnancy.',
        ],
      },
      {
        heading: 'Newborns',
        bullets: [
          '**Fetal and neonatal alloimmune thrombocytopenia (FNAIT):** a well-looking newborn with severe thrombocytopenia (often anti-HPA-1a). Risk of intracranial hemorrhage. Give platelets (HPA-matched if available, random donor if not) and IVIG; image the head.',
          '**Maternal ITP:** the newborn count usually falls to its lowest point in the first days of life. Check it serially.',
          '**Sick newborn with low platelets:** sepsis, necrotising enterocolitis, DIC, congenital infection.',
          '**Purpura fulminans in the first days of life:** homozygous protein C deficiency until proven otherwise.',
          '**Neonatal hemolysis with thrombocytopenia:** consider congenital TTP.',
          '**Prophylactic platelet transfusion in preterm infants:** a threshold of 25 ×10⁹/L is safer than 50 (PlaNeT-2: death or major bleeding 19% vs 26%).',
        ],
      },
    ],
    pitfalls: [
      'Calling every pregnancy TMA "HELLP" and missing TTP or complement-mediated HUS.',
      'Transfusing preterm infants at 50 ×10⁹/L "to be safe": more harm, not less.',
      'Forgetting FNAIT in a well term baby with a very low count.',
    ],
    refs: ['isthTtpTx2020', 'isthTtp2025', 'kdigoAhus2017', 'planet2_2019'],
    quiz: [
      {
        id: 'sp1',
        stem: 'Three days after delivery for HELLP, a woman still has platelets 28, rising creatinine and schistocytes. What next?',
        options: [
          { text: 'Reassure; HELLP takes weeks to resolve', why: 'HELLP usually improves within days after delivery. Persisting or worsening TMA needs another explanation.' },
          { text: 'Send ADAMTS13 and evaluate for complement-mediated HUS', correct: true, why: 'TTP and postpartum complement-mediated HUS are the main alternatives, and both need specific treatment.' },
          { text: 'Start heparin', why: 'Not indicated without thrombosis.' },
          { text: 'Repeat delivery-related imaging only', why: 'Does not address a persisting TMA.' },
        ],
      },
      {
        id: 'sp2',
        stem: 'A 27-week preterm infant has a platelet count of 35 ×10⁹/L and no bleeding. What does PlaNeT-2 support?',
        options: [
          { text: 'Transfuse now to keep platelets above 50', why: 'The 50 threshold increased death or major bleeding (26% vs 19%).' },
          { text: 'Do not transfuse now; use a prophylactic threshold of 25 ×10⁹/L', correct: true, why: 'This is the threshold that performed better in the trial.' },
          { text: 'Give IVIG', why: 'No evidence of an immune cause here.' },
          { text: 'Give plasma', why: 'Plasma does not raise platelets.' },
        ],
        refs: ['planet2_2019'],
      },
      {
        id: 'sp3',
        stem: 'A well term newborn has scattered petechiae and platelets 12 ×10⁹/L. The mother has a normal count. Most likely cause?',
        options: [
          { text: 'Maternal ITP', why: 'Maternal ITP usually comes with a known history or a low maternal count.' },
          { text: 'Fetal and neonatal alloimmune thrombocytopenia', correct: true, why: 'Severe thrombocytopenia in a well newborn with a normal maternal count is the classic picture. Treat and image the head.' },
          { text: 'Neonatal sepsis', why: 'Possible, but the baby is well.' },
          { text: 'Congenital TTP', why: 'Would usually come with hemolysis and jaundice.' },
        ],
      },
    ],
  },
];

export const allQuestions = lessons.flatMap((l) => l.quiz.map((q) => ({ ...q, lessonId: l.id, lessonTitle: l.title })));
