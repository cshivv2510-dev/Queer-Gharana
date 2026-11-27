export type ResourceCategory = "mental-health" | "legal" | "safe-spaces";

export type Resource = {
  id: string;
  name: string;
  category: ResourceCategory;
  description: string;
  city: string | "Online";
  isOnline: boolean;
  link?: string;
  phone?: string;
  email?: string;
  tags: string[];
};

export const resources: Resource[] = [
  // Mental Health
  {
    id: "mh-1",
    name: "iCall",
    category: "mental-health",
    description:
      "Free counselling and mental health support, including LGBTQ+ affirming counsellors. Run by TISS.",
    city: "Online",
    isOnline: true,
    link: "https://icallhelpline.org",
    phone: "9152987821",
    tags: ["free", "online", "counselling", "LGBTQ+ affirming"],
  },
  {
    id: "mh-2",
    name: "Vandrevala Foundation Helpline",
    category: "mental-health",
    description:
      "24/7 mental health helpline with trained counsellors. Anonymous and free.",
    city: "Online",
    isOnline: true,
    phone: "1860-2662-345",
    tags: ["24/7", "free", "crisis", "helpline"],
  },
  {
    id: "mh-3",
    name: "Mpower",
    category: "mental-health",
    description:
      "Queer-competent therapy and psychiatry services. Sliding scale fees available.",
    city: "Mumbai",
    isOnline: false,
    link: "https://mpowerminds.com",
    tags: ["therapy", "psychiatry", "sliding scale", "Mumbai"],
  },
  {
    id: "mh-4",
    name: "Healthy Mind Clinic",
    category: "mental-health",
    description:
      "LGBTQ+ affirming psychological services. Dr. Meera Kapoor is openly queer-friendly.",
    city: "Bengaluru",
    isOnline: false,
    link: "https://healthymindclinic.in",
    tags: ["therapy", "affirming", "Bengaluru"],
  },
  {
    id: "mh-5",
    name: "The Mind Clan",
    category: "mental-health",
    description:
      "Curated directory of therapists across India who are LGBTQ+ affirming. Use their filter to find your match.",
    city: "Online",
    isOnline: true,
    link: "https://themindclan.com",
    tags: ["directory", "online", "affirming", "nationwide"],
  },
  // Legal
  {
    id: "lg-1",
    name: "Lawyers Collective",
    category: "legal",
    description:
      "Pioneer in LGBTQ+ legal rights in India. Free legal aid and advocacy.",
    city: "Mumbai",
    isOnline: false,
    link: "https://lawyerscollective.org",
    email: "info@lawyerscollective.org",
    tags: ["legal aid", "free", "advocacy", "Mumbai"],
  },
  {
    id: "lg-2",
    name: "Alternative Law Forum (ALF)",
    category: "legal",
    description:
      "Critical legal practice with active work on queer rights and civil liberties.",
    city: "Bengaluru",
    isOnline: false,
    link: "https://altlawforum.org",
    tags: ["legal", "civil liberties", "Bengaluru"],
  },
  {
    id: "lg-3",
    name: "PUCL — Karnataka",
    category: "legal",
    description:
      "People's Union for Civil Liberties. Provides legal support for discrimination and rights violations.",
    city: "Bengaluru",
    isOnline: false,
    link: "https://puclkarnataka.org",
    tags: ["civil liberties", "rights", "legal aid", "Bengaluru"],
  },
  {
    id: "lg-4",
    name: "Nazariya",
    category: "legal",
    description:
      "Queer feminist resource group offering legal guidance and documentation support.",
    city: "Delhi",
    isOnline: false,
    link: "https://nazariya.in",
    tags: ["feminist", "queer", "legal guidance", "Delhi"],
  },
  // Safe Spaces
  {
    id: "ss-1",
    name: "Humsafar Trust",
    category: "safe-spaces",
    description:
      "One of India's oldest LGBTQ+ organizations. Drop-in centre, counselling, and community space.",
    city: "Mumbai",
    isOnline: false,
    link: "https://humsafar.org",
    tags: ["drop-in", "community", "counselling", "Mumbai"],
  },
  {
    id: "ss-2",
    name: "Swabhava",
    category: "safe-spaces",
    description:
      "LGBTQ+ counselling and support centre offering a welcoming physical space.",
    city: "Bengaluru",
    isOnline: false,
    link: "https://swabhava.org",
    tags: ["drop-in", "counselling", "community", "Bengaluru"],
  },
  {
    id: "ss-3",
    name: "Café Neel",
    category: "safe-spaces",
    description:
      "Queer-friendly café and community space. Regular events and meetups. Allies explicitly welcome.",
    city: "Delhi",
    isOnline: false,
    tags: ["café", "community space", "events", "Delhi"],
  },
  {
    id: "ss-4",
    name: "SAATHII",
    category: "safe-spaces",
    description:
      "Solidarity and Action Against The HIV Infection in India — community support across multiple cities.",
    city: "Online",
    isOnline: true,
    link: "https://saathii.org",
    tags: ["health", "community", "nationwide", "online"],
  },
  {
    id: "ss-5",
    name: "LABIA — A Queer Feminist LBT Collective",
    category: "safe-spaces",
    description:
      "Community collective offering support groups, peer counselling, and safe physical space.",
    city: "Mumbai",
    isOnline: false,
    link: "https://labiacollective.org",
    tags: ["LBT", "feminist", "support group", "Mumbai"],
  },
];

export function getResourcesByCategory(category: ResourceCategory): Resource[] {
  return resources.filter((r) => r.category === category);
}

export const resourceCategories: {
  id: ResourceCategory;
  label: string;
  description: string;
  icon: string;
  slug: string;
}[] = [
  {
    id: "mental-health",
    label: "Mental Health",
    description: "Affirming therapists, counsellors, and crisis support lines",
    icon: "🧠",
    slug: "/resources/mental-health",
  },
  {
    id: "legal",
    label: "Legal Support",
    description: "Rights, documentation, and legal aid for queer people",
    icon: "⚖️",
    slug: "/resources/legal",
  },
  {
    id: "safe-spaces",
    label: "Safe Spaces",
    description: "Physical and digital spaces where you can be fully yourself",
    icon: "🏡",
    slug: "/resources/safe-spaces",
  },
];
