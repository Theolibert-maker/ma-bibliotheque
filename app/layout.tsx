import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ma Bibliothèque",
  description: "Ma bibliothèque personnelle de livres lus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-zinc-50 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-3xl p-4 sm:p-8">{children}</main>
      </body>
    </html>
  );
}
