export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  cover: string;
  month: string; // e.g. "August 2026"
  year: number;
  genre: string[];
  blurb: string;
  discussionDate?: string;
  joinLink?: string;
  isCurrentMonth: boolean;
  amazonLink?: string;
  goodreadsLink?: string;
};

export const books: Book[] = [
  {
    id: "1",
    slug: "the-god-of-small-things",
    title: "The God of Small Things",
    author: "Arundhati Roy",
    cover: "/images/books/god-of-small-things.jpg",
    month: "August 2026",
    year: 2026,
    genre: ["Literary Fiction", "Indian Literature", "Family"],
    blurb:
      "A landmark novel about forbidden love, caste, and the small things that rip families apart. Roy's prose is devastating and beautiful in equal measure. We're reading it through the lens of how silence operates — and what happens when it breaks.",
    discussionDate: "2026-08-29",
    joinLink: "https://docs.google.com/forms/d/e/1FAIpQLSfqHSL-yOQJNPjbBlrMqibWm53XNX8XulgUTOJhMtEwA4yRYQ/viewform?usp=header",
    isCurrentMonth: true,
    goodreadsLink: "https://www.goodreads.com/book/show/9777.The_God_of_Small_Things",
  },
  {
    id: "2",
    slug: "giovanni-room",
    title: "Giovanni's Room",
    author: "James Baldwin",
    cover: "/images/books/giovannis-room.jpg",
    month: "July 2026",
    year: 2026,
    genre: ["Literary Fiction", "Queer Literature", "American Literature"],
    blurb:
      "James Baldwin's slim, devastating novel about a man who cannot admit who he loves. It's a book about shame, desire, and what happens to us when we refuse ourselves.",
    isCurrentMonth: false,
    goodreadsLink: "https://www.goodreads.com/book/show/4000.Giovanni_s_Room",
  },
  {
    id: "3",
    slug: "a-little-life",
    title: "A Little Life",
    author: "Hanya Yanagihara",
    cover: "/images/books/a-little-life.jpg",
    month: "June 2026",
    year: 2026,
    genre: ["Literary Fiction", "Queer Literature", "Trauma"],
    blurb:
      "One of the most emotionally devastating books in recent memory — a story about four friends in New York, trauma, survival, and the complicated nature of love and care.",
    isCurrentMonth: false,
    goodreadsLink: "https://www.goodreads.com/book/show/22822858-a-little-life",
  },
  {
    id: "4",
    slug: "paul-takes-the-form-of-a-mortal-girl",
    title: "Paul Takes the Form of a Mortal Girl",
    author: "Andrea Lawlor",
    cover: "/images/books/paul-takes-the-form.jpg",
    month: "May 2026",
    year: 2026,
    genre: ["Literary Fiction", "Trans Literature", "Queer Literature"],
    blurb:
      "Paul is a shapeshifter — literally. A genre-bending, genderqueer romp through 1990s queer America that's joyful and political and strange in all the best ways.",
    isCurrentMonth: false,
    goodreadsLink: "https://www.goodreads.com/book/show/36300006-paul-takes-the-form-of-a-mortal-girl",
  },
  {
    id: "5",
    slug: "the-vanishing-half",
    title: "The Vanishing Half",
    author: "Brit Bennett",
    cover: "/images/books/vanishing-half.jpg",
    month: "April 2026",
    year: 2026,
    genre: ["Literary Fiction", "Race", "Identity"],
    blurb:
      "Twin sisters who take radically different paths — one passes for white, one stays in her Black community. A novel about identity, race, and the selves we choose to perform.",
    isCurrentMonth: false,
    goodreadsLink: "https://www.goodreads.com/book/show/51791252-the-vanishing-half",
  },
];

export const currentBook = books.find((b) => b.isCurrentMonth);
export const archivedBooks = books.filter((b) => !b.isCurrentMonth);
