export type Event = {
  id: string;
  slug: string;
  title: string;
  date: string; // ISO string
  time?: string;
  endTime?: string;
  location: string;
  isOnline: boolean;
  platform?: string; // e.g. "Zoom", "Google Meet"
  description: string;
  fullDescription: string;
  category: "workshop" | "social" | "book-club" | "panel" | "celebration";
  rsvpLink: string;
  image?: string;
  isFeatured: boolean;
  isPast: boolean;
  capacity?: number;
  host: string;
  gallery?: { src: string; caption: string }[];
  status?: "confirmed" | "upcoming";
};

export const events: Event[] = [
  {
    id: "1",
    slug: "queer-inside-out",
    title: "Queer Inside Out",
    date: "2027-01-24",
    location: "Vashi",
    isOnline: false,
    description: "A facilitated group workshop, where queer folks unpack past experiences, unprocessed emotions and learn therapeutic exercises together.",
    fullDescription: "A facilitated group workshop, where queer folks unpack past experiences, unprocessed emotions and learn therapeutic exercises together.",
    category: "workshop",
    rsvpLink: "https://forms.gle/kWpiSzUgTeVvYxT37",
    image: "/events/QUEER_INSIDE_OUT.png",
    isFeatured: true,
    isPast: false,
    host: "Queer Gharana",
    status: "upcoming",
  },
  {
    id: "2",
    slug: "queer-christmas-dinner",
    title: "Queer Christmas Dinner",
    date: "2026-12-24",
    location: "Brew House Cafe, Belapur",
    isOnline: false,
    description: "A Christmas dinner to bring the queer family closer, enjoy delicious food, and unpack secret santa gifts.",
    fullDescription: "A Christmas dinner to bring the queer family closer, enjoy delicious food, and unpack secret santa gifts.",
    category: "celebration",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/QG_Christmas.jpg",
    isPast: true,
    host: "Queer Gharana",
    status: "confirmed",
  },
  {
    id: "3",
    slug: "gharana-ka-sangeet",
    title: "Gharana Ka Sangeet",
    date: "2026-11-29",
    location: "Zone Out, Kharghar",
    isOnline: false,
    description: "A karaoke event for queer folks to sing their hearts out together and build friendships and shared music tastes.",
    fullDescription: "A karaoke event for queer folks to sing their hearts out together and build friendships and shared music tastes.",
    category: "celebration",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/QG_Karaoke.jpg",
    isPast: true,
    host: "Queer Gharana",
  },
  {
    id: "4",
    slug: "queer-bowling",
    title: "Queer Bowling",
    date: "2026-10-03",
    location: "Timezone, Inorbit Mall, Vashi",
    isOnline: false,
    description: "A fun bowling meetup filled with friendly competition, good food, great conversations, and lots of laughs!",
    fullDescription: "A fun bowling meetup filled with friendly competition, good food, great conversations, and lots of laughs!",
    category: "social",
    rsvpLink: "",
    isFeatured: false,
    isPast: true,
    host: "Queer Gharana",
  },
  {
    id: "5",
    slug: "the-library-room-events",
    title: "The Library Room Events",
    date: "2026-09-06",
    location: "The Old Postman Bookstore, Vashi",
    isOnline: false,
    description: "The Library Room events continue to discuss queer literature across the internet, reading a webtoon this time.",
    fullDescription: "The Library Room events continue to discuss queer literature across the internet, reading a webtoon this time.",
    category: "book-club",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/LR_2.jpg",
    isPast: true,
    host: "The Library Room",
  },
  {
    id: "6",
    slug: "the-library-room-launch",
    title: "The Library Room launch",
    date: "2026-08-09",
    location: "Turn A Page Library, Nerul",
    isOnline: false,
    description: "Queer Gharana launched The Library Room, a book club, for queer folks to come together, read and discuss queer literature, starting with The Cemetery Boys.",
    fullDescription: "Queer Gharana launched The Library Room, a book club, for queer folks to come together, read and discuss queer literature, starting with The Cemetery Boys.",
    category: "book-club",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/LR_1.jpg",
    isPast: true,
    host: "The Library Room",
  },
  {
    id: "7",
    slug: "sanjay-gandhi-national-park-outing",
    title: "Sanjay Gandhi National Park Outing",
    date: "2026-08-01",
    location: "Sanjay Gandhi National Park",
    isOnline: false,
    description: "A short trek through the nature and hills of SGNP with queer folks.",
    fullDescription: "A short trek through the nature and hills of SGNP with queer folks.",
    category: "social",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/SGNP.jpg",
    isPast: true,
    host: "Queer Gharana",
  },
  {
    id: "8",
    slug: "hello-fellow-queers",
    title: "Hello, fellow queers",
    date: "2026-07-19",
    location: "Google Meet",
    isOnline: true,
    platform: "Google Meet",
    description: "An online meet held, to welcome new members, have deep conversations and play online games.",
    fullDescription: "An online meet held, to welcome new members, have deep conversations and play online games.",
    category: "social",
    rsvpLink: "",
    isFeatured: false,
    isPast: true,
    host: "Queer Gharana",
  },
  {
    id: "9",
    slug: "queer-gharana-meet-and-greet",
    title: "Queer Gharana Meet and Greet",
    date: "2026-06-14",
    location: "Sisola Coffee House, Seawoods",
    isOnline: false,
    description: "Queer Gharana's first ever event, where friends and strangers came together to talk, eat and get to know each other.",
    fullDescription: "Queer Gharana's first ever event, where friends and strangers came together to talk, eat and get to know each other.",
    category: "social",
    rsvpLink: "",
    isFeatured: false,
    image: "/events/QG_1.jpg",
    isPast: true,
    host: "Queer Gharana",
  },
];

export const unofficialEvents = [
  "Tinder",
  "Yuva",
  "Satarangi Mela",
  "Leo Club",
  "Hangouts",
];

export const officialArchiveClassifications = [
  "First QG meet",
  "Online G meet",
  "SGNP",
  "Library Room 1 – Cemetery Boys",
  "Library Room 2 – Night Owls",
  "Bowling",
  "Library Room 3 – Hani and Ishu",
  "Queer Karaoke",
  "Library Room Online – Orlando 1",
  "Library Room Online – Orlando 2",
  "Christmas",
];

export const upcomingEvents = events
  .filter((event) => !event.isPast)
  .sort((a, b) => a.date.localeCompare(b.date));
export const pastEvents = events
  .filter((event) => event.isPast)
  .sort((a, b) => b.date.localeCompare(a.date));
export const nextUpcomingEvent = upcomingEvents.find(
  (event) => event.slug === "queer-inside-out"
);
