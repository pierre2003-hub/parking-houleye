import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HOULEYE — Porsche Panamera Turbo",
  description:
    "Prenez le volant de la Porsche Panamera Turbo. Une expérience de location premium, pensée pour la route.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
