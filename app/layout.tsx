import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya | Data & ML Engineer",
  description:
    "Portfolio of Aditya — data science, machine learning, data quality and analytical engineering.",
  metadataBase: new URL("https://adityaraprya.github.io"),
  openGraph: {
    title: "Aditya | Data & ML Engineer",
    description: "Building reliable data products and practical machine learning systems.",
    url: "https://adityaraprya.github.io/myportfolio/",
    siteName: "Aditya Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}