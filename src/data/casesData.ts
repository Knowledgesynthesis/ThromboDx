import type { RefId } from '@/data/references';

export interface CaseLab {
  name: string;
  value: string;
  flag?: 'H' | 'L';
}

export interface CaseOption {
  text: string;
  correct?: boolean;
  why: string;
}

export interface CaseStep {
  label: string;
  text: string;
  labs?: CaseLab[];
  question?: { prompt: string; options: CaseOption[] };
  /** What happened next, shown after the question is answered */
  after?: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  topic: string;
  patient: 'Adult' | 'Child' | 'Pregnancy';
  lessonId: string;
  summary: string;
  steps: CaseStep[];
  takeaways: string[];
  refs: RefId[];
}

export const cases: ClinicalCase[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'case-ittp',
    title: 'Confusion and purpura in a young adult',
    topic: 'Immune TTP',
    patient: 'Adult',
    lessonId: 'ttp',
    summary: 'A 36-year-old woman with headache, word-finding difficulty and new bruising.',
    steps: [
      {
        label: 'Emergency department',
        text: 'Two days of headache and fatigue; this morning she could not find her words for 10 minutes. Petechiae on both legs. Blood pressure 132/84, afebrile. No medications, no cancer history, not pregnant.',
        labs: [
          { name: 'Hemoglobin', value: '7.6 g/dL', flag: 'L' },
          { name: 'MCV', value: '94 fL' },
          { name: 'Platelets', value: '11 ×10⁹/L', flag: 'L' },
          { name: 'Reticulocytes', value: '7.8%', flag: 'H' },
          { name: 'LDH', value: '1,480 U/L', flag: 'H' },
          { name: 'Haptoglobin', value: '<10 mg/dL', flag: 'L' },
          { name: 'Indirect bilirubin', value: '2.6 mg/dL', flag: 'H' },
          { name: 'DAT', value: 'Negative' },
          { name: 'INR', value: '1.1' },
          { name: 'Creatinine', value: '1.1 mg/dL (97 µmol/L)' },
          { name: 'Smear', value: 'Schistocytes 3–4 per high-power field' },
        ],
        question: {
          prompt: 'What is her PLASMIC score?',
          options: [
            { text: '7', why: 'MCV is 94 fL, so the MCV <90 item scores 0.' },
            { text: '6 (high)', correct: true, why: 'Platelets <30, hemolysis, no active cancer, no transplant, INR <1.5 and creatinine <2.0 mg/dL score 1 each; MCV ≥90 scores 0. Her French score is also 2 (platelets <30, creatinine ≤2.26 mg/dL).' },
            { text: '5 (intermediate)', why: 'Count again: six of the seven items are present.' },
            { text: 'PLASMIC does not apply', why: 'She is an adult and not pregnant, so PLASMIC applies.' },
          ],
        },
      },
      {
        label: 'Same hour',
        text: 'ADAMTS13 activity is sent out; the result will take 2 days. The team asks what to start now.',
        question: {
          prompt: 'What is the best plan before the ADAMTS13 result?',
          options: [
            { text: 'Transfuse platelets to 50 ×10⁹/L first, then decide', why: 'Platelet transfusion is avoided in TTP unless bleeding is life-threatening.' },
            { text: 'Wait for ADAMTS13 because treatment has risks', why: 'Untreated TTP has very high early mortality. A high pretest probability means start now (ISTH 2020).' },
            { text: 'Draw ADAMTS13, then start plasma exchange and corticosteroids today; add caplacizumab and rituximab', correct: true, why: 'Plasma exchange with steroids is a strong recommendation; ISTH 2020 suggests caplacizumab and rituximab in the first episode. The sample must be drawn before any plasma.' },
            { text: 'Plasma infusion only, plasma exchange if she worsens', why: 'Plasma infusion is a bridge when exchange is delayed, not a substitute.' },
          ],
        },
        after: 'Plasma exchange starts 4 hours later through a dialysis catheter placed without platelet transfusion. Methylprednisolone, caplacizumab and rituximab are started.',
      },
      {
        label: 'Day 2',
        text: 'ADAMTS13 activity <5% with a positive inhibitor. Troponin is mildly raised.',
        question: {
          prompt: 'How do you read the troponin?',
          options: [
            { text: 'Incidental; ignore it', why: 'Cardiac involvement is common in TTP and marks higher risk.' },
            { text: 'Cardiac microthrombi from TTP: monitor on telemetry and treat the TTP urgently', correct: true, why: 'Myocardial ischemia is a leading cause of early death in TTP. ECG, echocardiogram and close monitoring are reasonable.' },
            { text: 'Start full-dose heparin for acute coronary syndrome', why: 'With platelets of 11 and no evidence of coronary occlusion, therapeutic anticoagulation adds bleeding risk without treating the cause.' },
          ],
        },
      },
      {
        label: 'Day 6',
        text: 'Platelets 168 ×10⁹/L, LDH near normal. Plasma exchange is stopped. ADAMTS13 activity is still <10%.',
        question: {
          prompt: 'What do you do with caplacizumab?',
          options: [
            { text: 'Stop it now that platelets are normal', why: 'Stopping while ADAMTS13 is still low risks an early exacerbation.' },
            { text: 'Continue after plasma exchange stops, and stop it once ADAMTS13 activity recovers', correct: true, why: 'Caplacizumab protects against microthrombi while the autoantibody is still active; ADAMTS13 recovery tells you when protection is no longer needed.' },
            { text: 'Switch to aspirin', why: 'Aspirin does not replace caplacizumab.' },
          ],
        },
      },
      {
        label: 'Clinic, 9 months later',
        text: 'She is well with normal platelets. Routine ADAMTS13 activity has fallen to 15%.',
        question: {
          prompt: 'What does ISTH suggest?',
          options: [
            { text: 'Nothing until platelets fall', why: 'Waiting for a clinical relapse exposes her to another episode.' },
            { text: 'Pre-emptive rituximab', correct: true, why: 'Conditional ISTH recommendation for patients in clinical remission whose ADAMTS13 falls again.' },
            { text: 'Restart plasma exchange', why: 'She has no clinical relapse.' },
          ],
        },
      },
    ],
    takeaways: [
      'DAT-negative hemolysis, schistocytes and platelets <30 in an adult: high PLASMIC, act the same day.',
      'ADAMTS13 before plasma; plasma exchange and steroids now; caplacizumab and rituximab up front.',
      'No platelet transfusion for line placement in TTP unless bleeding is life-threatening.',
      'Remission means ADAMTS13 recovery, not just a normal count. Follow ADAMTS13 for life.',
    ],
    refs: ['plasmic2017', 'french2010', 'isthTtpDx2020', 'isthTtpTx2020', 'hercules2019'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-pregnancy-tma',
    title: 'Low platelets at 29 weeks',
    topic: 'TMA in pregnancy',
    patient: 'Pregnancy',
    lessonId: 'special',
    summary: 'A 24-year-old in her first pregnancy with petechiae and fatigue.',
    steps: [
      {
        label: 'Obstetric triage',
        text: 'First pregnancy, 29 weeks. Petechiae and fatigue for a week. Blood pressure 124/78. No headache, no right upper quadrant pain. As a newborn she had jaundice that needed treatment.',
        labs: [
          { name: 'Hemoglobin', value: '8.1 g/dL', flag: 'L' },
          { name: 'Platelets', value: '17 ×10⁹/L', flag: 'L' },
          { name: 'LDH', value: '1,120 U/L', flag: 'H' },
          { name: 'Haptoglobin', value: '<10 mg/dL', flag: 'L' },
          { name: 'DAT', value: 'Negative' },
          { name: 'AST / ALT', value: '28 / 22 U/L' },
          { name: 'Urine protein:creatinine', value: '0.1 g/g' },
          { name: 'Creatinine', value: '0.7 mg/dL' },
          { name: 'Smear', value: 'Schistocytes present' },
        ],
        question: {
          prompt: 'Which diagnosis must be addressed first?',
          options: [
            { text: 'HELLP syndrome: plan delivery', why: 'Normal blood pressure, liver enzymes and urine protein, with platelets of 17, point away from HELLP.' },
            { text: 'Gestational thrombocytopenia', why: 'Gestational thrombocytopenia is mild (usually above 70 ×10⁹/L) and has no hemolysis.' },
            { text: 'TTP (immune or congenital): send ADAMTS13 and start plasma now', correct: true, why: 'Pregnancy is a classic trigger for a first presentation of TTP, especially congenital TTP. Do not wait for the result.' },
            { text: 'Calculate PLASMIC to decide', why: 'PLASMIC was not validated in pregnancy. Judge clinically.' },
          ],
        },
        after: 'ADAMTS13 is drawn and plasma exchange starts the same day.',
      },
      {
        label: 'Day 3',
        text: 'Platelets 140 ×10⁹/L. ADAMTS13 activity <5%, inhibitor negative, anti-ADAMTS13 IgG negative.',
        question: {
          prompt: 'What does this pattern mean?',
          options: [
            { text: 'Immune TTP: add rituximab', why: 'There is no inhibitor or anti-ADAMTS13 antibody.' },
            { text: 'Probable congenital TTP: send ADAMTS13 genetics and give regular ADAMTS13 replacement for the rest of the pregnancy', correct: true, why: 'Severe deficiency without an inhibitor, a first-pregnancy presentation and a history of neonatal jaundice all point to cTTP. Pregnancy needs prophylaxis throughout.' },
            { text: 'Lab error: repeat after delivery', why: 'The clinical picture fits; acting now protects mother and fetus.' },
          ],
        },
        after: 'She continues regular plasma infusions under joint hematology and maternal-fetal medicine care. Genetic testing later confirms two ADAMTS13 variants.',
      },
      {
        label: 'After delivery',
        text: 'She asks what happens next and in future pregnancies.',
        question: {
          prompt: 'What does the ISTH 2025 update recommend for long-term prophylaxis in congenital TTP?',
          options: [
            { text: 'No prophylaxis outside pregnancy', why: 'Regular prophylaxis is recommended over watch and wait.' },
            { text: 'Recombinant ADAMTS13 prophylaxis, over plasma', correct: true, why: 'Strong recommendation; plasma prophylaxis if the recombinant product is not available. Every future pregnancy needs prophylaxis throughout.' },
            { text: 'Rituximab every 6 months', why: 'Rituximab treats the autoantibody of immune TTP; congenital TTP has none.' },
          ],
        },
      },
    ],
    takeaways: [
      'A pregnancy TMA with normal blood pressure and liver enzymes is TTP until proven otherwise.',
      'Low ADAMTS13 without an inhibitor in pregnancy suggests congenital TTP; confirm with genetics.',
      'HELLP should improve within days of delivery. If it does not, think TTP or complement-mediated HUS.',
      'PLASMIC is not validated in pregnancy.',
    ],
    refs: ['isthTtpDx2020', 'isthTtpTx2020', 'isthTtp2025', 'radamts13_2024'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-stec-hus',
    title: 'Pale and not peeing after bloody diarrhea',
    topic: 'STEC-HUS',
    patient: 'Child',
    lessonId: 'hus',
    summary: 'A 4-year-old, six days after bloody diarrhea started.',
    steps: [
      {
        label: 'Pediatric emergency',
        text: 'Bloody diarrhea started 6 days ago and is easing. Today he is pale and has passed little urine. Weight is 1 kg below his clinic weight; capillary refill 3 seconds; no edema; blood pressure normal for age.',
        labs: [
          { name: 'Hemoglobin', value: '7.4 g/dL', flag: 'L' },
          { name: 'Platelets', value: '41 ×10⁹/L', flag: 'L' },
          { name: 'Creatinine', value: '1.4 mg/dL (124 µmol/L)', flag: 'H' },
          { name: 'LDH', value: '2,050 U/L', flag: 'H' },
          { name: 'DAT', value: 'Negative' },
          { name: 'INR', value: '1.0' },
          { name: 'Smear', value: 'Schistocytes present' },
          { name: 'Stool Shiga toxin PCR', value: 'Positive (stx2)' },
        ],
        question: {
          prompt: 'He is dry and not overloaded. What about fluids?',
          options: [
            { text: 'Restrict to insensible losses because of the kidney injury', why: 'Restriction in a dry child worsens hemoconcentration, which is linked to worse outcomes.' },
            { text: 'Isotonic volume expansion with close weight and urine output monitoring', correct: true, why: 'Early volume expansion was associated with less dialysis (26% vs 58%, Ardissino 2016). Stop once euvolemic or if overload develops.' },
            { text: 'Furosemide to start urine flow', why: 'Diuretics in a dry child worsen volume depletion.' },
          ],
        },
      },
      {
        label: 'Admission orders',
        text: 'A colleague suggests antibiotics "to clear the E. coli" and loperamide for cramps.',
        question: {
          prompt: 'What do you say?',
          options: [
            { text: 'Agree with both', why: 'Both are linked to worse outcomes in STEC infection.' },
            { text: 'Avoid both; use paracetamol (acetaminophen) for pain, no NSAIDs', correct: true, why: 'Antibiotics during STEC infection are associated with HUS (OR 2.24 in low-bias studies). Antimotility drugs and NSAIDs are also avoided.' },
            { text: 'Antibiotics yes, loperamide no', why: 'Antibiotics are avoided during suspected STEC infection.' },
          ],
        },
      },
      {
        label: 'Day 2',
        text: 'Anuric despite euvolemia; potassium 6.4 mmol/L. Nephrology will place a dialysis catheter. Platelets 22 ×10⁹/L, hemoglobin 6.1 g/dL. No bleeding.',
        question: {
          prompt: 'What do you transfuse?',
          options: [
            { text: 'Nothing; transfusion harms in HUS', why: 'Red cells are given for symptomatic or very low hemoglobin, and platelets can be given for a necessary procedure.' },
            { text: 'Red cells now; platelets just before the catheter insertion', correct: true, why: 'Platelets are otherwise avoided in HUS, but a procedure with a count of 22 is a reason to give them.' },
            { text: 'Platelets to keep >50 ×10⁹/L for the whole admission', why: 'Routine platelet transfusion is avoided in HUS.' },
          ],
        },
        after: 'He needs dialysis for 9 days, then recovers kidney function.',
      },
      {
        label: 'Day 3',
        text: 'The family has read about eculizumab and asks whether he should get it. He has no neurologic signs.',
        question: {
          prompt: 'What does the evidence show?',
          options: [
            { text: 'Eculizumab shortens dialysis and should be given to every child', why: 'The 2023 randomized trial in 100 children did not shorten dialysis.' },
            { text: 'Not routine: the trial showed no acute benefit, only fewer kidney sequelae at 1 year (a secondary finding)', correct: true, why: 'Garnier 2023. Some centres use it for severe neurologic involvement.' },
            { text: 'Plasma exchange instead', why: 'Plasma exchange has no proven benefit in pediatric STEC-HUS.' },
          ],
        },
      },
      {
        label: 'Discharge',
        text: 'Creatinine 0.5 mg/dL, platelets normal, blood pressure normal.',
        question: {
          prompt: 'What follow-up is needed?',
          options: [
            { text: 'None; he has recovered', why: 'About a quarter of survivors have long-term kidney sequelae.' },
            { text: 'Yearly blood pressure, urine protein and creatinine for at least 5 years', correct: true, why: 'Longer if any is abnormal. Children who needed dialysis are at higher risk.' },
            { text: 'Kidney biopsy at 3 months', why: 'Not needed after full recovery.' },
          ],
        },
      },
    ],
    takeaways: [
      'Give isotonic fluid to a dry child with STEC-HUS; restrict only if overloaded.',
      'No antibiotics, antimotility drugs or NSAIDs during suspected STEC infection.',
      'Platelets only for bleeding or a procedure.',
      'Eculizumab and plasma exchange are not routine in pediatric STEC-HUS.',
      'Follow kidney function and blood pressure for years.',
    ],
    refs: ['ardissino2016', 'wong2000', 'freedman2016', 'garnier2023'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-ahus-postpartum',
    title: 'Kidneys failing after delivery',
    topic: 'Complement-mediated HUS',
    patient: 'Pregnancy',
    lessonId: 'hus',
    summary: 'A 31-year-old, three days after a cesarean delivery for preeclampsia.',
    steps: [
      {
        label: 'Postpartum day 3',
        text: 'Delivered by cesarean for preeclampsia. Her platelets and creatinine have worsened every day since delivery. Blood pressure 158/96. No diarrhea.',
        labs: [
          { name: 'Platelets', value: '58 ×10⁹/L (82 at delivery)', flag: 'L' },
          { name: 'Hemoglobin', value: '7.9 g/dL', flag: 'L' },
          { name: 'LDH', value: '980 U/L', flag: 'H' },
          { name: 'Haptoglobin', value: '<10 mg/dL', flag: 'L' },
          { name: 'Creatinine', value: '4.1 mg/dL (362 µmol/L)', flag: 'H' },
          { name: 'AST / ALT', value: '42 / 38 U/L' },
          { name: 'Smear', value: 'Schistocytes present' },
          { name: 'ADAMTS13 activity', value: '46%' },
          { name: 'C3', value: 'Normal' },
        ],
        question: {
          prompt: 'What is the leading diagnosis?',
          options: [
            { text: 'HELLP: it will settle with time', why: 'HELLP usually improves within a few days of delivery. Worsening kidney injury after delivery should change your thinking.' },
            { text: 'TTP', why: 'ADAMTS13 activity of 46% makes TTP very unlikely.' },
            { text: 'Complement-mediated (atypical) HUS triggered by pregnancy', correct: true, why: 'A worsening TMA with severe kidney injury after delivery, ADAMTS13 >10% and no diarrhea. A normal C3 does not exclude it.' },
          ],
        },
      },
      {
        label: 'Treatment',
        text: 'Hematology and nephrology agree on a complement inhibitor. Complement genetics and anti-factor H antibodies are sent; results will take weeks.',
        question: {
          prompt: 'How do you start?',
          options: [
            { text: 'Wait for genetics to confirm the diagnosis', why: 'Delay costs kidney function, and no variant is found in a large minority of patients anyway.' },
            { text: 'Eculizumab or ravulizumab now, with meningococcal vaccination and antibiotic prophylaxis', correct: true, why: 'Complement blockade raises meningococcal risk many-fold. Vaccinate (ACWY and B) and give antibiotics until protected; do not delay the drug for the vaccine.' },
            { text: 'Plasma exchange for 6 weeks first', why: 'Plasma exchange is a bridge where a complement inhibitor is not immediately available, not a substitute.' },
          ],
        },
        after: 'Her platelets normalise within a week; she comes off dialysis at week 3.',
      },
      {
        label: 'Month 9',
        text: 'Genetic testing shows a pathogenic CFH variant. She asks whether she can stop treatment.',
        question: {
          prompt: 'What is the most accurate answer?',
          options: [
            { text: 'Stop now; the trigger has passed', why: 'Pathogenic CFH variants carry a high relapse risk after stopping.' },
            { text: 'Stopping can be considered case by case, but her CFH variant means a high relapse risk; if stopped, monitor closely and restart early', correct: true, why: 'KDIGO 2017 supports individual decisions guided by genetics and kidney recovery.' },
            { text: 'Treatment is always lifelong', why: 'Some patients, especially without a pathogenic variant, can stop with close monitoring.' },
          ],
        },
      },
    ],
    takeaways: [
      'A postpartum TMA that worsens after delivery is not HELLP until proven otherwise.',
      'ADAMTS13 >10% and no diarrhea with severe kidney injury: complement-mediated HUS.',
      'A normal C3 does not exclude it.',
      'Start a complement inhibitor without waiting for genetics; protect against meningococcus.',
    ],
    refs: ['kdigoAhus2017', 'isthTtpDx2020'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-sepsis-dic',
    title: 'Septic shock and a falling count',
    topic: 'Sepsis-induced coagulopathy and DIC',
    patient: 'Adult',
    lessonId: 'dic',
    summary: 'A 58-year-old with pneumonia and hypotension.',
    steps: [
      {
        label: 'Emergency department',
        text: 'Fever, cough and confusion. Blood pressure 82/48 after 1 L of fluid, heart rate 124, respiratory rate 28, SpO₂ 89% on air. Lactate 4.6 mmol/L.',
        question: {
          prompt: 'Which statement about screening and first-hour care is correct?',
          options: [
            { text: 'A qSOFA of 3 rules sepsis in, and a qSOFA below 2 rules it out', why: 'Surviving Sepsis 2021 recommends against qSOFA alone as a screening tool; it misses many patients.' },
            { text: 'Antibiotics within 1 hour of recognising probable septic shock, balanced crystalloid, and norepinephrine for a mean arterial pressure of 65', correct: true, why: 'Core Surviving Sepsis 2021 recommendations for septic shock.' },
            { text: 'Wait for the CT scan before antibiotics to find the source', why: 'Antibiotics should not be delayed for imaging in septic shock.' },
          ],
        },
        after: 'She is admitted to the ICU on norepinephrine. Blood cultures grow Streptococcus pneumoniae.',
      },
      {
        label: 'ICU day 2',
        text: 'Still on norepinephrine; FiO₂ 0.5. Platelets have fallen from 210. Not bleeding. On prophylactic heparin since admission, with no heparin before this admission.',
        labs: [
          { name: 'Platelets', value: '92 ×10⁹/L', flag: 'L' },
          { name: 'INR', value: '1.5', flag: 'H' },
          { name: 'PT', value: '15.9 s (upper limit 13.5 s)', flag: 'H' },
          { name: 'Fibrinogen', value: '210 mg/dL (2.1 g/L)' },
          { name: 'D-dimer', value: '9× upper limit', flag: 'H' },
          { name: 'SOFA, 4 items', value: '≥2' },
        ],
        question: {
          prompt: 'Score her with ISTH 2025 overt DIC and SIC.',
          options: [
            { text: 'Overt DIC 7 and SIC 6', why: 'PT prolongation is 2.4 s (0 points), and fibrinogen is above 1 g/L (0 points).' },
            { text: 'Overt DIC 4 (not overt) and SIC 6 (positive): early-phase coagulopathy', correct: true, why: 'Overt: platelets 50–<100 = 1, D-dimer >7× = 3, PT <3 s = 0, fibrinogen ≥1 g/L = 0. SIC: platelets <100 = 2, INR >1.4 = 2, SOFA ≥2 = 2.' },
            { text: 'Neither applies because fibrinogen is normal', why: 'Fibrinogen is an acute-phase reactant and is often normal in sepsis-related DIC.' },
          ],
        },
      },
      {
        label: 'Same day',
        text: 'The night team asks whether to give plasma for the INR, and whether this could be HIT.',
        question: {
          prompt: 'What do you advise?',
          options: [
            { text: 'Plasma to bring the INR below 1.3, and stop heparin', why: 'Correcting numbers in a non-bleeding patient adds volume and transfusion risk without benefit.' },
            { text: 'No plasma or platelets; continue prophylactic heparin; treat the infection; repeat counts in 12–24 hours', correct: true, why: 'Transfuse for bleeding or a procedure. Non-bleeding patients with DIC need standard VTE prophylaxis.' },
            { text: 'Send a HIT test', why: '4Ts: fall 56% with nadir ≥20 (2), day 2 with no prior exposure (0), no thrombosis (0), sepsis explains it (0). Total 2, low: do not test.' },
          ],
        },
      },
      {
        label: 'ICU day 3',
        text: 'She needs a central line in the internal jugular vein. Platelets 38 ×10⁹/L, fibrinogen 1.1 g/L, INR 1.7. Oozing from the arterial line site.',
        question: {
          prompt: 'What do you give?',
          options: [
            { text: 'Nothing: transfusion feeds DIC', why: 'That concern is not supported, and she is bleeding and needs a procedure.' },
            { text: 'Platelets to keep >50, and fibrinogen concentrate or cryoprecipitate for fibrinogen <1.5 g/L; plasma if bleeding continues with a prolonged PT', correct: true, why: 'ISTH harmonized guidance for bleeding DIC. Hold heparin prophylaxis while she is bleeding.' },
            { text: 'Tranexamic acid', why: 'Sepsis DIC is the thrombotic, fibrinolysis-suppressed type. Antifibrinolytics are avoided.' },
          ],
        },
        after: 'With antibiotics, platelets recover to 160 by day 8.',
      },
    ],
    takeaways: [
      'Use SIC to catch sepsis coagulopathy before it becomes overt DIC.',
      'A normal fibrinogen does not rule out DIC in sepsis.',
      'Transfuse for bleeding or procedures, not for numbers.',
      'Score PT prolongation in seconds and fibrinogen in g/L. A unit error changes the score.',
      'Thrombocytopenia on day 2 of a first heparin course is not HIT.',
    ],
    refs: ['ssc2021', 'isthDic2025', 'sic2019', 'wada2013', 'ashHit2018'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-child-itp',
    title: 'A well child covered in petechiae',
    topic: 'Newly diagnosed ITP in a child',
    patient: 'Child',
    lessonId: 'itp',
    summary: 'A 3-year-old with sudden bruising two weeks after a cold.',
    steps: [
      {
        label: 'Pediatric clinic',
        text: 'Bruises and petechiae appeared over 2 days. He is playful. No nosebleeds, no gum or urine bleeding, no bone pain, no weight loss. No lymph nodes or spleen felt.',
        labs: [
          { name: 'Platelets', value: '7 ×10⁹/L', flag: 'L' },
          { name: 'Hemoglobin', value: '12.1 g/dL' },
          { name: 'White cells', value: '8.2 ×10⁹/L, normal differential' },
          { name: 'Smear', value: 'Large platelets, no blasts, no schistocytes' },
        ],
        question: {
          prompt: 'Which feature would make you look for another diagnosis before calling this ITP?',
          options: [
            { text: 'Large platelets on the smear', why: 'Large platelets fit ITP (young platelets).' },
            { text: 'A recent viral illness', why: 'This is the classic history.' },
            { text: 'Bone pain, other abnormal cell lines, or a big spleen', correct: true, why: 'These suggest leukemia or another marrow process and justify a bone marrow examination.' },
          ],
        },
      },
      {
        label: 'Plan',
        text: 'The parents are frightened by the number 7.',
        question: {
          prompt: 'What does ASH 2019 suggest?',
          options: [
            { text: 'Admit for IVIG because the count is below 10', why: 'Treatment depends on bleeding, not the count.' },
            { text: 'Observation as an outpatient, with clear advice on when to return', correct: true, why: 'Conditional recommendation for children with no or skin-only bleeding. Serious bleeding is rare, and treatment does not change long-term outcome.' },
            { text: 'Prednisone for 4 weeks', why: 'If steroids are needed, ASH suggests 7 days or less.' },
          ],
        },
        after: 'They go home with written advice: return for a nosebleed over 15 minutes, blood in urine or stool, vomiting, headache or drowsiness; avoid ibuprofen and contact sports.',
      },
      {
        label: 'Day 5',
        text: 'A 25-minute nosebleed that stopped with pressure. Platelets 5 ×10⁹/L. Hemoglobin stable.',
        question: {
          prompt: 'What is the reasonable step now?',
          options: [
            { text: 'Platelet transfusion', why: 'Transfused platelets are destroyed quickly; transfusion is kept for life-threatening bleeding.' },
            { text: 'A short course of corticosteroids, or IVIG if a fast rise is needed', correct: true, why: 'For non-life-threatening mucosal bleeding, ASH suggests corticosteroids for 7 days or less over IVIG; IVIG when a rapid rise matters.' },
            { text: 'Splenectomy', why: 'Never in newly diagnosed childhood ITP.' },
          ],
        },
      },
      {
        label: '5 months later',
        text: 'Platelets 28 ×10⁹/L, occasional bruising, no mucosal bleeding. He is in daycare and doing well.',
        question: {
          prompt: 'How do you describe and manage this?',
          options: [
            { text: 'Refractory ITP: start a second-line drug', why: '3–12 months is persistent ITP, not refractory.' },
            { text: 'Persistent ITP: keep observing while bleeding is minor; if treatment becomes necessary, ASH 2019 suggests a TPO receptor agonist over rituximab or splenectomy', correct: true, why: 'Many children still remit in the first year.' },
            { text: 'Chronic ITP: refer for splenectomy', why: 'Chronic means more than 12 months, and splenectomy is deferred where possible.' },
          ],
        },
      },
    ],
    takeaways: [
      'Treat bleeding, not numbers. Observe a well child with skin-only bleeding.',
      'Red flags that point away from ITP: bone pain, other cytopenias, organomegaly.',
      'If treatment is needed: steroids for 7 days or less, IVIG for a rapid rise.',
      'Newly diagnosed <3 months, persistent 3–12 months, chronic >12 months.',
    ],
    refs: ['ashItp2019', 'icrItp2019'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-adult-itp',
    title: 'Gum bleeding in a teacher',
    topic: 'ITP in an adult',
    patient: 'Adult',
    lessonId: 'itp',
    summary: 'A 41-year-old with petechiae and gum bleeding for 3 days.',
    steps: [
      {
        label: 'Clinic',
        text: 'Gum bleeding when brushing, and petechiae. No other symptoms, no new drugs, no alcohol excess. Examination otherwise normal.',
        labs: [
          { name: 'Platelets', value: '9 ×10⁹/L', flag: 'L' },
          { name: 'Hemoglobin', value: '13.4 g/dL' },
          { name: 'White cells', value: 'Normal' },
          { name: 'Smear', value: 'Few large platelets; no clumping or schistocytes' },
        ],
        question: {
          prompt: 'Which tests belong in the baseline workup of adult ITP?',
          options: [
            { text: 'Bone marrow biopsy for everyone', why: 'Not needed when the features are typical.' },
            { text: 'HIV, hepatitis B and C, blood group, DAT and immunoglobulins', correct: true, why: 'International consensus baseline tests; viral causes change treatment, and hepatitis B status matters before rituximab.' },
            { text: 'Antiplatelet antibody testing', why: 'Low sensitivity; it does not change management.' },
          ],
        },
      },
      {
        label: 'Treatment',
        text: 'No other cause is found. She has mucosal bleeding but nothing serious.',
        question: {
          prompt: 'What does ASH 2026 suggest as initial treatment where the options are available?',
          options: [
            { text: 'Dexamethasone or prednisone alone', why: 'Steroids alone are the fallback when combinations are not available or suitable.' },
            { text: 'Corticosteroids combined with rituximab or a TPO receptor agonist', correct: true, why: 'Conditional recommendation (low certainty): combinations give more durable responses than steroids alone.' },
            { text: 'Splenectomy', why: 'Delay at least 12 months from diagnosis.' },
          ],
        },
      },
      {
        label: '8 weeks later',
        text: 'The steroid was tapered off; platelets have fallen to 18 ×10⁹/L with new bruising.',
        question: {
          prompt: 'What is the next step?',
          options: [
            { text: 'Restart prednisone for 6 months', why: 'Prolonged steroids cause harm without durable benefit (limit to about 6 weeks).' },
            { text: 'A TPO receptor agonist (strong recommendation), or rituximab', correct: true, why: 'ASH 2026 gives TPO receptor agonists a strong recommendation as second-line therapy; rituximab is a conditional alternative.' },
            { text: 'Weekly platelet transfusion', why: 'Transfusion is for life-threatening bleeding, usually with IVIG and steroids.' },
          ],
        },
      },
    ],
    takeaways: [
      'Exclude secondary causes: HIV, hepatitis C, drugs, lymphoproliferative disease.',
      'Limit corticosteroids to about 6 weeks in adults.',
      'ASH 2026: combinations up front where available; TPO receptor agonists strongly recommended second line.',
    ],
    refs: ['ashItp2026', 'icrItp2019'],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'case-hit-cardiac',
    title: 'A second fall after heart surgery',
    topic: 'HIT',
    patient: 'Adult',
    lessonId: 'hit',
    summary: 'A 67-year-old after coronary bypass surgery.',
    steps: [
      {
        label: 'Day 1 to day 4',
        text: 'Platelets were 230 before surgery (full-dose heparin on bypass), fell to 110 on day 1, and rose to 175 by day 4. He is on subcutaneous heparin prophylaxis.',
        question: {
          prompt: 'How do you interpret the day 1 fall?',
          options: [
            { text: 'Early HIT', why: 'A fall within 1–3 days of bypass is expected from dilution and consumption on the circuit.' },
            { text: 'Expected after cardiopulmonary bypass; no HIT testing', correct: true, why: 'The early fall and recovery is the usual pattern.' },
            { text: 'DIC', why: 'An isolated fall with recovery after bypass does not suggest DIC.' },
          ],
        },
      },
      {
        label: 'Day 7',
        text: 'Platelets 82 ×10⁹/L. His left leg is swollen. Infection markers are falling; no new drugs.',
        question: {
          prompt: 'How do you read this?',
          options: [
            { text: 'Same as day 1; no action', why: 'A second fall after recovery, from day 5 onward, is the typical two-phase pattern of HIT after cardiac surgery.' },
            { text: 'High suspicion of HIT: stop all heparin, start a non-heparin anticoagulant at treatment dose, send an immunoassay, scan both legs', correct: true, why: 'A fall from the post-recovery peak with a new thrombosis on day 7. ASH 2018: treat while testing, and screen for DVT with bilateral compression ultrasound.' },
            { text: 'Switch to enoxaparin', why: 'Low-molecular-weight heparin cross-reacts with HIT antibodies.' },
          ],
        },
        after: 'Ultrasound shows a left femoral DVT. Argatroban is started and heparin flushes are removed from every line. The PF4 ELISA is strongly positive, and the serotonin release assay is positive.',
      },
      {
        label: 'Day 12',
        text: 'Platelets 168 ×10⁹/L. He is stable and discharge is being planned.',
        question: {
          prompt: 'What anticoagulation plan fits?',
          options: [
            { text: 'Stop anticoagulation now that platelets have recovered', why: 'HIT with thrombosis is treated for typically 3–6 months.' },
            { text: 'A DOAC (or warfarin with overlap) for at least 3 months; record HIT as an allergy', correct: true, why: 'Warfarin is started only after platelet recovery and overlapped with a parenteral drug; a DOAC is an option in stable patients.' },
            { text: 'Restart heparin prophylaxis at home', why: 'Heparin is avoided after HIT; any future re-exposure needs specialist planning.' },
          ],
        },
      },
    ],
    takeaways: [
      'After bypass, an early fall is expected. A second fall from day 5 onward is HIT until proven otherwise.',
      'Intermediate or high suspicion: stop all heparin and start a non-heparin anticoagulant, then test.',
      'Look for silent DVT with bilateral leg ultrasound.',
      'No warfarin until platelets recover.',
    ],
    refs: ['ashHit2018', 'lo2006', 'cuker2012'],
  },
];
