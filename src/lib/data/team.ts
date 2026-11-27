export type TeamMember = {
  id: string;
  name: string;
  role: string;
  pronouns: string;
  bio: string;
  photo: string;
  instagram?: string;
  twitter?: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Kavya Sharma",
    role: "Founder & Community Lead",
    pronouns: "she/her",
    bio: "Kavya started Queer Gharana in 2023 out of frustration at the gap between queer visibility and queer support. She believes community is the most political act there is. Based in Mumbai, she organizes, writes, and makes a lot of chai.",
    photo: "/images/team/kavya.jpg",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },
  {
    id: "2",
    name: "Rohan Menon",
    role: "Events & Partnerships",
    pronouns: "he/him",
    bio: "Rohan produces the Queer Gharana events calendar — which is his way of saying he emails venues until they say yes. He's been a queer community organizer in Mumbai for six years and genuinely loves spreadsheets.",
    photo: "/images/team/rohan.jpg",
    instagram: "https://instagram.com",
  },
  {
    id: "3",
    name: "Tara Krishnan",
    role: "The Library Room, Curator",
    pronouns: "she/they",
    bio: "Tara runs The Library Room and has opinions about every book ever written. She studied English literature and did not expect that to be useful, but here we are. She picks each month's book with an embarrassing amount of care.",
    photo: "/images/team/tara.jpg",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },
  {
    id: "4",
    name: "Zaid Khan",
    role: "Content & Blog Editor",
    pronouns: "he/they",
    bio: "Zaid edits the Queer Gharana blog and writes about queer Muslim identity, pop culture, and the absurdity of being alive. He thinks clear writing is a form of respect.",
    photo: "/images/team/zaid.jpg",
    twitter: "https://twitter.com",
  },
  {
    id: "5",
    name: "Divya Pillai",
    role: "Resources & Support Lead",
    pronouns: "she/her",
    bio: "Divya maintains the resources directory — which means spending a lot of time making sure every listing is real, current, and actually helpful. She comes from a social work background and takes the care in community care seriously.",
    photo: "/images/team/divya.jpg",
    instagram: "https://instagram.com",
  },
];
