export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  illustrator?: string;
  cover: string;
  month: string; // e.g. "August 2026"
  year: number;
  genre: string[];
  blurb: string;
  discussionDate?: string;
  meetupDates?: string[];
  joinLink?: string;
  isCurrentMonth: boolean;
  amazonLink?: string;
  goodreadsLink?: string;
};

export const books: Book[] = [
  {
    id: "1",
    slug: "cemetery-boys",
    title: "Cemetery Boys",
    author: "Aiden Thomas",
    cover: "/Queer-Gharana/library-room/book-covers/cemetery_boys.jpeg",
    month: "July 2026",
    year: 2026,
    genre: ["Supernatural", "MLM Romance", "POC Rep"],
    blurb: "Our first meet! Had a lot of fun meeting everyone, with an energetic discussion, and a fun game to end it all!",
    meetupDates: ["Sunday, 9th August, 2026"],
    isCurrentMonth: false,
  },
  {
    id: "2",
    slug: "night-owls-summer-skies",
    title: "Night Owls & Summer Skies (Webtoon)",
    author: "Rebecca Sullivan",
    illustrator: "TIKKLIL",
    cover: "/Queer-Gharana/library-room/book-covers/night_owls.jpeg",
    month: "August 2026",
    year: 2026,
    genre: ["Sapphic", "Coming of Age/YA Fiction"],
    blurb: "A cozy meetup in a hidden bookstore, w many more new people! New shows discovered, new movies on our lists, and new books burning a hole in our pockets!",
    meetupDates: ["Sunday, 6th September, 2026"],
    isCurrentMonth: false,
  },
  {
    id: "3",
    slug: "hani-and-ishu-guide-to-fake-dating",
    title: "Hani & Ishu's Guide to Fake Dating",
    author: "Adiba Jagirdar",
    cover: "/Queer-Gharana/library-room/book-covers/hani_ishu.jpeg",
    month: "September - October 2026",
    year: 2026,
    genre: ["Sapphic", "Coming of Age", "Romance", "Fiction"],
    blurb: "An small meet in a cute little park gazebo, with discussions that went way off topic (more than usual). Ending w a little surprise!",
    meetupDates: [],
    isCurrentMonth: false,
  },
  {
    id: "4",
    slug: "orlando",
    title: "Orlando",
    author: "Virginia Woolf",
    cover: "/Queer-Gharana/library-room/book-covers/orlando.jpeg",
    month: "November - December 2026",
    year: 2026,
    genre: ["Queer", "Historical Fiction"],
    blurb: "An online meet, marking the midpoint of the book, discussing its themes of violence, race, religion and more!",
    meetupDates: ["Saturday, 5th December, 2026", "Sunday, 20th December, 2026"],
    isCurrentMonth: true,
  },
];

export const currentBook = books.find((b) => b.isCurrentMonth);
export const archivedBooks = books.filter((b) => !b.isCurrentMonth);
