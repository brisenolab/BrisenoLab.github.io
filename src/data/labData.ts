export interface NetworkNode {
  id: string;
  label: string;
  scientificName?: string;
  group: 'host' | 'viral' | 'ecosystem';
  x: number;
  y: number;
  summary: string;
  keyFinding: string;
  linkedSystemId: string;
  linkedDoi?: string;
}

export interface NetworkEdge {
  source: string;
  target: string;
  relation: string;
}

export interface ResearchSystem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  hostSpecies: string;
  summary: string;
  focusPoints: string[];
  methods: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  linkedPublicationId: string;
}

export interface DisciplinaryTheme {
  title: string;
  description: string;
}

export interface SoftwareTool {
  id: string;
  name: string;
  statusLabel: string;
  statusTone: 'released' | 'development' | 'active';
  language: string;
  license: string;
  tagline: string;
  description: string;
  capabilities: string[];
  installTitle: string;
  codeSnippet: string;
  repoUrl: string;
}

export interface Publication {
  id: string;
  year: number;
  journal: string;
  title: string;
  authors: string;
  doi: string;
  category: 'Virome Ecology' | 'Mycoviruses' | 'Forest Pathology' | 'Plant Biosecurity';
  summary: string;
  bibtex: string;
}

export interface PersonEducation {
  institution: string;
  degree: string;
  period?: string;
  details?: string;
}

export interface PersonProfile {
  office?: string;
  email?: string;
  advisor?: string;
  bio: string[];
  researchInterests?: string[];
  education?: PersonEducation[];
  currentResearch?: {
    summary: string;
    projects: string[];
  };
  outreach?: string;
}

export interface Person {
  slug?: string;
  name: string;
  role: string;
  group: 'member' | 'collaborator' | 'opportunity';
  affiliation: string;
  focus: string;
  photo?: string;
  photoAlt?: string;
  links?: { label: string; url: string }[];
  profile?: PersonProfile;
}

export interface Course {
  code: string;
  term: string;
  title: string;
  summary: string;
  modules: string[];
  format: string[];
}

export interface NewsItem {
  id: string;
  date: string;
  locationOrTag: string;
  title: string;
  summary: string;
  linkLabel?: string;
  linkUrl?: string;
}

export const GENERATED_IMAGES = {
  mushroom: '/src/assets/images/lab_mushroom_research_1796007318248.jpg',
  forest: '/src/assets/images/lab_forest_canopy_1796007317760.jpg',
  blueberry: '/src/assets/images/lab_blueberry_field_1796007318205.jpg',
  genomics: '/src/assets/images/lab_genomics_workspace_1796007318857.jpg',
};

export const LAB_METRICS = [
  { value: '33', unit: 'Peer-Reviewed Works', detail: 'Articles, reviews & chapters (2011–2026)' },
  { value: '04', unit: 'Study Systems', detail: 'Mushroom, blueberry, ornamentals & forest' },
  { value: '03', unit: 'Open-Source Tools', detail: 'hoboR, ViNA & BBioinfo workflows' },
  { value: '02', unit: 'Penn State Courses', detail: 'PPEM 454 & PPATH 505' },
];

export const VIROME_NETWORK_NODES: NetworkNode[] = [
  {
    id: 'agaricus',
    label: 'White Button Mushroom',
    scientificName: 'Agaricus bisporus',
    group: 'host',
    x: 115,
    y: 82,
    summary: 'Repeated farm sampling and epidemiology of emerging mycoviruses in Pennsylvania mushroom production.',
    keyFinding: 'La France Disease 2.0 investigation tracks persistent mixed viral infections across crop cycles.',
    linkedSystemId: 'mushroom',
    linkedDoi: 'https://doi.org/10.1016/j.virol.2026.110815',
  },
  {
    id: 'blueberry',
    label: 'Blueberry Agro-Ecosystems',
    scientificName: 'Vaccinium spp.',
    group: 'host',
    x: 345,
    y: 78,
    summary: 'Mapping shared viruses across cultivated blueberry fields, wild hosts, and neighboring plant-parasitic nematodes.',
    keyFinding: 'Identifies early-warning diagnostic targets and cross-boundary transmission pathways.',
    linkedSystemId: 'blueberry',
    linkedDoi: 'https://doi.org/10.3389/fpls.2023.1056603',
  },
  {
    id: 'poplar',
    label: 'Poplar & Forest Stands',
    scientificName: 'Populus trichocarpa',
    group: 'host',
    x: 110,
    y: 268,
    summary: 'Dissecting interactions between Septoria stem canker (Sphaerulina musiva), stem mycobiomes, and fungal viruses.',
    keyFinding: 'Links dynamic fungal genome architecture and mycovirus co-infection to forest disease dynamics.',
    linkedSystemId: 'forest',
    linkedDoi: 'https://doi.org/10.1128/msystems.00055-26',
  },
  {
    id: 'ornamentals',
    label: 'Ornamental Networks',
    scientificName: 'Dahlia & Caladium',
    group: 'host',
    x: 350,
    y: 268,
    summary: 'High-throughput sequencing to resolve asymptomatic mixed infections in vegetatively propagated nursery stock.',
    keyFinding: 'Translates unbiased viral genome discovery directly into validated PCR/probe diagnostics.',
    linkedSystemId: 'ornamentals',
    linkedDoi: 'https://doi.org/10.1038/s41598-026-40828-5',
  },
  {
    id: 'mycoviruses',
    label: 'Fungal Viromes',
    scientificName: 'Mycoviridae & Partitiviruses',
    group: 'viral',
    x: 190,
    y: 175,
    summary: 'Divergent dsRNA and ssRNA viral communities modulating fungal growth, stress response, and pathogenicity.',
    keyFinding: 'Reveals mixed viral infections in Cryptostroma corticale and cultivated Agaricus bisporus.',
    linkedSystemId: 'mushroom',
    linkedDoi: 'https://doi.org/10.1016/j.virol.2026.110815',
  },
  {
    id: 'plant-viruses',
    label: 'Plant Viromes & Vectors',
    scientificName: 'Metatranscriptomics & HTS',
    group: 'viral',
    x: 285,
    y: 175,
    summary: 'Comparative viromics across cotton, cassava, whiteflies (Bemisia tabaci), and specialty crops.',
    keyFinding: 'Connects bipartite host–virus matrices with regional biosecurity and clean-seed decision support.',
    linkedSystemId: 'blueberry',
    linkedDoi: 'https://doi.org/10.1016/j.agsy.2025.104435',
  },
];

