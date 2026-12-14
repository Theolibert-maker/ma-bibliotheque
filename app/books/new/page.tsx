import BookForm from "@/components/BookForm";
import { createBook } from "@/lib/actions";

export default function NewBookPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Ajouter un livre</h1>
      <BookForm action={createBook} submitLabel="Ajouter" />
    </>
  );
}
