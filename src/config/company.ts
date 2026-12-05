export const company = {
  name: "Greensolve",
  tagline: "Sustainable Innovation",
  legalName: null as string | null,
  contact: {
    phone: null as string | null,
    email: null as string | null,
    address: null as string | null,
    whatsapp: null as string | null,
  },
  social: [] as { label: string; url: string }[],
  website: process.env.NEXT_PUBLIC_SITE_URL || null,
};
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Project Management", href: "/project-management" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "Contact", href: "/contact" },
];
export type BusinessLine = {
  name: string;
  description: string;
  launchStatus: "active" | "unlaunched";
  marketValidation: "client-confirmed-focus" | "pending" | "validated";
  publicVisibility: boolean;
  approvedForPublication: boolean;
  route?: string;
  services: { name: string; approval: "pending" | "approved" }[];
  images: string[];
  contact: typeof company.contact;
};
export const businessLines: BusinessLine[] = [
  {
    name: "Construction Project Management",
    description:
      "A sustainability-led perspective on construction project management.",
    launchStatus: "active",
    marketValidation: "client-confirmed-focus",
    publicVisibility: true,
    approvedForPublication: true,
    route: "/project-management",
    services: [
      "Project Planning",
      "Project Coordination",
      "Contractor & Stakeholder Coordination",
      "Project Scheduling",
      "Progress Monitoring",
      "Budget & Cost Monitoring",
      "Project Reporting",
      "Sustainability Considerations",
    ].map((name) => ({ name, approval: "pending" })),
    images: ["/images/construction.webp"],
    contact: company.contact,
  },
];
// Add future divisions only after client instruction. The legal objects are not a service catalogue.
export const publicBusinessLines = businessLines.filter(
  (line) =>
    line.publicVisibility &&
    line.approvedForPublication &&
    line.launchStatus === "active" &&
    line.marketValidation !== "pending",
);
export const editorialImages = [
  {
    src: "/images/construction.webp",
    alt: "Concrete structure and timber formwork at an active construction site",
    label: "From intention to structure",
    author: "d c",
    source: "https://unsplash.com/photos/TtxBWGfAnAA",
  },
  {
    src: "/images/architecture.webp",
    alt: "Precise white concrete architecture beneath a clear sky",
    label: "Consider every detail",
    author: "Pierre Châtel-Innocenti",
    source: "https://unsplash.com/photos/BK00-RIxFLc",
  },
  {
    src: "/images/structure.webp",
    alt: "A tower crane above the concrete frame of a building under construction",
    label: "Coordinate the bigger picture",
    author: "Nadiia Ganzhyi",
    source: "https://unsplash.com/photos/k2ojxATOo8U",
  },
];
export const proposedFramework = {
  approval: "pending-client-review",
  steps: [
    {
      title: "Understand the project",
      text: "Start with your objectives, the site context and what matters most.",
    },
    {
      title: "Define requirements",
      text: "Discuss responsibilities, constraints and the support your project needs.",
    },
    {
      title: "Establish the approach",
      text: "Agree a management scope, communication plan and priorities.",
    },
    {
      title: "Coordinate implementation",
      text: "Connect the people, activities and information within the agreed scope.",
    },
    {
      title: "Monitor & communicate",
      text: "Review progress and keep decisions informed as the project develops.",
    },
  ],
};