export const VIROME_NETWORK_EDGES: NetworkEdge[] = [
  { source: 'agaricus', target: 'mycoviruses', relation: 'La France 2.0 & MRC surveillance' },
  { source: 'poplar', target: 'mycoviruses', relation: 'Stem mycobiome & S. musiva' },
  { source: 'blueberry', target: 'plant-viruses', relation: 'Wild-to-crop virome connectivity' },
  { source: 'ornamentals', target: 'plant-viruses', relation: 'Mixed nursery HTS diagnostics' },
  { source: 'mycoviruses', target: 'plant-viruses', relation: 'ViNA bipartite network integration' },
  { source: 'agaricus', target: 'poplar', relation: 'Comparative mycovirus evolution' },
  { source: 'blueberry', target: 'ornamentals', relation: 'Automated primer & assay pipelines' },
];

export const RESEARCH_SYSTEMS: ResearchSystem[] = [
  {
    id: 'mushroom',
    index: '01',
    title: 'Epidemiology of White Button Mushroom',
    subtitle: 'Emerging mycoviruses and diagnostic automation in Pennsylvania production',
    hostSpecies: 'Agaricus bisporus · Mushroom Research Center',
    summary:
      'Pennsylvania leads U.S. white button mushroom production. We pair repeated farm sampling across crop cycles with environmental logger telemetry and high-throughput sequencing to uncover how mixed mycovirus infections drive syndromes such as La France Disease 2.0.',
    focusPoints: [
      'Characterize diversity and persistence of A. bisporus-associated mycoviruses across Pennsylvania farms.',
      'Determine when infections become detectable across compost, casing, and pinning stages.',
      'Build scalable, automated molecular diagnostic workflows for rapid grower and lab screening.',
    ],
    methods: ['Repeated Farm Sampling', 'Metatranscriptomics', 'Diagnostics Automation', 'HOBO Environmental Telemetry'],
    image: GENERATED_IMAGES.mushroom,
    imageAlt: 'White button mushrooms growing in dark substrate beds at an agricultural research facility',
    imageCaption: 'Fig. 1 — Agaricus bisporus cultivation trays monitored for mycovirus epidemiology and crop uniformity.',
    linkedPublicationId: 'virology-2026',
  },
  {
    id: 'blueberry',
    index: '02',
    title: 'Blueberry & Agro-Ecosystem Virome Connectivity',
    subtitle: 'Tracing shared viruses across wild margins, vectors, and cultivated crops',
    hostSpecies: 'Vaccinium spp. · Landscape & Field Plots',
    summary:
      'Agricultural and natural ecosystems exchange viruses continuously across wild reservoirs, vectors, and cultivated hosts. We integrate field surveys, metatranscriptomics, and ecological network modeling to quantify spillover risk and improve early-warning surveillance.',
    focusPoints: [
      'Inventory blueberry-associated viruses across managed fields and adjacent non-crop vegetation.',
      'Investigate co-occurring biotic stressors including plant-parasitic nematodes in wild and productive systems.',
      'Map host–virus connectivity using bipartite network analyses to prioritize surveillance targets.',
    ],
    methods: ['Field Viromics', 'ViNA Network Modeling', 'Nematode–Virus Co-occurrence', 'Risk Mapping'],
    image: GENERATED_IMAGES.blueberry,
    imageAlt: 'Highbush blueberry foliage and ripening berries in morning field light',
    imageCaption: 'Fig. 2 — Vaccinium field plots sampled for crop and wild-host virome connectivity.',
    linkedPublicationId: 'frontiers-2023',
  },
  {
    id: 'forest',
    index: '03',
    title: 'Fungal Viromes & Forest Pathology',
    subtitle: 'Mycovirus evolution, host metabolism, and tree-pathogen mycobiomes',
    hostSpecies: 'Populus trichocarpa · Sphaerulina musiva · Cryptostroma corticale',
    summary:
      'Fungi harbor extraordinarily diverse viruses that can alter sporulation, stress tolerance, secondary metabolism, and virulence. We study how mycoviruses shape forest pathogens and woody-stem microbial communities through comparative genomics and phylogenetics.',
    focusPoints: [
      'Resolve mixed mycoviral infections in emerging forest pathogens such as Cryptostroma corticale.',
      'Examine how Septoria stem canker interacts with the broader Populus trichocarpa stem mycobiome.',
      'Classify divergent viral lineages and reconstruct evolutionary histories across fungal hosts.',
    ],
    methods: ['Comparative Phylogenetics', 'Mycobiome Sequencing', 'Genome Architecture', 'Transcriptomics'],
    image: GENERATED_IMAGES.forest,
    imageAlt: 'Researcher inspecting temperate deciduous poplar forest trunks in dappled morning light',
    imageCaption: 'Fig. 3 — Temperate forest stand monitoring stem canker dynamics and fungal-associated viromes.',
    linkedPublicationId: 'msystems-2026',
  },
  {
    id: 'ornamentals',
    index: '04',
    title: 'Virus Discovery & Ornamental Diagnostics',
    subtitle: 'Discovery-to-assay pipelines for vegetatively propagated specialty crops',
    hostSpecies: 'Dahlia · Caladium · Greenhouse & Nursery Systems',
    summary:
      'Ornamental crops move rapidly through interconnected propagation networks where asymptomatic or mixed viral infections mimic nutrient or chemical stress. We translate unbiased HTS genome assembly directly into practical PCR and probe assays for clean stock.',
    focusPoints: [
      'Deconvolve complex mixed viral infections causing ringspots, mosaic, and color break in Dahlia and Caladium.',
      'Distinguish established pathogens from divergent viral variants across greenhouse propagation material.',
      'Deliver reproducible command-line screening pipelines and standardized diagnostic reporting.',
    ],
    methods: ['Unbiased HTS Discovery', 'De Novo Genome Assembly', 'Primer & Probe Design', 'BBioinfo Workflows'],
    image: GENERATED_IMAGES.genomics,
    imageAlt: 'Modern plant virology laboratory bench with pipettes and genomic network display',
    imageCaption: 'Fig. 4 — High-throughput nucleic-acid workflows paired with reproducible viral genome screening.',
    linkedPublicationId: 'scireports-2026',
  },
];

