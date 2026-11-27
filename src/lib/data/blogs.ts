export type BlogCategory =
  | "Terminology & Guides"
  | "History & Culture"
  | "Personal Essays"
  | "Mental Health"
  | "Legal & Rights"
  | "Relationships"
  | "Art & Creativity";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: {
    name: string;
    bio: string;
    pronouns: string;
  };
  category: BlogCategory;
  tags: string[];
  readingTime: number; // minutes
  publishedAt: string; // ISO date string
  updatedAt?: string;
  featuredImage: string;
  isFeatured: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "what-does-queer-mean-a-gentle-explainer",
    title: "What Does 'Queer' Mean? A Gentle Explainer",
    excerpt:
      "The word 'queer' has a complicated history — and a complicated present. Here's what it means now, who uses it, and why reclamation matters.",
    body: `The word "queer" didn't always mean what it means now. It was an insult, then a reclaimed identity, then a political stance, then a catch-all umbrella. And now it's all of those things at once, depending on who you're talking to and when.\n\nIn contemporary use, "queer" most often functions as an umbrella identity for anyone whose sexuality, gender, or both fall outside the heterosexual and cisgender norm. It's the word many of us use when the other words don't quite fit — when you're still figuring it out, when you contain multitudes, or when you want to claim community without claiming a specific box.\n\nBut it's also still a word that some LGBTQ+ people, particularly older generations, feel uncomfortable with — because for them, it was a weapon. That history is real and it matters. Using "queer" thoughtfully means understanding that context.\n\nSo what does it mean? It means whatever the person using it needs it to mean. And that flexibility is the point.`,
    author: {
      name: "Priya Nair",
      bio: "Writer, queer feminist, and lover of run-on sentences.",
      pronouns: "she/they",
    },
    category: "Terminology & Guides",
    tags: ["queer", "identity", "language", "explainer"],
    readingTime: 6,
    publishedAt: "2026-07-15",
    featuredImage: "/images/blogs/queer-explainer.jpg",
    isFeatured: true,
  },
  {
    id: "2",
    slug: "chosen-family-building-home-outside-home",
    title: "Chosen Family: Building Home Outside Home",
    excerpt:
      "For many queer people, the family you build is more real than the one you were born into. How do you find yours?",
    body: `There's a particular kind of grief that doesn't have a name — the one you feel when you realize that your family, the people you were supposed to be safest with, are not a safe place for you.\n\nMany queer people know this grief intimately. And out of it, often, something extraordinary grows: chosen family.\n\nChosen family is not a consolation prize for a broken home. It's its own kind of love — one built on recognition, on choice, on showing up not because of blood or obligation but because you want to. Because you see each other.\n\nFinding yours takes time. It takes being honest about who you are in spaces that feel a little risky. It takes letting people in slowly, testing the water. And it takes learning that you deserve to be held.\n\nYou do. And your family is out there.`,
    author: {
      name: "Arjun Mehta",
      bio: "Community organizer, amateur chef, deeply chaotic Scorpio.",
      pronouns: "he/him",
    },
    category: "Personal Essays",
    tags: ["chosen family", "community", "queer life", "belonging"],
    readingTime: 8,
    publishedAt: "2026-07-28",
    featuredImage: "/images/blogs/chosen-family.jpg",
    isFeatured: true,
  },
  {
    id: "3",
    slug: "section-377-the-aftermath-what-changed",
    title: "Section 377: The Aftermath — What Actually Changed?",
    excerpt:
      "The 2018 Supreme Court ruling decriminalized homosexuality. Eight years on, what's actually different? What still isn't?",
    body: `On September 6, 2018, the Supreme Court of India read down Section 377, ruling that it was unconstitutional to criminalize consensual same-sex relations between adults. It was a landmark moment. People wept in the streets. There were parties. There was joy.\n\nBut the law is a floor, not a ceiling. And the floor, it turns out, is not enough.\n\nEight years later: same-sex relationships are not legally recognized. Adoption rights don't exist for queer couples. Workplace discrimination has no legal remedy in most sectors. Trans people navigate a system that often requires them to perform medical procedures to access legal recognition.\n\nWhat changed? The criminal threat lifted. That's not nothing — that's real. The psychological weight of potential prosecution, the leverage that gave police over queer people's lives, is gone. Community visibility exploded. Queer spaces opened up.\n\nWhat didn't change? Almost everything structural. We have a long way to go. And the political will to go there is… not currently in evidence.\n\nThis is not a counsel of despair. It's a call to keep the work going.`,
    author: {
      name: "Sneha Iyer",
      bio: "Lawyer and legal rights advocate. Specializes in queer rights and constitutional law.",
      pronouns: "she/her",
    },
    category: "Legal & Rights",
    tags: ["Section 377", "legal", "India", "rights", "history"],
    readingTime: 11,
    publishedAt: "2026-08-01",
    featuredImage: "/images/blogs/377-aftermath.jpg",
    isFeatured: true,
  },
  {
    id: "4",
    slug: "how-to-find-a-queer-affirming-therapist-in-india",
    title: "How to Find a Queer-Affirming Therapist in India",
    excerpt:
      "Finding a therapist is hard. Finding one who won't make your queerness the problem is harder. Here's what to look for.",
    body: `Mental health care is not optional for queer people — it's often survival. But finding a therapist who understands your experience, rather than pathologizing it, is genuinely difficult in India.\n\nHere's the good news: the landscape is changing. More therapists are actively pursuing queer-competent training. There are now directories and networks specifically for this.\n\nHere's what to look for: someone who has explicitly sought out training in LGBTQ+ affirming care, who doesn't treat your queerness as the problem, who asks about your pronouns, and who creates space for you to talk about identity without redirecting you toward "treatment."\n\nHere's what to look out for: therapists who describe themselves as "neutral" on LGBTQ+ issues (neutrality is a stance), anyone who suggests that sexuality is a "lifestyle choice," and any pressure toward family reconciliation that centers your family's comfort over your safety.\n\nOur Resources directory has a curated list of affirming therapists across major cities and offering online sessions. Start there.`,
    author: {
      name: "Devika Rao",
      bio: "Clinical psychologist, queer-affirming practice, Mumbai.",
      pronouns: "she/her",
    },
    category: "Mental Health",
    tags: ["mental health", "therapy", "resources", "guide"],
    readingTime: 7,
    publishedAt: "2026-07-10",
    featuredImage: "/images/blogs/affirming-therapist.jpg",
    isFeatured: false,
  },
  {
    id: "5",
    slug: "a-brief-history-of-hijra-community-india",
    title: "A Brief History of the Hijra Community in India",
    excerpt:
      "Hijras have been part of the Indian subcontinent for thousands of years. Here's what we owe each other as a community.",
    body: `Before "transgender" was a word in the English language, hijras existed — in texts, in temples, in courts, in communities. The hijra community is one of the oldest continuously existing gender-diverse communities in the world.\n\nIn Mughal courts, hijras held positions of power — serving as advisors, guardians of the zenana, and trusted confidants. In many Hindu traditions, they are associated with Bahuchara Mata and carry ritual significance at births and weddings. Their blessings were (and in many communities, still are) considered powerful.\n\nColonialism changed this drastically. The Criminal Tribes Act of 1871 designated hijras as a "criminal tribe," essentially criminalizing their existence. This colonial-era stigma persisted, through independence, through the Constitution, through decades during which the state alternately ignored and harassed hijra communities.\n\nThe 2014 NALSA judgment was a turning point — the Supreme Court recognized transgender persons as a third gender and affirmed their rights. But as with 377, the legal recognition and the lived reality remain painfully distant.\n\nUnderstanding hijra history is not optional for those of us who claim a queer Indian identity. Their struggle is our history too.`,
    author: {
      name: "Amir Khan",
      bio: "Historian and researcher of gender in South Asian history.",
      pronouns: "they/them",
    },
    category: "History & Culture",
    tags: ["hijra", "trans history", "India", "culture"],
    readingTime: 10,
    publishedAt: "2026-06-20",
    featuredImage: "/images/blogs/hijra-history.jpg",
    isFeatured: false,
  },
  {
    id: "6",
    slug: "on-coming-out-when-there-is-no-script",
    title: "On Coming Out When There Is No Script",
    excerpt:
      "The movies give you the tearful family scene. Real life is messier, stranger, and sometimes quietly beautiful.",
    body: `Every coming out story is supposed to follow the same arc: the buildup, the confrontation, the reaction, the resolution. But real coming out is rarely so clean.\n\nFor some of us, there is no moment. We come out slowly, in pieces, to different people in different ways over years. For some, the conversation never happens — we simply begin to live differently, and our families either notice or they don't.\n\nFor some, the reaction is not a dramatic blow-up but a long, complicated silence. A mother who says "I love you" but never uses the right pronouns. A father who changes the subject whenever it comes up.\n\nAnd for some — more than you might think — the reaction is gentle and quick and loving, and the terror you carried for years turns out to have been unnecessary. Not always. But sometimes.\n\nThere is no right way to come out. There is no script. The only thing that matters is your safety, first. Everything else can be figured out after.`,
    author: {
      name: "Richa Desai",
      bio: "Writer of quiet things. Based in Bengaluru.",
      pronouns: "she/her",
    },
    category: "Personal Essays",
    tags: ["coming out", "identity", "family", "personal essay"],
    readingTime: 6,
    publishedAt: "2026-08-05",
    featuredImage: "/images/blogs/coming-out.jpg",
    isFeatured: false,
  },
];

export const featuredPosts = blogPosts.filter((p) => p.isFeatured);

export const categories: BlogCategory[] = [
  "Terminology & Guides",
  "History & Culture",
  "Personal Essays",
  "Mental Health",
  "Legal & Rights",
  "Relationships",
  "Art & Creativity",
];

export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
