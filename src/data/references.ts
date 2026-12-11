// Every reference below was checked against PubMed (title, journal, volume, pages, DOI).
// Last evidence review: December 2026.

export type RefTopic = 'TTP' | 'HUS' | 'DIC' | 'ITP' | 'HIT' | 'General';

export interface Ref {
  id: string;
  short: string;
  citation: string;
  doi?: string;
  pmid?: string;
  year: number;
  topic: RefTopic;
  note: string;
}

export const REVIEW_DATE = 'December 2026';

export const refs = {
  isthTtpDx2020: {
    id: 'isthTtpDx2020',
    short: 'ISTH TTP diagnosis 2020',
    citation:
      'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2486-2495.',
    doi: '10.1111/jth.15006',
    pmid: '32914582',
    year: 2020,
    topic: 'TTP',
    note: 'Pretest probability (PLASMIC/French) + ADAMTS13: <10% confirms, ≥20% argues against, 10–20% equivocal (clinical judgment). Table 1 gives the PLASMIC and French risk bands.',
  },
  isthTtpTx2020: {
    id: 'isthTtpTx2020',
    short: 'ISTH TTP treatment 2020',
    citation:
      'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496-2502.',
    doi: '10.1111/jth.15010',
    pmid: '32914526',
    year: 2020,
    topic: 'TTP',
    note: 'iTTP: plasma exchange + corticosteroids (strong); add rituximab and caplacizumab (conditional) for first episode and relapse.',
  },
  isthTtp2025: {
    id: 'isthTtp2025',
    short: 'ISTH TTP focused update 2025',
    citation:
      'Zheng XL, Al-Housni Z, Cataland SR, et al. 2025 focused update of the 2020 ISTH guidelines for management of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2025;23(11):3711-3732.',
    doi: '10.1016/j.jtha.2025.06.002',
    pmid: '40533296',
    year: 2025,
    topic: 'TTP',
    note: 'cTTP: recombinant ADAMTS13 prophylaxis preferred over plasma (strong). iTTP recommendations unchanged.',
  },
  plasmic2017: {
    id: 'plasmic2017',
    short: 'PLASMIC score 2017',
    citation:
      'Bendapudi PK, Hurwitz S, Fry A, et al. Derivation and external validation of the PLASMIC score for rapid assessment of adults with thrombotic microangiopathies. Lancet Haematol. 2017;4(4):e157-e164.',
    doi: '10.1016/S2352-3026(17)30026-1',
    pmid: '28259520',
    year: 2017,
    topic: 'TTP',
    note: 'Adults only. Predicts severe ADAMTS13 deficiency (≤10%). Risk by score, as tabulated in ISTH 2020: 0–4, 0–4%; 5, 5–24%; 6–7, 62–82%.',
  },
  french2010: {
    id: 'french2010',
    short: 'French TMA score 2010',
    citation:
      'Coppo P, Schwarzinger M, Buffet M, et al. Predictive features of severe acquired ADAMTS13 deficiency in idiopathic thrombotic microangiopathies: the French TMA reference center experience. PLoS One. 2010;5(4):e10208.',
    doi: '10.1371/journal.pone.0010208',
    pmid: '20436664',
    year: 2010,
    topic: 'TTP',
    note: 'Platelets <30, creatinine ≤2.26 mg/dL (200 µmol/L), positive ANA.',
  },
  hercules2019: {
    id: 'hercules2019',
    short: 'HERCULES (caplacizumab) 2019',
    citation:
      'Scully M, Cataland SR, Peyvandi F, et al. Caplacizumab treatment for acquired thrombotic thrombocytopenic purpura. N Engl J Med. 2019;380(4):335-346.',
    doi: '10.1056/NEJMoa1806311',
    pmid: '30625070',
    year: 2019,
    topic: 'TTP',
    note: 'Faster platelet recovery and fewer TTP-related deaths, recurrences or major thromboembolic events; more mucocutaneous bleeding.',
  },
  radamts13_2024: {
    id: 'radamts13_2024',
    short: 'Recombinant ADAMTS13 in cTTP 2024',
    citation:
      'Scully M, Antun A, Cataland SR, et al. Recombinant ADAMTS13 in congenital thrombotic thrombocytopenic purpura. N Engl J Med. 2024;390(17):1584-1596.',
    doi: '10.1056/NEJMoa2314793',
    pmid: '38692292',
    year: 2024,
    topic: 'TTP',
    note: 'Prophylaxis raised ADAMTS13 to ~100% with fewer adverse events than plasma.',
  },
  kdigoAhus2017: {
    id: 'kdigoAhus2017',
    short: 'KDIGO aHUS/C3G 2017',
    citation:
      'Goodship THJ, Cook HT, Fakhouri F, et al. Atypical hemolytic uremic syndrome and C3 glomerulopathy: conclusions from a KDIGO Controversies Conference. Kidney Int. 2017;91(3):539-551.',
    doi: '10.1016/j.kint.2016.10.005',
    pmid: '27989322',
    year: 2017,
    topic: 'HUS',
    note: 'Complement inhibition is first-line for aHUS; normal C3 does not exclude it.',
  },
  hasInternational2016: {
    id: 'hasInternational2016',
    short: 'HUS International aHUS consensus 2016',
    citation:
      'Loirat C, Fakhouri F, Ariceta G, et al. An international consensus approach to the management of atypical hemolytic uremic syndrome in children. Pediatr Nephrol. 2016;31(1):15-39.',
    doi: '10.1007/s00467-015-3076-8',
    pmid: '25859752',
    year: 2016,
    topic: 'HUS',
    note: 'Children: start eculizumab early; check anti-factor H antibodies; meningococcal vaccination and prophylaxis.',
  },
  freedman2016: {
    id: 'freedman2016',
    short: 'Antibiotics and STEC-HUS meta-analysis 2016',
    citation:
      'Freedman SB, Xie J, Neufeld MS, et al. Shiga toxin-producing Escherichia coli infection, antibiotics, and risk of developing hemolytic uremic syndrome: a meta-analysis. Clin Infect Dis. 2016;62(10):1251-1258.',
    doi: '10.1093/cid/ciw099',
    pmid: '26917812',
    year: 2016,
    topic: 'HUS',
    note: 'All studies: OR 1.33 (0.89–1.99). Low risk-of-bias studies: OR 2.24 (1.45–3.46). Antibiotics not recommended.',
  },
  wong2000: {
    id: 'wong2000',
    short: 'Antibiotics and HUS in children 2000',
    citation:
      'Wong CS, Jelacic S, Habeeb RL, Watkins SL, Tarr PI. The risk of the hemolytic-uremic syndrome after antibiotic treatment of Escherichia coli O157:H7 infections. N Engl J Med. 2000;342(26):1930-1936.',
    doi: '10.1056/NEJM200006293422601',
    pmid: '10874060',
    year: 2000,
    topic: 'HUS',
    note: 'Prospective cohort: antibiotic exposure associated with higher HUS risk in children with O157:H7.',
  },
  ardissino2016: {
    id: 'ardissino2016',
    short: 'Early volume expansion in STEC-HUS 2016',
    citation:
      'Ardissino G, Tel F, Possenti I, et al. Early volume expansion and outcomes of hemolytic uremic syndrome. Pediatrics. 2016;137(1):e20152153.',
    doi: '10.1542/peds.2015-2153',
    pmid: '26644486',
    year: 2016,
    topic: 'HUS',
    note: 'Historical-control study: dialysis 26% vs 58%, fewer long-term sequelae. Low-certainty but practice-changing.',
  },
  garnier2023: {
    id: 'garnier2023',
    short: 'Eculizumab RCT in pediatric STEC-HUS 2023',
    citation:
      'Garnier A, Brochard K, Kwon T, et al. Efficacy and safety of eculizumab in pediatric patients affected by Shiga toxin-related hemolytic and uremic syndrome: a randomized, placebo-controlled trial. J Am Soc Nephrol. 2023;34(9):1561-1573.',
    doi: '10.1681/ASN.0000000000000182',
    pmid: '37303085',
    year: 2023,
    topic: 'HUS',
    note: 'No acute benefit (dialysis <48 h 38% vs 48%); fewer renal sequelae at 1 year (43% vs 64%). Not routine.',
  },
  isthDic2025: {
    id: 'isthDic2025',
    short: 'ISTH DIC definition and score 2025',
    citation:
      'Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. J Thromb Haemost. 2025;23(7):2356-2362.',
    doi: '10.1016/j.jtha.2025.03.038',
    pmid: '40216223',
    year: 2025,
    topic: 'DIC',
    note: 'New definition, early (SIC-type) vs overt phase, D-dimer scored as multiples of the upper limit of normal.',
  },
  isthDic2025review: {
    id: 'isthDic2025review',
    short: 'ISTH DIC 2025 explained',
    citation:
      'Iba T, Maier CL, Scarlatescu E, Levy JH. Introducing the new definition and diagnostic criteria of disseminated intravascular coagulation released by the ISTH. Semin Thromb Hemost. 2026;52(1):10-17.',
    doi: '10.1055/a-2675-6068',
    pmid: '40829630',
    year: 2026,
    topic: 'DIC',
    note: 'Worked explanation of the 2025 criteria.',
  },
  taylor2001: {
    id: 'taylor2001',
    short: 'ISTH overt DIC score 2001',
    citation:
      'Taylor FB Jr, Toh CH, Hoots WK, Wada H, Levi M. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation. Thromb Haemost. 2001;86(5):1327-1330.',
    pmid: '11816725',
    year: 2001,
    topic: 'DIC',
    note: 'Original overt DIC score (fibrin marker graded as no/moderate/strong increase).',
  },
  sic2019: {
    id: 'sic2019',
    short: 'Sepsis-induced coagulopathy (SIC) 2019',
    citation:
      'Iba T, Levy JH, Warkentin TE, et al. Diagnosis and management of sepsis-induced coagulopathy and disseminated intravascular coagulation. J Thromb Haemost. 2019;17(11):1989-1994.',
    doi: '10.1111/jth.14578',
    pmid: '31410983',
    year: 2019,
    topic: 'DIC',
    note: 'SIC score ≥4 identifies early sepsis coagulopathy.',
  },
  wada2013: {
    id: 'wada2013',
    short: 'ISTH harmonized DIC guidance 2013',
    citation:
      'Wada H, Thachil J, Di Nisio M, et al. Guidance for diagnosis and treatment of DIC from harmonization of the recommendations from three guidelines. J Thromb Haemost. 2013;11(4):761-767.',
    doi: '10.1111/jth.12155',
    pmid: '23379279',
    year: 2013,
    topic: 'DIC',
    note: 'Transfuse for bleeding or procedures, not for numbers alone.',
  },
  ssc2021: {
    id: 'ssc2021',
    short: 'Surviving Sepsis Campaign 2021',
    citation:
      'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181-1247.',
    doi: '10.1007/s00134-021-06506-y',
    pmid: '34599691',
    year: 2021,
    topic: 'General',
    note: 'Recommends against qSOFA alone as a screening tool; antibiotics within 1 hour in shock.',
  },
  ashItp2026: {
    id: 'ashItp2026',
    short: 'ASH ITP 2026 (adults)',
    citation:
      'Cuker A, Terrell DR, Sowdagar H, et al. American Society of Hematology 2026 guidelines for immune thrombocytopenia: initial and second-line therapy for adults. Blood Adv. 2026;10(20):7076-7097.',
    doi: '10.1182/bloodadvances.2026021269',
    pmid: '42617047',
    year: 2026,
    topic: 'ITP',
    note: 'Initial: rituximab or TPO-RA added to corticosteroids (conditional). After steroid failure: TPO-RA (strong) or rituximab (conditional).',
  },
  ashItp2019: {
    id: 'ashItp2019',
    short: 'ASH ITP 2019',
    citation:
      'Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829-3866.',
    doi: '10.1182/bloodadvances.2019000966',
    pmid: '31794604',
    year: 2019,
    topic: 'ITP',
    note: 'Still current for children: observe no or skin-only bleeding regardless of count; if treating, corticosteroids for 7 days or less (strong). Adults: steroids 6 weeks or less including taper.',
  },
  icrItp2019: {
    id: 'icrItp2019',
    short: 'International consensus report ITP 2019',
    citation:
      'Provan D, Arnold DM, Bussel JB, et al. Updated international consensus report on the investigation and management of primary immune thrombocytopenia. Blood Adv. 2019;3(22):3780-3817.',
    doi: '10.1182/bloodadvances.2019000812',
    pmid: '31770441',
    year: 2019,
    topic: 'ITP',
    note: 'Diagnosis of exclusion; phases: newly diagnosed (<3 mo), persistent (3–12 mo), chronic (>12 mo).',
  },
  ashHit2018: {
    id: 'ashHit2018',
    short: 'ASH HIT 2018',
    citation:
      'Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. Blood Adv. 2018;2(22):3360-3392.',
    doi: '10.1182/bloodadvances.2018024489',
    pmid: '30482768',
    year: 2018,
    topic: 'HIT',
    note: 'Use 4Ts. Low: no testing or treatment. Intermediate/high: stop all heparin, start a non-heparin anticoagulant, then test. Isolated HIT: anticoagulate at least until platelet recovery, not 3 months or more.',
  },
  lo2006: {
    id: 'lo2006',
    short: '4Ts score 2006',
    citation:
      "Lo GK, Juhl D, Warkentin TE, et al. Evaluation of pretest clinical score (4 T's) for the diagnosis of heparin-induced thrombocytopenia in two clinical settings. J Thromb Haemost. 2006;4(4):759-765.",
    doi: '10.1111/j.1538-7836.2006.01787.x',
    pmid: '16634744',
    year: 2006,
    topic: 'HIT',
    note: 'Validation of the 4Ts pretest score.',
  },
  cuker2012: {
    id: 'cuker2012',
    short: '4Ts meta-analysis 2012',
    citation:
      'Cuker A, Gimotty PA, Crowther MA, Warkentin TE. Predictive value of the 4Ts scoring system for heparin-induced thrombocytopenia: a systematic review and meta-analysis. Blood. 2012;120(20):4160-4167.',
    doi: '10.1182/blood-2012-07-443051',
    pmid: '22990018',
    year: 2012,
    topic: 'HIT',
    note: 'Low score NPV 0.998. Positive predictive value: intermediate 0.14, high 0.64.',
  },
  planet2_2019: {
    id: 'planet2_2019',
    short: 'PlaNeT-2 neonatal platelet thresholds 2019',
    citation:
      'Curley A, Stanworth SJ, Willoughby K, et al. Randomized trial of platelet-transfusion thresholds in neonates. N Engl J Med. 2019;380(3):242-251.',
    doi: '10.1056/NEJMoa1807320',
    pmid: '30387697',
    year: 2019,
    topic: 'General',
    note: 'Preterm infants: threshold 50 vs 25 ×10⁹/L increased death or major bleeding (26% vs 19%).',
  },
  vitt2021: {
    id: 'vitt2021',
    short: 'VITT 2021',
    citation:
      'Greinacher A, Thiele T, Warkentin TE, Weisser K, Kyrle PA, Eichinger S. Thrombotic thrombocytopenia after ChAdOx1 nCov-19 vaccination. N Engl J Med. 2021;384(22):2092-2101.',
    doi: '10.1056/NEJMoa2104840',
    pmid: '33835769',
    year: 2021,
    topic: 'HIT',
    note: 'Anti-PF4 disorder without heparin: detected by ELISA, missed by rapid immunoassays.',
  },
  icsh2021: {
    id: 'icsh2021',
    short: 'ICSH schistocytes 2021',
    citation:
      "Zini G, d'Onofrio G, Erber WN, et al. 2021 update of the 2012 ICSH Recommendations for identification, diagnostic value, and quantitation of schistocytes: impact and revisions. Int J Lab Hematol. 2021;43(6):1264-1271.",
    doi: '10.1111/ijlh.13682',
    pmid: '34431220',
    year: 2021,
    topic: 'General',
    note: 'Reference range ≤1% schistocytes in adults and full-term neonates; >1% is suspicious for TMA; preterm infants normal up to 5%. No automated fragment count (FRC) helps exclude schistocytes.',
  },
  joly2017: {
    id: 'joly2017',
    short: 'TTP review 2017',
    citation:
      'Joly BS, Coppo P, Veyradier A. Thrombotic thrombocytopenic purpura. Blood. 2017;129(21):2836-2846.',
    doi: '10.1182/blood-2016-10-709857',
    pmid: '28416507',
    year: 2017,
    topic: 'TTP',
    note: 'Severe ADAMTS13 deficiency, usually autoantibody-mediated, leaves ultra-large VWF uncleaved; platelet-rich microthrombi cause organ ischemia.',
  },
  greinacher2015: {
    id: 'greinacher2015',
    short: 'HIT clinical review 2015',
    citation: 'Greinacher A. Clinical practice. Heparin-induced thrombocytopenia. N Engl J Med. 2015;373(3):252-261.',
    doi: '10.1056/NEJMcp1411910',
    pmid: '26176382',
    year: 2015,
    topic: 'HIT',
    note: 'IgG against PF4–heparin complexes activates platelets through FcγRIIa, causing thrombin generation and thrombosis.',
  },
  lilloLeLouet2004: {
    id: 'lilloLeLouet2004',
    short: 'HIT after bypass 2004',
    citation:
      'Lillo-Le Louët A, Boutouyrie P, Alhenc-Gelas M, et al. Diagnostic score for heparin-induced thrombocytopenia after cardiopulmonary bypass. J Thromb Haemost. 2004;2(11):1882-1888.',
    doi: '10.1111/j.1538-7836.2004.00949.x',
    pmid: '15550015',
    year: 2004,
    topic: 'HIT',
    note: 'After bypass, a biphasic platelet course (recovery then a new fall) and a fall starting 5 or more days after surgery were independent predictors of HIT.',
  },
} satisfies Record<string, Ref>;

export type RefId = keyof typeof refs;
export const allRefs: Ref[] = Object.values(refs);
export const getRef = (id: RefId): Ref => refs[id];

export function doiUrl(doi: string) {
  return `https://doi.org/${doi}`;
}
