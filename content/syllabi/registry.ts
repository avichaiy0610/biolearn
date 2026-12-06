/* Our courses → official course codes, for scripts/syllabus-fetch.ts.
   Codes come from each university's catalog (sources in content/universities.ts).
   The fetcher checks the course name the source returns against ours and
   reports mismatches, so a stale code is caught rather than trusted.
   Ben-Gurion: the annual course catalog (bgu4u) — code "205.1.1611".
   Haifa: no course codes needed — the biology department's course-list page
   links a PDF syllabus per course; the "code" is the link's course name. */

export type SyllabusTarget = { courseSlug: string; university: "huji" | "tau" | "technion" | "biu" | "bgu" | "haifa"; code: string };

const t = (university: SyllabusTarget["university"], pairs: [string, string][]): SyllabusTarget[] =>
  pairs.map(([courseSlug, code]) => ({ courseSlug, university, code }));

export const SYLLABUS_TARGETS: SyllabusTarget[] = [
  // HUJI — 5-digit codes (catalog, track 4010)
  ...t("huji", [
    ["huji-organism", "72128"], ["huji-cell-intro", "72153"], ["huji-genetics-intro", "72155"],
    ["huji-ecology-intro", "72107"], ["huji-biochem-cell", "72121"], ["huji-plant-intro", "72334"],
    ["huji-physiology-intro", "72336"], ["huji-micro-intro", "72362"], ["huji-molecular", "72332"],
    ["huji-evolution-intro", "72368"], ["huji-cell-adv", "72373"], ["huji-developmental", "72320"],
    ["huji-biochem-adv", "72339"], ["huji-micro-adv", "72342"], ["huji-neuro-phys", "72343"],
    ["huji-genetics-adv", "72345"], ["huji-plant-adv", "72346"], ["huji-neuro", "72369"],
    ["huji-ecology-adv", "72604"], ["huji-immunology", "72665"], ["huji-bioinformatics", "94510"], ["huji-statistics", "72301"],
    // year 2–3 electives taught in 2025 (catalog track 4010 elective pool; added 2026-12-06, phase B)
    ["huji-human-genetics", "72350"], ["huji-microbial-ecology", "72501"], ["huji-animal-behavior", "72585"], ["huji-neural-behavior", "72625"], ["huji-plants-humans", "72639"], ["huji-plant-development", "72653"], ["huji-eukaryotic-genetics", "72683"], ["huji-clocks", "72756"], ["huji-biostat-adv", "72920"], ["huji-mol-methods", "72940"], ["huji-cancer", "72941"], ["huji-microscopy", "72964"], ["huji-pathogen-cell", "86899"], ["huji-ncrna", "88805"], ["huji-r-stats", "88895"], ["huji-animal-evolution", "90106"], ["huji-evo-devo", "90708"], ["huji-energy-organelles", "93880"], ["huji-animal-cell-mol", "94506"], ["huji-protein-methods", "94674"], ["huji-phage-engineering", "94679"], ["huji-protein-design", "92623"], ["huji-iron", "92848"],
  ]),
  // Technion — 6-digit portal codes (catalog 2025/26 uses 8 digits: 01340020 → 134020)
  ...t("technion", [
    ["technion-biology-1", "134058"], ["technion-evolution", "134133"], ["technion-genetics", "134020"],
    ["technion-biochem-intro", "134019"], ["technion-zoology", "134111"], ["technion-metabolic", "134113"],
    ["technion-molecular", "134082"], ["technion-biostatistics", "134154"], ["technion-plant-physiology", "134040"],
    ["technion-cell", "134128"], ["technion-physiology", "134117"], ["technion-gene-expression", "134119"],
    ["technion-micro-viro", "134121"], ["technion-bioinformatics", "136158"], ["technion-developmental", "134069"],
    ["technion-endocrinology", "134155"], ["technion-immunology", "276413"], ["technion-neurobiology", "134157"],
    ["technion-ecology", "134153"], ["technion-virology", "134039"],
    // year-3 electives (catalog 2025/26, general track)
    ["technion-biophysics", "134156"], ["technion-ubiquitin", "134140"], ["technion-computational", "134141"],
    ["technion-metabolic-disease", "134147"], ["technion-human-genetics", "136088"], ["technion-pathogens", "066418"],
    ["technion-cancer", "134129"], ["technion-stem-cells", "134137"], ["technion-rna", "134151"],
    ["technion-systems", "136037"], ["technion-drugs", "136014"],
  ]),
  // Bar-Ilan — 5-digit codes (2026/27 timetable); syllabi are PDFs on the faculty site
  ...t("biu", [
    ["biu-general-a", "80101"], ["biu-general-b", "80102"], ["biu-cell", "80103"], ["biu-biostatistics", "80150"],
    ["biu-biochem-a", "80201"], ["biu-animal-physiology", "80206"], ["biu-ecology", "80207"], ["biu-genetics", "80208"],
    ["biu-biochem-b", "80202"], ["biu-microbiology", "80203"], ["biu-virology", "80204"], ["biu-immunology", "80210"],
    ["biu-systems-physiology", "80214"], ["biu-plant-physiology", "80223"], ["biu-molecular-a", "80242"],
    ["biu-molecular-b", "80377"], ["biu-cell-function", "80548"], ["biu-bioinformatics", "80513"],
  ]),
  // Ben-Gurion — department.degree.course (shnaton 2025/26 tables)
  ...t("bgu", [
    ["bgu-organisms", "205.1.1821"], ["bgu-cell", "205.1.9011"], ["bgu-plant-sciences", "205.1.1221"],
    ["bgu-microbiology", "205.1.1071"], ["bgu-genetics", "205.1.1611"], ["bgu-ecology", "205.1.3111"],
    ["bgu-molecular", "205.1.3491"], ["bgu-biochem-a", "205.1.9171"], ["bgu-plant-physiology", "205.1.1121"],
    ["bgu-animal-physiology", "205.1.9161"], ["bgu-biochem-b", "205.1.9181"], ["bgu-genetic-engineering", "205.1.9191"],
    ["bgu-evolution", "205.1.3171"], ["bgu-bioinformatics", "205.1.9531"],
    ["bgu-probability", "205.1.1131"], ["bgu-statistics", "205.1.4971"],
    // electives, catalog 2026 tables 3 and 5 (added 2026-12-06, phase B)
    ["bgu-ecology-b", "205.1.3211"], ["bgu-birds", "205.1.9141"], ["bgu-israel-ecosystems", "205.1.9212"],
    ["bgu-behavioral-ecology", "205.1.7112"], ["bgu-plants-humans", "205.1.4561"], ["bgu-plant-natural-products", "205.1.5022"],
    ["bgu-mobile-dna", "205.1.3711"], ["bgu-gene-regulation", "205.1.6111"], ["bgu-applied-genetics", "205.1.7141"],
    ["bgu-proteins-enzymes", "205.1.2381"], ["bgu-toxins", "205.1.9481"], ["bgu-membrane-transport", "205.1.1911"],
    ["bgu-applied-biochem", "205.1.9781"], ["bgu-psychopharmacology", "205.1.7913"], ["bgu-neural-networks", "205.1.7924"],
    ["bgu-intro-neuro", "205.1.1671"], ["bgu-bacterial-genetics", "205.1.1621"], ["bgu-microbial-ecology", "205.2.2123"],
    ["bgu-microbial-ecology-comp", "205.2.2124"], ["bgu-cell-b", "205.1.9012"], ["bgu-immunology", "205.1.2151"],
    ["bgu-endo-development", "205.1.2031"], ["bgu-mammals", "205.1.3041"], ["bgu-plant-world", "205.1.2141"],
    ["bgu-population-ecology", "205.2.1601"], ["bgu-spatial-ecology", "205.2.8031"], ["bgu-symmetry", "205.1.9101"],
    ["bgu-peptides", "369.2.5061"], ["bgu-sensorimotor", "419.1.3000"], ["bgu-applied-bioinformatics", "205.2.9213"],
    ["bgu-epidemic-viruses", "470.2.5056"], ["bgu-microscopy", "369.2.6473"],
  ]),
  // Haifa — course name as linked on the department's course list
  ...t("haifa", [
    ["haifa-cell-b", "ביולוגיה של התא ב"], ["haifa-ecology-evolution", "מבוא לאקולוגיה ואבולוציה"],
    ["haifa-biochem-a", "ביוכימיה א"], ["haifa-biochem-b", "ביוכימיה ב"], ["haifa-molecular", "ביולוגיה מולקולארית"],
    ["haifa-genetics", "גנטיקה כללית"], ["haifa-microbiology", "מיקרוביולוגיה כללית"], ["haifa-neurobiology", "מבוא לנוירוביולוגיה"],
    // the rest of the single-major mandatory list (shnaton 2025/26; added 2026-12-06)
    ["haifa-cell-a", "ביולוגיה של התא א"], ["haifa-human-physiology", "מבוא לפיזיולוגיה ומבנה גוף האדם"], ["haifa-bioinformatics", "מבוא לביואינפורמטיקה"],
    ["haifa-ecology", "אקולוגיה"], ["haifa-immunology", "אימונולוגיה"], ["haifa-plant-sciences", "מבוא למדעי הצמח"],
    ["haifa-systems-physiology", "פיזיולוגיה של מערכות א"], ["haifa-embryology", "התפתחות עוברית"], ["haifa-genetic-engineering", "הנדסה גנטית"],
    ["haifa-molecular-b", "ביולוגיה מולקולרית ב"], ["haifa-statistics", "סטטיסטיקה"],
  ]),
  // TAU — 8-digit codes (yedion); the IMS syllabus page takes code + group "01"
  ...t("tau", [
    ["tau-bio-intro-a", "04551512"], ["tau-bio-intro-b", "04551513"], ["tau-bio-intro-c", "04551514"],
    ["tau-genetics", "04552526"], ["tau-evolution", "04552536"], ["tau-ecology", "04551809"],
    ["tau-bioinformatics", "04553066"], ["tau-microbiology", "04552580"], ["tau-neurobiology", "04552237"],
    // year 2 mandatory (yedion 2020/21 structure page; added 2026-12-06)
    ["tau-biochemistry", "04552548"], ["tau-zoology", "04551569"], ["tau-physiology", "04552552"],
    ["tau-cell", "04551510"], ["tau-molecular-biotech", "04552549"], ["tau-plant-molecular", "04551521"],
    ["tau-statistics", "04551806"],
    // electives (candidates from the faculty elective lists 2019/2021 on mashdsp; only those with a syllabus for 2025/2026; 2026-12-06, phase B)
    ["tau-mol-evolution", "04553348"], ["tau-plant-pathogen", "04553424"],
    ["tau-cell-signaling", "04553798"],
    ["tau-developmental", "04553063"],
    ["tau-infectious", "04553032"], ["tau-endocrine", "04553051"],
    ["tau-post-genomic", "04553466"], ["tau-microbial-genetics", "04553682"],
    ["tau-animal-behavior", "04552807"],
    ["tau-vertebrates", "04552535"], ["tau-brain-imaging", "04553505"],
    ["tau-viruses", "04553034"], ["tau-human-evolution", "04553519"], ["tau-fauna-birds-amphibians", "04552656"],
    ["tau-animal-cognition", "04553835"],
    ["tau-immunology", "04552688"],
    ["tau-invertebrates", "04552806"],
    ["tau-discover-sea", "04552817"], ["tau-neuroinflammation", "04553516"], ["tau-insects", "04553897"],
    ["tau-inflammation", "04553832"],
    ["tau-plant-mol-approaches", "04553562"], ["tau-bacterial-genomics", "04553581"],
    ["tau-microbiome-seq", "04553555"],
    ["tau-microalgae", "04553563"], ["tau-animal-motion", "04552812"],
  ]),
];
