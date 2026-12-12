import type { Metadata } from "next";
import LibraryRoomBookshelf from "@/components/library-room/LibraryRoomBookshelf";
import { archivedBooks } from "@/lib/data/books";

export const metadata: Metadata = {
  title: "Library Room Archive",
  description: "Every book The Library Room has read — our queer reading history.",
};

export default function LibraryArchivePage() {
  return (
    <LibraryRoomBookshelf books={archivedBooks} variant="archive" />
  );
}
