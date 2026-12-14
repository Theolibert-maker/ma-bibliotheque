import Link from "next/link";
import BookMeta from "@/components/BookMeta";
import { getBooks } from "@/lib/books";

export const instant = false;

function excerpt(text: string) {
  return text.length > 150 ? `${text.slice(0, 150)}…` : text;
}

export default async function HomePage() {
  const books = await getBooks();
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Mes livres</h1>
        <Link
          href="/books/new"
          className="rounded bg-zinc-900 px-4 py-2 font-semibold text-white hover:bg-zinc-700"
        >
          Ajouter un livre
        </Link>
      </div>
      {books.length === 0 && (
        <p className="mt-6 text-zinc-600">Aucun livre pour l&apos;instant.</p>
      )}
      <ul className="mt-6 flex flex-col gap-4">
        {books.map((book) => (
          <li key={book.id}>
            <article className="rounded-lg border border-zinc-200 bg-white p-4">
              <h2 className="text-xl font-semibold">
                <Link href={`/books/${book.id}`} className="hover:underline">
                  {book.title}
                </Link>
              </h2>
              <BookMeta author={book.author} createdAt={book.createdAt} />
              <p className="mt-2">{excerpt(book.summary)}</p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
