import { notFound } from "next/navigation";
import BookForm from "@/components/BookForm";
import { updateBook } from "@/lib/actions";
import { getBook } from "@/lib/books";

export const instant = false;

type EditBookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBookPage(props: EditBookPageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const book = await getBook(id);
  if (!book) {
    notFound();
  }
  return (
    <>
      <h1 className="text-3xl font-bold">Modifier « {book.title} »</h1>
      <BookForm
        action={updateBook.bind(null, book.id)}
        submitLabel="Enregistrer"
        book={book}
      />
    </>
  );
}