export const DISCIPLINARY_THEMES: DisciplinaryTheme[] = [
  {
    title: 'Virome Ecology',
    description: 'Quantifying how viral communities connect hosts and structure populations across agricultural and natural landscapes.',
  },
  {
    title: 'Plant Virology',
    description: 'Discovering, characterizing, and tracking emerging plant viruses using high-throughput genomics and molecular diagnostics.',
  },
  {
    title: 'Bioinformatics',
    description: 'Engineering open, reproducible R packages and command-line workflows for sequence assembly and network analysis.',
  },
  {
    title: 'Disease Ecology',
    description: 'Linking pathogen epidemiology, clean-seed systems, and environmental telemetry to real-world crop management.',
  },
  {
    title: 'Microbiome Ecology',
    description: 'Investigating multi-kingdom interactions among viruses, fungi, bacteria, oomycetes, nematodes, and plant hosts.',
  },
  {
    title: 'Forest Pathology',
    description: 'Studying fungal genome architecture and mycovirus dynamics shaping tree health and forest ecosystem resilience.',
  },
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    id: 'hobor',
    name: 'hoboR',
    statusLabel: 'Released · v1.1.0',
    statusTone: 'released',
    language: 'R Package',
    license: 'MIT License',
    tagline: 'Process, quality-check, calibrate, and visualize HOBO environmental logger data in R.',
    description:
      'Designed for agricultural and ecological field teams managing dozens of temperature, humidity, and light data loggers. hoboR standardizes ingestion across deployment cycles, flags sensor drift or anomalies, and produces publication-ready environmental summaries.',
    capabilities: [
      'Batch import and timestamp harmonization across multi-logger CSV exports',
      'Automated quality-control flagging for missing intervals and calibration offsets',
      'Tidyverse-compatible summary tables and ggplot2 environmental profiles',
    ],
    installTitle: 'Install and inspect logger telemetry in R',
    codeSnippet: `# Install release from GitHub
remotes::install_github("BrisenoLab/hoboR")

library(hoboR)

# Import, validate, and summarize field microclimate data
loggers <- read_hobo_dir("data/mrc_crop_cycle_04/") |>
  qc_hobo_intervals(expected_mins = 15) |>
  summarize_daily_env()`,
    repoUrl: 'https://brisenolab.github.io/software/hobor.html',
  },
  {
    id: 'vina',
    name: 'ViNA',
    statusLabel: 'In Development',
    statusTone: 'development',
    language: 'R · Network Ecology',
    license: 'Open Source',
    tagline: 'Virome Network Analysis tools for studying connections among viruses, hosts, and landscapes.',
    description:
      'ViNA translates presence–abundance virome matrices into bipartite and multilayer ecological networks—revealing bridge hosts, viral sharing modules, and landscape connectivity across wild and agricultural systems.',
    capabilities: [
      'Bipartite host–virus incidence and weighted connectivity metrics',
      'Null-model modularity and host-specificity testing across agro-ecosystems',
      'Clean visual export of host–pathogen subgraphs for surveillance reporting',
    ],
    installTitle: 'Build a host–virome connectivity network',
    codeSnippet: `# Prototype ViNA bipartite workflow (R)
library(ViNA)

net <- build_virome_network(
  incidence = blueberry_virome_matrix,
  host_meta = field_site_metadata
)

modules <- detect_virome_modules(net, method = "louvain")
plot_connectivity(modules, highlight_bridge_hosts = TRUE)`,
    repoUrl: 'https://brisenolab.github.io/software/vina.html',
  },
  {
    id: 'bbioinfo',
    name: 'BBioinfo',
    statusLabel: 'Active Workflows',
    statusTone: 'active',
    language: 'Shell · HTS Pipelines',
    license: 'Reproducible CLI',
    tagline: 'Command-line workflows for viral sequence assembly, FASTA filtering, and reference screening.',
    description:
      'A practical suite of modular shell scripts and HPC-ready pipelines for turning raw metatranscriptomic reads into curated viral contigs, custom taxonomic reference databases, and diagnostic primer candidates.',
    capabilities: [
      'Host-read depletion and de novo contig assembly for RNA/dsRNA viromes',
      'Length, coverage, and contaminant filtering across multi-sample FASTA batches',
      'Automated DIAMOND/BLAST reference-database construction and hit parsing',
    ],
    installTitle: 'Run viral contig screening from raw HTS reads',
    codeSnippet: `# BBioinfo viral discovery & filtering pipeline
bash bbioinfo_qc_trim.sh -i raw_reads/ -o clean_reads/ -t 16
bash bbioinfo_assemble.sh -i clean_reads/ -o assemblies/
bash bbioinfo_screen_viruses.sh \\
  --contigs assemblies/final_contigs.fasta \\
  --min-len 500 \\
  --db refs/ictv_viral_nr.dmnd \\
  --out results/viral_candidates.tsv`,
    repoUrl: 'https://brisenolab.github.io/software/pipelines.html',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'virology-2026',
    year: 2026,
    journal: 'Virology, 618, 110815',
    title: 'Cryptostroma corticale, a plant pathogen associated with a human immune respiratory syndrome displaying mixed viral infections of mycoviruses',
    authors: 'Alcalá Briseño, R. I., Feau, N., Gomez-Gallego, M., Muller, E., Marcais, B., Aguayo, J., Grünwald, N. J., and LeBoldus, J. M.',
    doi: 'https://doi.org/10.1016/j.virol.2026.110815',
    category: 'Mycoviruses',
    summary: 'Characterizes complex mixed mycoviral infections within Cryptostroma corticale, expanding fungal virome taxonomy and pathogen biology.',
    bibtex: `@article{alcala2026cryptostroma,
  title={Cryptostroma corticale, a plant pathogen associated with a human immune respiratory syndrome displaying mixed viral infections of mycoviruses},
  author={Alcal{\\'a} Brise{\\~n}o, R. I. and Feau, N. and Gomez-Gallego, M. and Muller, E. and Marcais, B. and Aguayo, J. and Gr{\\"u}nwald, N. J. and LeBoldus, J. M.},
  journal={Virology},
  volume={618},
  pages={110815},
  year={2026},
  doi={10.1016/j.virol.2026.110815}
}`,
  },
  {
    id: 'scireports-2026',
    year: 2026,
    journal: 'Scientific Reports, 16(1)',
    title: 'Metatranscriptomics analysis reveals the cotton virome in the southern United States',
    authors: 'Escalante, C., Reyes, A. M., Zhao, C., Balkcom, K. S., Jacobson, A. L., Strayer-Scherer, A., Martin, K. M., Koebernick, J., Huseth, A., Kozieł, E., Small, I., Greene, J. K., Otulak-Kozieł, K., Mulvaney, M. J., Price, P. P., Alcalá Briseño, R. I., Bag, S., and Conner, K.',
    doi: 'https://doi.org/10.1038/s41598-026-40828-5',
    category: 'Virome Ecology',
    summary: 'Regional metatranscriptomic surveillance mapping viral diversity and co-infections across southern U.S. cotton production.',
    bibtex: `@article{escalante2026cotton,
  title={Metatranscriptomics analysis reveals the cotton virome in the southern United States},
  author={Escalante, C. and Reyes, A. M. and Zhao, C. and Alcal{\\'a} Brise{\\~n}o, R. I. and Bag, S. and Conner, K.},
  journal={Scientific Reports},
  volume={16},
  number={1},
  year={2026},
  doi={10.1038/s41598-026-40828-5}
}`,
  },
  {
    id: 'msystems-2026',
    year: 2026,
    journal: 'mSystems, 11(7), e0005526',
    title: 'The interaction between septoria stem canker and the mycobiome of Populus trichocarpa stems',
    authors: 'Miller, M. G. A., Bergmann, G. E., Alcalá Briseño, R. I., Lan, Y.-H., Søndreli, K. L., Busby, P. E., and LeBoldus, J. M.',
    doi: 'https://doi.org/10.1128/msystems.00055-26',
    category: 'Forest Pathology',
    summary: 'Investigates how canker disease progression alters fungal community assembly inside black cottonwood stems.',
    bibtex: `@article{miller2026septoria,
  title={The interaction between septoria stem canker and the mycobiome of Populus trichocarpa stems},
  author={Miller, M. G. A. and Bergmann, G. E. and Alcal{\\'a} Brise{\\~n}o, R. I. and Lan, Y.-H. and S{\\o}ndreli, K. L. and Busby, P. E. and LeBoldus, J. M.},
  journal={mSystems},
  volume={11},
  number={7},
  pages={e0005526},
  year={2026},
  doi={10.1128/msystems.00055-26}
}`,
  },
  {
    id: 'mgen-2026',
    year: 2026,
    journal: 'Microbial Genomics, 12(1)',
    title: 'The poplar pathogen Sphaerulina musiva has a dynamic genome architecture marked by chromosomal inversions and changes in transposable element abundance',
    authors: 'Zaccaron, A. Z., Lassagne, A., Søndreli, K. L., Sudermann, M. A., Alcalá Briseño, R. I., Grünwald, N. J., Weisberg, A. J., and LeBoldus, J. M.',
    doi: 'https://doi.org/10.1099/mgen.0.001603',
    category: 'Forest Pathology',
    summary: 'Reveals structural genome plasticity and transposable element dynamics across North American isolates of Sphaerulina musiva.',
    bibtex: `@article{zaccaron2026sphaerulina,
  title={The poplar pathogen Sphaerulina musiva has a dynamic genome architecture marked by chromosomal inversions and changes in transposable element abundance},
  author={Zaccaron, A. Z. and Lassagne, A. and S{\\o}ndreli, K. L. and Sudermann, M. A. and Alcal{\\'a} Brise{\\~n}o, R. I. and Gr{\\"u}nwald, N. J. and Weisberg, A. J. and LeBoldus, J. M.},
  journal={Microbial Genomics},
  volume={12},
  number={1},
  year={2026},
  doi={10.1099/mgen.0.001603}
}`,
  },
  {
    id: 'agsys-2025',
    year: 2025,
    journal: 'Agricultural Systems, 229, 104435',
    title: 'Decision support for managing an invasive pathogen through efficient clean seed systems: Cassava mosaic disease in Southeast Asia',
    authors: 'Andersen Onofre, K. F., Delaquis, E., Newby, J. C., Haan, S. de, Thuy, C. T. L., Minato, N., Legg, J. P., Cuellar, W. J., Alcalá Briseño, R. I., and Garrett, K. A.',
    doi: 'https://doi.org/10.1016/j.agsy.2025.104435',
    category: 'Plant Biosecurity',
    summary: 'Models clean-seed distribution networks and surveillance strategies to curb invasive viral spread in vegetatively propagated cassava.',
    bibtex: `@article{andersen2025cassava,
  title={Decision support for managing an invasive pathogen through efficient clean seed systems: Cassava mosaic disease in Southeast Asia},
  author={Andersen Onofre, K. F. and Delaquis, E. and Newby, J. C. and Alcal{\\'a} Brise{\\~n}o, R. I. and Garrett, K. A.},
  journal={Agricultural Systems},
  volume={229},
  pages={104435},
  year={2025},
  doi={10.1016/j.agsy.2025.104435}
}`,
  },
  {
    id: 'phyto-2024',
    year: 2024,
    journal: 'Phytopathology, 114(5), 855–868',
    title: 'Disaster plant pathology: Smart solutions for threats to global plant health from natural and human-driven disasters',
    authors: 'Etherton, B. A., Choudhury, R. A., Alcalá Briseño, R. I., Mouafo-Tchinda, R. A., Plex Sulá, A. I., et al., and Garrett, K. A.',
    doi: 'https://doi.org/10.1094/PHYTO-03-24-0079-FI',
    category: 'Plant Biosecurity',
    summary: 'Synthesizes rapid diagnostic, genomic, and network decision frameworks for plant health emergencies.',
    bibtex: `@article{etherton2024disaster,
  title={Disaster plant pathology: Smart solutions for threats to global plant health from natural and human-driven disasters},
  author={Etherton, B. A. and Choudhury, R. A. and Alcal{\\'a} Brise{\\~n}o, R. I. and Garrett, K. A.},
  journal={Phytopathology},
  volume={114},
  number={5},
  pages={855--868},
  year={2024},
  doi={10.1094/PHYTO-03-24-0079-FI}
}`,
  },
  {
    id: 'plos-2024',
    year: 2024,
    journal: 'PLOS ONE, 19(5), e0303838',
    title: 'Analysis of a new negevirus-like sequence from Bemisia tabaci unveils a potential new taxon linking nelorpi- and centiviruses',
    authors: 'Quito-Avila, D. F., Reyes-Proaño, E., Armijos-Capa, G., Alcalá Briseño, R. I., Alvarez, R., and Flores, F. F.',
    doi: 'https://doi.org/10.1371/journal.pone.0303838',
    category: 'Virome Ecology',
    summary: 'Identifies an evolutionary bridge sequence in whitefly vectors connecting major negevirus clades.',
    bibtex: `@article{quito2024negevirus,
  title={Analysis of a new negevirus-like sequence from Bemisia tabaci unveils a potential new taxon linking nelorpi- and centiviruses},
  author={Quito-Avila, D. F. and Reyes-Proa{\\~n}o, E. and Armijos-Capa, G. and Alcal{\\'a} Brise{\\~n}o, R. I. and Alvarez, R. and Flores, F. F.},
  journal={PLOS ONE},
  volume={19},
  number={5},
  pages={e0303838},
  year={2024},
  doi={10.1371/journal.pone.0303838}
}`,
  },
  {
    id: 'frontiers-2023',
    year: 2023,
    journal: 'Frontiers in Plant Science, 14, 1056603',
    title: 'Translating virome analyses to support biosecurity, on-farm management, and crop breeding',
    authors: 'Alcalá Briseño, R. I., Batuman, O., Brawner, J., Cuellar, W. J., Delaquis, E., Etherton, B. A., French-Monar, R. D., Kreuze, J. F., Navarrete, I., Ogero, K., Plex Sulá, A. I., Yilmaz, S., and Garrett, K. A.',
    doi: 'https://doi.org/10.3389/fpls.2023.1056603',
    category: 'Plant Biosecurity',
    summary: 'Establishes actionable pipelines connecting metagenomic virome discovery to biosecurity policy, diagnostics, and breeding.',
    bibtex: `@article{alcala2023translating,
  title={Translating virome analyses to support biosecurity, on-farm management, and crop breeding},
  author={Alcal{\\'a} Brise{\\~n}o, R. I. and Batuman, O. and Brawner, J. and Garrett, K. A.},
  journal={Frontiers in Plant Science},
  volume={14},
  pages={1056603},
  year={2023},
  doi={10.3389/fpls.2023.1056603}
}`,
  },
];

