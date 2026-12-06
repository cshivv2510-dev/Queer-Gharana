export type Event = {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO string
  time: string;
  endTime?: string;
  location: string;
  isOnline: boolean;
  platform?: string; // e.g. "Zoom", "Google Meet"
  description: string;
  fullDescription: string;
  category: "workshop" | "social" | "book-club" | "panel" | "celebration";
  rsvpLink: string;
  image: string;
  isFeatured: boolean;
  isPast: boolean;
  capacity?: number;
  host: string;
};

export const events: Event[] = [
  {
    id: "1",
    slug: "queer-aasman-zine-workshop",
    title: "Queer Aasman: Zine-Making Workshop",
    date: "2026-08-22",
    time: "4:00 PM",
    endTime: "7:00 PM",
    location: "Majlis Café, Bandra West, Mumbai",
    isOnline: false,
    description:
      "Make something with your hands. Make it queer. We're hosting an in-person zine-making workshop — bring your stories, your rage, your tenderness.",
    fullDescription:
      "Zines are the original queer publishing medium. Come spend a Saturday afternoon cutting, pasting, drawing, and writing your way into something real. All materials provided. All skill levels welcome. All vibes encouraged. This is a no-performance zone — come as you are, make what you want.\n\nThe session will be facilitated by Zainab Shaikh, artist and longtime zine collective member. Light snacks and chai provided.",
    category: "workshop",
    rsvpLink: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
    image: "/images/events/zine-workshop.jpg",
    isFeatured: true,
    isPast: true,
    capacity: 20,
    host: "Queer Gharana",
  },
  {
    id: "2",
    slug: "library-room-august-session",
    title: "The Library Room — August Book Session",
    date: "2026-08-29",
    time: "6:30 PM",
    endTime: "8:30 PM",
    location: "Online",
    isOnline: true,
    platform: "Google Meet",
    description:
      "Our monthly book club meets again! This month we're discussing 'The God of Small Things' and its radical tenderness.",
    fullDescription:
      "Our monthly Library Room gathering — part book discussion, part safe space, part excuse to talk to queer readers from across the country. This month we're discussing Arundhati Roy's The God of Small Things, with a special focus on the way it handles forbidden love, caste, and silence.\n\nCome having read at least the first half. No spoiler-free zone here — we go all in. Discussion is facilitated with care; everyone gets to speak.",
    category: "book-club",
    rsvpLink: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
    image: "/images/events/library-session.jpg",
    isFeatured: true,
    isPast: true,
    capacity: 40,
    host: "The Library Room",
  },
  {
    id: "3",
    slug: "mental-health-panel-navigating-family",
    title: "Navigating Family: A Mental Health Conversation",
    date: "2026-09-05",
    time: "5:00 PM",
    endTime: "7:00 PM",
    location: "Online",
    isOnline: true,
    platform: "Zoom",
    description:
      "A panel conversation with queer-affirming therapists on navigating family dynamics, estrangement, chosen family, and protecting your peace.",
    fullDescription:
      "Family is complicated — especially when the family you were born into doesn't see you. This panel brings together three queer-affirming mental health professionals to talk honestly about the strategies, scripts, and support systems that actually help.\n\nTopics will include: setting boundaries without cutting off, chosen family structures, grief after estrangement, and when to prioritize your mental health over family expectations. There will be a live Q&A portion. All questions can be submitted anonymously.",
    category: "panel",
    rsvpLink: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
    image: "/images/events/mental-health-panel.jpg",
    isFeatured: true,
    isPast: true,
    capacity: 100,
    host: "Queer Gharana",
  },
  {
    id: "4",
    slug: "queer-diwali-celebration-2026",
    title: "Queer Diwali ✨",
    date: "2026-10-18",
    time: "7:00 PM",
    endTime: "11:00 PM",
    location: "The Habitat, Lower Parel, Mumbai",
    isOnline: false,
    description:
      "It's the festival of lights, and we're bringing our full selves. An evening of food, drag, live music, and community.",
    fullDescription:
      "Because Diwali belongs to us too. Join us for an evening of celebration that's as loud and joyful and warm as we are. Expect: a drag performance from local queens, live Sufi music, a potluck element (bring a dish if you can!), and the general chaos of a hundred queer people in a room together.\n\nDress code: your favourite festive anything. Bring your whole self. No cover charge — donations welcome.",
    category: "celebration",
    rsvpLink: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
    image: "/images/events/diwali.jpg",
    isFeatured: false,
    isPast: true,
    host: "Queer Gharana",
  },
  {
    id: "5",
    slug: "pride-month-community-walk-2026",
    title: "Pride Community Walk — Mumbai 2026",
    date: "2026-01-25",
    time: "10:00 AM",
    location: "August Kranti Maidan, Mumbai",
    isOnline: false,
    description:
      "We walked. We chanted. We held space for each other. Thank you to everyone who came.",
    fullDescription:
      "A recap of our Pride 2026 community walk. We brought 200+ community members together at August Kranti Maidan for a morning of visibility, solidarity, and joy. Queer Gharana facilitated a safe walking group with buddy systems and mental health support on-call.",
    category: "social",
    rsvpLink: "",
    image: "/images/events/pride-walk.jpg",
    isFeatured: false,
    isPast: true,
    host: "Queer Gharana",
  },
];

export const upcomingEvents = events.filter((e) => !e.isPast);
export const pastEvents = events.filter((e) => e.isPast);
export const featuredEvents = events.filter((e) => e.isFeatured && !e.isPast);
