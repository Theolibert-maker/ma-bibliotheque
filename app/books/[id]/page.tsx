import Link from "next/link";
import { notFound } from "next/navigation";
import BookMeta from "@/components/BookMeta";
import Button from "@/components/Button";
import { deleteBook } from "@/lib/actions";
import { getBook } from "@/lib/books";

export const instant = false;

type BookPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookPage(props: BookPageProps) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) {
    notFound();
  }
  const book = await getBook(id);
  if (!book) {
    notFound();
  }
  return (
    <article>
      <h1 className="text-3xl font-bold">{book.title}</h1>
      <BookMeta author={book.author} createdAt={book.createdAt} />
      <p className="mt-6 whitespace-pre-line">{book.summary}</p>
      <div className="mt-8 flex items-center gap-4">
        <Link
          href={`/books/${book.id}/edit`}
          className="rounded border border-zinc-900 px-4 py-2 font-semibold hover:bg-zinc-100"
        >
          Modifier
        </Link>
        <form action={deleteBook.bind(null, book.id)}>
          <Button type="submit" variant="danger">
            Supprimer
          </Button>
        </form>
      </div>
    </article>
  );
}