export const PEOPLE: Person[] = [
  {
    name: 'Dr. Ricardo I. Alcalá Briseño',
    role: 'Principal Investigator · Assistant Professor of Viral Ecology',
    group: 'member',
    affiliation: 'Dept. of Plant Pathology & Environmental Microbiology, One Health Microbiome Center, Plant Sciences Institute, Virology Group · Penn State',
    focus: 'Virome connectivity across agro-ecosystems and natural landscapes, plant and fungal virology, epidemiological network modeling, and open-source bioinformatics.',
    links: [
      { label: 'ORCID', url: 'https://orcid.org/0000-0002-7031-2195' },
      { label: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=SkBxudIAAAAJ' },
      { label: 'Penn State Profile', url: 'https://pure.psu.edu/en/persons/ricardo-alcal%C3%A1-brise%C3%B1o/' },
    ],
  },
  {
    slug: 'patricia-soria',
    name: 'Patricia Soria Venegas',
    role: 'Ph.D. Student · SECIHTI Fellow',
    group: 'member',
    affiliation: 'Department of Plant Pathology and Environmental Microbiology, The Pennsylvania State University',
    focus: 'Fungal virology, mycovirus discovery and diversity, and functional characterization of virus–fungus interactions across contrasting trophic lifestyles.',
    photo: '/src/assets/images/people/patricia-soria.jpeg',
    photoAlt: 'Portrait of Patricia Soria Venegas',
    links: [
      { label: 'ORCID', url: 'https://orcid.org/0009-0009-6447-8680' },
      { label: 'GitHub', url: 'https://github.com/patysoriav' },
    ],
    profile: {
      office: '301 Buckhout Laboratory',
      email: 'pps5656@psu.edu',
      advisor: 'Dr. Ricardo I. Alcalá Briseño',
      bio: [
        'I am a Ph.D. student in the Department of Plant Pathology and Environmental Microbiology at The Pennsylvania State University, working under the supervision of Dr. Ricardo I. Alcalá Briseño.',
        'My research focuses on fungal virology, with particular emphasis on the discovery, diversity, and functional characterization of mycoviruses associated with fungi exhibiting different trophic lifestyles. I combine molecular biology, high-throughput sequencing, and bioinformatics approaches to investigate how viral infections influence fungal physiology, metabolism, and interactions with the plant host and the environment.',
        'Before joining Penn State, I obtained my M.Sc. in Plant Biotechnology at CINVESTAV-Irapuato, where my project focused on developing synthetic bacterial communities and transformation methods for Bacillus species. I received my B.Sc. in Biotechnology Engineering from Universidad Politécnica de Pénjamo, Guanajuato, Mexico.',
        'I enjoy science communication and developing educational content that makes science more accessible to students and the general public.',
      ],
      researchInterests: [
        'Fungal virology',
        'Mycovirus discovery and diversity',
        'Virus–fungus interactions',
        'Plant pathology',
        'Bioinformatics and comparative genomics',
        'RNA virus evolution',
        'Next-generation sequencing',
        'Fungal ecology',
        'Microbial interactions',
      ],
      education: [
        {
          institution: 'The Pennsylvania State University',
          degree: 'Ph.D. in Plant Pathology and Environmental Microbiology',
          period: '2026–Present',
          details: 'Advisor: Dr. Ricardo I. Alcalá Briseño · Research topic: Functional characterization of mycoviruses and their impact on fungal biology across contrasting trophic lifestyles.',
        },
        {
          institution: 'Centro de Investigación y de Estudios Avanzados (CINVESTAV), Unidad Irapuato',
          degree: 'M.S. in Plant Biotechnology',
        },
        {
          institution: 'Universidad Politécnica de Pénjamo',
          degree: 'B.S. in Biotechnology Engineering',
        },
      ],
      currentResearch: {
        summary: 'My current research investigates the diversity and biological interactions of mycoviruses associated with fungi representing different ecological lifestyles, including plant pathogens, saprotrophs, and ectomycorrhizal fungi.',
        projects: [
          'Identification of novel mycoviruses using high-throughput sequencing.',
          'Construction and curation of comprehensive mycovirus databases.',
          'Bioinformatic analysis of fungal viromes.',
          'Comparative analyses of viral diversity among fungal lifestyles.',
          'Functional characterization of virus-induced changes in fungal metabolism.',
          'Investigation of host–virus interactions using molecular biology and transcriptomics.',
        ],
      },
      outreach: 'I actively engage in science communication through educational content designed for students and the general public. My goal is to make science more accessible, foster curiosity, and inspire the next generation of scientists by promoting scientific literacy and encouraging a greater appreciation for research and discovery.',
    },
  },
  {
    slug: 'meghan-shoger',
    name: 'Meghan Shoger',
    role: 'M.S. Student · Briseño Lab & Mushroom Research Center',
    group: 'member',
    affiliation: 'Department of Plant Pathology & Environmental Microbiology & Mushroom Research Center, Penn State',
    focus: 'Investigating La France disease and mycoviruses in cultivated mushrooms using molecular diagnostics and robotic automation for high-throughput RNA extraction.',
    profile: {
      advisor: 'Dr. Ricardo I. Alcalá Briseño & Dr. David M. Beyer (Co-advisor)',
      bio: [
        "Meghan is a master's student investigating La France disease and other mycoviruses associated with cultivated mushrooms. Her research focuses on developing molecular diagnostic approaches and implementing robotic automation for high-throughput RNA extraction to improve the efficiency and scalability of virus detection in mushroom production systems.",
        'Before joining Penn State, Meghan gained research experience in plant pathology, fungal biology, and molecular diagnostics at the University of Maryland and the USDA. Her work included fungal isolation and identification, plant disease surveys, DNA extraction, and molecular characterization of fungal isolates.',
      ],
      researchInterests: [
        'Mycovirus epidemiology',
        'La France disease',
        'Molecular diagnostics',
        'Robotic RNA extraction automation',
        'Fungal biology',
        'Plant pathology',
      ],
      education: [
        {
          institution: 'The Pennsylvania State University',
          degree: 'M.S. in Plant Pathology & Environmental Microbiology',
          details: 'Co-advised by Dr. Ricardo I. Alcalá Briseño and Dr. David M. Beyer.',
        },
        {
          institution: 'University of Maryland, College Park',
          degree: 'B.S. in Plant Biology',
        },
      ],
    },
  },
  {
    slug: 'reece-kiesling',
    name: 'Reece P. Kiesling',
    role: 'Undergraduate Researcher · Briseño Lab',
    group: 'member',
    affiliation: 'The Pennsylvania State University',
    focus: 'Investigating potential associations between plant-parasitic nematodes and nepoviruses in wild forest and cultivated commercial blueberries in Pennsylvania.',
    profile: {
      advisor: 'Dr. Ricardo I. Alcalá Briseño',
      bio: [
        'Reece is an undergraduate researcher investigating the potential association between plant-parasitic nematodes and nepoviruses in wild and cultivated blueberries in Pennsylvania.',
        'The project examines wild blueberry populations in forest ecosystems and cultivated blueberries in commercial production systems, focusing on the occurrence of nematodes and potential nepovirus infections. This research aims to improve our understanding of virus–vector associations and viral connectivity between natural and agricultural ecosystems.',
      ],
      researchInterests: [
        'Plant-parasitic nematodes',
        'Nepoviruses',
        'Virus–vector associations',
        'Wild and cultivated blueberry systems',
        'Agro-ecosystem viral connectivity',
      ],
    },
  },
  {
    slug: 'serenity-mathews',
    name: 'Serenity Mathews',
    role: 'Research Technologist | Laboratory Manager',
    group: 'member',
    affiliation: 'Department of Plant Pathology & Environmental Microbiology · Mushroom Research Center (MRC), Penn State',
    focus: 'Fungal virology and molecular diagnostics for La France disease in Agaricus bisporus from commercial farms, plus mushroom cultivation and research operations at the MRC.',
    photo: '/src/assets/images/people/serenity-mathews.jpg',
    photoAlt: 'Portrait of Serenity Mathews',
    profile: {
      office: 'Buckhout 109',
      email: 'smm8459@psu.edu',
      advisor: 'Dr. Ricardo I. Alcalá Briseño & Dr. David M. Beyer',
      bio: [
        "Serenity is a research technologist and laboratory manager in Penn State's Department of Plant Pathology and Environmental Microbiology, working with Dr. Ricardo Alcalá-Briseño and Dr. David Beyer.",
        'Her research focuses on fungal virology, particularly La France disease in the white button mushroom (Agaricus bisporus). She uses molecular diagnostic approaches to detect La France virus in samples collected from commercial mushroom farms, supporting industry-oriented disease monitoring.',
        "She also contributes to mushroom cultivation and research operations at Penn State's Mushroom Research Center, supporting collaborative projects involving Plant Pathology, Entomology, and Engineering.",
      ],
      researchInterests: [
        'Fungal virology',
        'La France disease (Agaricus bisporus)',
        'Molecular diagnostics',
        'Commercial farm disease monitoring',
        'Mushroom Research Center operations',
      ],
      education: [
        {
          institution: 'The Pennsylvania State University',
          degree: 'B.S. in Biology',
        },
      ],
    },
  },
  {
    name: 'Postdoctoral Scholar (Open Position)',
    role: 'Actively Recruiting · Penn State University Park',
    group: 'opportunity',
    affiliation: 'Briseño Lab · PPEM / One Health Microbiome Center',
    focus: 'Seeking postdoctoral researchers bridging virology, mycology, plant pathology, epidemiology, or computational biology.',
    links: [
      { label: 'View PSU Posting', url: 'https://psu.wd1.myworkdayjobs.com/PSU_Academic/job/Penn-State-University-Park/Postdoctoral-Scholar_REQ_0000078733-1' },
    ],
  },
  {
    name: 'Dr. David M. Beyer',
    role: 'Collaborator · Director, Mushroom Research Center',
    group: 'collaborator',
    affiliation: 'Dept. of Plant Pathology & Environmental Microbiology, Penn State',
    focus: 'Mushroom pathology, compost ecology, and white button mushroom production systems.',
  },
  {
    name: 'Dr. Tomás A. Rush',
    role: 'Collaborator · Staff Scientist',
    group: 'collaborator',
    affiliation: 'Biosciences Division, Oak Ridge National Laboratory',
    focus: 'Plant–microbe and fungal genomics, Populus systems, and metabolic interactions.',
  },
  {
    name: 'Dr. Patrick F. Suthers',
    role: 'Collaborator · Research Faculty',
    group: 'collaborator',
    affiliation: 'Department of Chemical Engineering, Penn State',
    focus: 'Metabolic modeling and systems-level analysis of host–microbe physiology.',
  },
  {
    name: 'Dr. Mihail Kantor',
    role: 'Collaborator · Assistant Research Professor',
    group: 'collaborator',
    affiliation: 'Dept. of Plant Pathology & Environmental Microbiology, Penn State',
    focus: 'Nematology and multi-pathogen diagnostics in specialty and blueberry systems.',
  },
];

export const COURSES: Course[] = [
  {
    code: 'PPEM 454',
    term: 'Fall Semester',
    title: 'Virus Ecology',
    summary:
      'Explores viruses as fundamental ecological and evolutionary drivers across plants, fungi, microbes, animals, and One Health systems—integrating primary literature with metagenomic data analysis.',
    modules: [
      'Viral diversity, genome architectures, and non-canonical replication strategies',
      'Metagenomics, metatranscriptomics, and reproducible virus discovery',
      'Epidemiological networks, spillover dynamics, and agricultural biosecurity',
    ],
    format: ['Interactive lectures', 'Primary literature seminars', 'Independent research project'],
  },
  {
    code: 'PPATH 505',
    term: 'Spring Semester',
    title: 'Fundamentals of Phytopathology',
    summary:
      'An advanced, evidence-centered graduate examination of plant disease concepts, pathogen natural history, parasitism, host defense, and quantitative epidemiology.',
    modules: [
      'Disease triangles, host range evolution, and emerging pathosystems',
      'Biology and ecology of viral, fungal, oomycete, bacterial, and nematode pathogens',
      'Evaluating classic and modern phytopathology studies through scientific writing',
    ],
    format: ['Case-study analysis', 'Literature critiques', 'Scientific writing workshops'],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'aps-2026',
    date: 'Aug 1–4, 2026',
    locationOrTag: 'Providence, RI · APS Plant Health',
    title: 'Plant Health 2026: Ten Years of APS Meetings & Mushroom Mycovirus Poster',
    summary:
      'Ricardo presented a co-authored poster with the Mushroom Research Center on emerging mycoviruses in white button mushroom (Agaricus bisporus) in Pennsylvania—marking his 10th year attending APS annual meetings.',
    linkLabel: 'APS Plant Health 2026',
    linkUrl: 'https://www.apsnet.org/meetings/annual/PH2026/Pages/default.aspx',
  },
  {
    id: 'shoger-2026',
    date: 'Fall 2026',
    locationOrTag: 'New Member · M.S. Student',
    title: 'Meghan Shoger Joins the Lab to Study Mushroom Mycovirus Epidemiology',
    summary:
      'Co-advised with Dr. David M. Beyer, Meghan will investigate Agaricus bisporus mycovirus epidemiology and develop automated, reproducible diagnostic workflows.',
  },
  {
    id: 'kiesling-2026',
    date: 'Summer 2026',
    locationOrTag: 'New Member · Undergraduate',
    title: 'Reece P. Kiesling Joins as Undergraduate Research Volunteer',
    summary:
      'Reece is contributing to research at the intersection of plant-parasitic nematodes and viral ecology across wild blueberry and productive agricultural systems.',
  },
  {
    id: 'soria-2026',
    date: '2026',
    locationOrTag: 'Student Recognition · SECIHTI',
    title: 'Patricia Soria Venegas Awarded Competitive SECIHTI Doctoral Scholarship',
    summary:
      'The competitive fellowship funds Patricia’s Ph.D. research in viral ecology and genomics in the Briseño Lab and Penn State PPEM.',
  },
  {
    id: 'pag-2026',
    date: 'Jan 9–14, 2026',
    locationOrTag: 'San Diego, CA · PAG 33',
    title: 'Invited Talk at PAG 33: “La France Disease 2.0”',
    summary:
      'In the Exploring Phytobiomes workshop, Ricardo presented new insights into viral players linked to La France-like symptoms in white button mushroom.',
    linkLabel: 'PAG 33 Archive',
    linkUrl: 'https://intlpag.org/PAG33/',
  },
];
