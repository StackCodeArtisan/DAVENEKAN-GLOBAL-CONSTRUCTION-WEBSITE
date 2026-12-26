export type ServiceCategory =
  | "Design & Engineering"
  | "Construction & Execution"
  | "Management & Supply";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  iconName:
    | "Compass"
    | "Landmark"
    | "Columns3"
    | "ClipboardCheck"
    | "Building2"
    | "Route"
    | "HardHat"
    | "Layers"
    | "Calculator"
    | "Truck";
  summary: string;
  deliverables: string[];
}

export type ProjectCategory =
  | "All"
  | "Civil & Infrastructure"
  | "Commercial"
  | "Residential"
  | "Structural Works";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  region: "Lagos" | "Abeokuta" | "Ijebu";
  image: string;
  scope: string;
  duration: string;
  structuralSystem: string;
  summary: string;
  highlights: string[];
  isRepresentative: boolean;
}

export interface OfficeLocation {
  id: string;
  name: string;
  region: string;
  badge: string;
  address: string;
  hours: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface CeoBiographySection {
  id: string;
  number: string;
  heading: string;
  paragraphsBeforeList?: readonly string[];
  bulletItems?: readonly string[];
  paragraphsAfterList?: readonly string[];
}

export const COMPANY_INFO = {
  legalName: "DAVE NEKAN GLOBAL CONSTRUCTION NIGERIA LIMITED",
  shortName: "Dave Nekan Global",
  rcNumber: "RC: 9694392",
  ceo: {
    name: "PRINCE DAVID GBADEBOWALE ADENEKAN",
    displayName: "Prince David Gbadebowale Adenekan",
    title: "Founder & Chief Executive Officer",
    portrait: "/images/ceo-portrait.jpg",
    biographyTitle: "Biography of Prince David Gbadebowale Adenekan",
    overview:
      "Prince David Gbadebowale Adenekan is a professional, entrepreneur and business leader with interests and experience in construction, building contracting, property management, general supply and commercial enterprise. He is a dedicated individual whose professional journey reflects commitment to excellence, leadership, entrepreneurship and the development of sustainable business solutions.",
    milestones: [
      { label: "Enterprise Established", value: "2006" },
      { label: "Formally Registered", value: "2019" },
      { label: "Corporate RC", value: "9694392" },
    ],
    biographySections: [
      {
        id: "professional-background",
        number: "01",
        heading: "Professional Background and Entrepreneurship",
        paragraphsBeforeList: [
          "A significant part of his professional journey is associated with Dave Nekan Global Enterprise, an indigenous business enterprise established in 2006 and formally registered in 2019.",
          "The company was established by Prince David Gbadebowale Adenekan, as identified in its corporate profile, and operates across several areas of business, including:",
        ],
        bulletItems: [
          "Building contracting and construction services.",
          "Land and property management.",
          "General supply.",
          "General merchandise.",
          "Civil works and building solutions.",
          "Project management and construction consultancy.",
        ],
        paragraphsAfterList: [
          "Through the enterprise, he has developed experience in coordinating construction projects of different sizes, including small, medium and large-scale projects. The company's operations also cover industrial and commercial construction, specialist trade coordination, engineering solutions and design input.",
        ],
      },
      {
        id: "business-philosophy",
        number: "02",
        heading: "Business Philosophy and Corporate Vision",
        paragraphsBeforeList: [
          "Dave Nekan Global Enterprise is committed to providing value-added construction services through successful partnerships with clients. Its philosophy is built around professionalism, effective communication, quality service delivery and the establishment of lasting relationships.",
          "The company's objective is to provide clients with an assured and satisfactory experience through proper planning, effective project coordination and the successful execution of projects.",
          "Its growth and development reflect an entrepreneurial commitment to identifying opportunities, building lasting business relationships and delivering practical solutions to clients.",
        ],
      },
      {
        id: "educational-background",
        number: "03",
        heading: "Educational and Academic Background",
        paragraphsBeforeList: [
          "His educational qualifications, academic development and areas of specialization further complement his professional journey. His academic background and research interests demonstrate his commitment to knowledge, professional development and continuous improvement.",
        ],
      },
      {
        id: "personal-outlook",
        number: "04",
        heading: "Personal and Professional Outlook",
        paragraphsBeforeList: [
          "Prince David Gbadebowale Adenekan represents the values of hard work, perseverance, innovation and purposeful leadership. His involvement in business and enterprise development reflects an ambition to contribute meaningfully to society through professional services, entrepreneurship and sustainable development.",
          "He continues to value integrity, excellence, commitment and the creation of opportunities that contribute to individual and community advancement.",
          "Prince David Gbadebowale Adenekan remains committed to professional excellence, business growth and the pursuit of meaningful achievements.",
        ],
      },
    ] satisfies readonly CeoBiographySection[],
  },
  logo: "/images/company-logo.jpg",
  taglines: {
    primary: "You Dream It, We Build It.",
    secondary:
      "Building with excellence, where quality construction meets lasting results.",
  },
  phones: {
    primary: ["07015752224", "08154643440"],
    whatsappDisplay: "08061364286",
    whatsappNumberIntl: "2348061364286",
    whatsappUrl: "https://wa.me/2348061364286",
    whatsappPrefilledUrl:
      "https://wa.me/2348061364286?text=Hello%20Dave%20Nekan%20Global%20Construction,%20I%20would%20like%20to%20discuss%20a%20project.",
  },
  email: "princedavenekan@gmail.com",
  social: {
    facebook: {
      label: "Prince Dave Nekan",
      url: "https://www.facebook.com/search/top?q=Prince%20Dave%20Nekan",
    },
    instagram: {
      label: "@prince_nekanglobalenterprise",
      url: "https://www.instagram.com/prince_nekanglobalenterprise/",
    },
  },
  copyrightYear: 2026,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_TRUST_METRICS = [
  {
    value: 100,
    suffix: "%",
    label: "Safety Compliance",
    detail: "Zero-compromise HSE site protocols",
  },
  {
    value: 3,
    suffix: "",
    label: "Strategic Offices",
    detail: "Lagos, Abeokuta & Ijebu Igbo",
  },
  {
    value: 10,
    suffix: "+",
    label: "Core Disciplines",
    detail: "End-to-end engineering execution",
  },
  {
    value: 100,
    suffix: "%",
    label: "On-Time & On-Budget",
    detail: "Disciplined milestone delivery",
  },
] as const;

export const CORE_VALUES = [
  {
    title: "Budget-Focused Project Management",
    description:
      "Transparent bills of quantities, value-engineered procurement, and strict cost controls that safeguard your capital at every stage.",
  },
  {
    title: "Certified Engineering Standards",
    description:
      "Full compliance with national and international civil and structural codes, backed by soil testing, load analysis, and concrete cube verification.",
  },
  {
    title: "Durable, Verified Materials",
    description:
      "Direct sourcing of high-yield reinforcement steel, graded aggregates, and certified structural finishes built to withstand decades of use.",
  },
  {
    title: "Transparent Site Reporting",
    description:
      "Scheduled milestone inspections, photographic progress logs, and direct executive oversight whether you are on-site or in the diaspora.",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "architectural-design",
    number: "01",
    title: "Comprehensive Architectural Design",
    category: "Design & Engineering",
    iconName: "Compass",
    summary:
      "Concept-to-approval architectural plans, 3D spatial visualizations, and permit-ready working drawings tailored for modern performance.",
    deliverables: [
      "Masterplanning & 3D renderings",
      "Regulatory approval documentation",
      "MEP & interior spatial coordination",
    ],
  },
  {
    id: "civil-engineering",
    number: "02",
    title: "Civil Engineering Work",
    category: "Design & Engineering",
    iconName: "Landmark",
    summary:
      "Precision earthworks, storm drainage networks, reinforced retaining walls, and site grading engineered for resilient terrain stability.",
    deliverables: [
      "Geotechnical & site preparation",
      "Drainage culverts & flood mitigation",
      "Concrete paving & access systems",
    ],
  },
  {
    id: "structural-engineering",
    number: "03",
    title: "Structural Engineering Work",
    category: "Design & Engineering",
    iconName: "Columns3",
    summary:
      "Load-bearing design, deep raft and pile foundations, reinforced concrete framing, and heavy steelwork engineered for generational durability.",
    deliverables: [
      "Foundation & rebar detailing",
      "Structural load & seismic analysis",
      "Concrete & steel frame integrity audits",
    ],
  },
  {
    id: "construction-management",
    number: "04",
    title: "Construction Management",
    category: "Management & Supply",
    iconName: "ClipboardCheck",
    summary:
      "Single-point leadership coordinating contractors, procurement logistics, HSE compliance, and critical-path scheduling from mobilization to handover.",
    deliverables: [
      "Critical-path schedule orchestration",
      "Subcontractor QA/QC governance",
      "HSE risk & compliance management",
    ],
  },
  {
    id: "building-contracting",
    number: "05",
    title: "Building Contracting",
    category: "Construction & Execution",
    iconName: "Building2",
    summary:
      "Turnkey general contracting for commercial plazas, residential estates, institutional complexes, and industrial developments across Nigeria.",
    deliverables: [
      "Full design-build turnkey execution",
      "Residential & commercial complexes",
      "Multi-story structural construction",
    ],
  },
  {
    id: "infrastructure-construction",
    number: "06",
    title: "Infrastructure Construction",
    category: "Construction & Execution",
    iconName: "Route",
    summary:
      "Heavy civil construction covering paved road corridors, estate utility networks, perimeter security structures, and civic public works.",
    deliverables: [
      "Asphalt & rigid concrete roadworks",
      "Estate water, power & utility corridors",
      "Bridges, box culverts & walkways",
    ],
  },
  {
    id: "site-supervision",
    number: "07",
    title: "Site Supervision",
    category: "Management & Supply",
    iconName: "HardHat",
    summary:
      "Dedicated resident engineers enforcing exact drawing specifications, concrete mix ratios, reinforcement placement, and daily quality benchmarks.",
    deliverables: [
      "Daily resident engineer inspections",
      "Rebar & concrete slump verification",
      "Weekly photographic & milestone reports",
    ],
  },
  {
    id: "structural-finishing",
    number: "08",
    title: "Structural Finishing",
    category: "Construction & Execution",
    iconName: "Layers",
    summary:
      "Architectural-grade exterior cladding, precision plastering, screeding, waterproofing, glazing, and luxury executive interior fit-outs.",
    deliverables: [
      "Curtain-wall glazing & facade cladding",
      "Acoustic ceilings & premium tiling",
      "Waterproofing & protective coatings",
    ],
  },
  {
    id: "budget-project-management",
    number: "09",
    title: "Budget-Focused Project Management",
    category: "Management & Supply",
    iconName: "Calculator",
    summary:
      "Disciplined cost engineering, transparent milestone valuation, and waste elimination designed to maximize asset quality within fixed budgets.",
    deliverables: [
      "Detailed BOQ & cost benchmarking",
      "Milestone-based disbursement tracking",
      "Value engineering without compromise",
    ],
  },
  {
    id: "general-supplier-merchandise",
    number: "10",
    title: "General Supplier / Merchandise",
    category: "Management & Supply",
    iconName: "Truck",
    summary:
      "Reliable bulk procurement and timely site delivery of quality construction materials, aggregates, reinforcement steel, and engineering merchandise.",
    deliverables: [
      "Certified steel, cement & sharp sand",
      "Granite, blocks & finishing materials",
      "Direct site logistics across SW Nigeria",
    ],
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: "lagos",
    name: "Lagos Office",
    region: "Lagos State",
    badge: "Commercial Hub",
    address: "158/162 Igando Road, Bakare Bus Stop, Ikotun, Lagos State",
    hours: "Mon – Sat: 8:00 AM – 6:00 PM",
  },
  {
    id: "abeokuta",
    name: "Abeokuta Office",
    region: "Ogun State",
    badge: "Ogun Central",
    address:
      "Shop 3, Jojo Block Industry, behind Osiele Market, Osiele, Abeokuta, Ogun State",
    hours: "Mon – Sat: 8:00 AM – 6:00 PM",
  },
  {
    id: "ijebu",
    name: "Ijebu Office",
    region: "Ogun State",
    badge: "Ogun East",
    address:
      "Behind Kegbo Pry. Schl., Opp. Abraham Adesanya Polytechnic, Ijebu Igbo, Ogun State",
    hours: "Mon – Sat: 8:00 AM – 6:00 PM",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ikotun-commercial-plaza",
    title: "Metropolitan Commercial Plaza & Office Complex",
    category: "Commercial",
    location: "Ikotun Axis, Lagos State",
    region: "Lagos",
    image: "/images/project-commercial.jpg",
    scope: "Architectural Design, Structural Frame & Turnkey Contracting",
    duration: "14 Months",
    structuralSystem: "Reinforced Concrete Frame & Curtain-Wall Glazing",
    summary:
      "A multi-story mixed-use commercial headquarters featuring high-load floor plates, double-glazed aluminum curtain walls, underground water retention, and energy-efficient MEP integration.",
    highlights: [
      "Deep raft foundation engineered for high water-table Lagos terrain",
      "Full structural supervision with independent concrete cube strength testing",
      "Delivered on schedule under budget-focused milestone tracking",
    ],
    isRepresentative: true,
  },
  {
    id: "ogun-arterial-drainage",
    title: "Arterial Road Corridor & Storm Drainage Infrastructure",
    category: "Civil & Infrastructure",
    location: "Osiele – Abeokuta Corridor, Ogun State",
    region: "Abeokuta",
    image: "/images/project-infrastructure.jpg",
    scope: "Civil Engineering, Earthworks & Reinforced Culverts",
    duration: "10 Months",
    structuralSystem: "Rigid Concrete Pavement & Precast Box Culverts",
    summary:
      "Comprehensive civil engineering and estate access infrastructure incorporating heavy-duty sub-base stabilization, reinforced concrete side drains, and multi-span box culverts.",
    highlights: [
      "Engineered storm-water hydraulic profiling for zero seasonal flooding",
      "Heavy earthmoving and compacted laterite-granite base course",
      "Long-span reinforced concrete walkways and perimeter curbing",
    ],
    isRepresentative: true,
  },
  {
    id: "luxury-residential-enclave",
    title: "Contemporary Detached Residential Villa Enclave",
    category: "Residential",
    location: "Lagos Mainland Development, Lagos State",
    region: "Lagos",
    image: "/images/project-residential.jpg",
    scope: "Full Architectural Design, Building Contracting & Finishing",
    duration: "11 Months",
    structuralSystem: "Cantilevered Reinforced Concrete & Contemporary Masonry",
    summary:
      "Turnkey residential development of modern 5-bedroom detached duplexes with dramatic cantilevered slabs, warm timber soffits, interlocked estate paving, and bespoke interior finishes.",
    highlights: [
      "Bespoke architectural working drawings & 3D client walkthroughs",
      "High-precision waterproofing and exterior weather-shield cladding",
      "Turnkey structural finishing including acoustic ceilings and custom lighting",
    ],
    isRepresentative: true,
  },
  {
    id: "industrial-logistics-hub",
    title: "Wide-Span Industrial Warehouse & Steel Portal Hub",
    category: "Structural Works",
    location: "Abeokuta Industrial Axis, Ogun State",
    region: "Abeokuta",
    image: "/images/project-structural.jpg",
    scope: "Structural Engineering, Heavy Steelwork & Reinforced Slabs",
    duration: "9 Months",
    structuralSystem: "Fabricated Steel Portal Frame & Heavy-Load Pad Footings",
    summary:
      "Clear-span industrial warehousing and material distribution hub designed for heavy forklift axle loads, featuring precision-anchored steel I-beams and laser-leveled concrete floor slabs.",
    highlights: [
      "Heavy-duty fiber-reinforced concrete industrial slab",
      "Anti-corrosion primed structural steel roof trusses and bracing",
      "Direct bulk materials supply and logistics coordination",
    ],
    isRepresentative: true,
  },
  {
    id: "ijebu-academic-complex",
    title: "Institutional Academic & Civic Administrative Complex",
    category: "Civil & Infrastructure",
    location: "Ijebu Igbo Axis, Ogun State",
    region: "Ijebu",
    image: "/images/project-civic.jpg",
    scope: "Construction Management, Site Supervision & Contracting",
    duration: "13 Months",
    structuralSystem: "Colonnaded Reinforced Concrete Monolithic Frame",
    summary:
      "Purpose-built institutional facility engineered for high daily foot traffic, combining naturally ventilated concrete colonnades, durable stone stairways, and modern administrative suites.",
    highlights: [
      "Strict daily resident engineer QA/QC site supervision",
      "Low-maintenance architectural concrete and recessed sun-shading facade",
      "Transparent phased procurement matching institutional budget windows",
    ],
    isRepresentative: true,
  },
  {
    id: "executive-atrium-finishing",
    title: "Corporate Headquarters Atrium & Structural Finishing",
    category: "Structural Works",
    location: "Lagos Commercial District, Lagos State",
    region: "Lagos",
    image: "/images/project-finishing.jpg",
    scope: "Structural Finishing, Glazing & Executive Fit-Out",
    duration: "6 Months",
    structuralSystem: "Architectural Stone, Structural Glass & Acoustic Coffers",
    summary:
      "Precision structural finishing and executive lobby transformation featuring honed stone flooring, structural glass balustrades, recessed linear architectural lighting, and custom wood acoustics.",
    highlights: [
      "Millimeter-accurate floor screeding and large-format stone installation",
      "Tempered structural glass balustrades and brushed stainless anchors",
      "Handed over defect-free after comprehensive snag-list sign-off",
    ],
    isRepresentative: true,
  },
];

export const EXECUTION_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation & Architectural Design",
    subtitle: "Discovery & Blueprints",
    description:
      "We assess your site, project objectives, and regulatory requirements—translating your vision into detailed architectural drawings and 3D concepts.",
    deliverable: "Site Feasibility & Architectural Package",
  },
  {
    step: "02",
    title: "Budget Planning & Structural Engineering",
    subtitle: "Cost & Load Precision",
    description:
      "Our engineers complete structural load calculations, foundation detailing, and transparent Bills of Quantities engineered for cost discipline.",
    deliverable: "Certified Structural Drawings & Fixed BOQ",
  },
  {
    step: "03",
    title: "Site Execution & Quality Supervision",
    subtitle: "Build & QA/QC Control",
    description:
      "Mobilized site teams execute civil, structural, and contracting works under strict daily resident-engineer supervision and HSE compliance.",
    deliverable: "Milestone Progress Reports & QA Sign-Offs",
  },
  {
    step: "04",
    title: "Structural Finishing & Handover",
    subtitle: "Refinement & Delivery",
    description:
      "From architectural facade finishing to final MEP commissioning and snag clearance, we hand over a durable, ready-to-occupy asset.",
    deliverable: "As-Built Documentation & Final Keys",
  },
];
