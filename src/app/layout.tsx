import Navbar from "../components/layout/Navbar";
import type { Metadata } from "next";
import { GFS_Didot, Italiana, Italianno, Inria_Serif } from "next/font/google";
import "./globals.css";

const didot = GFS_Didot({
  weight: "400",
  variable: "--font-didot",
  subsets: ["latin"],
});

const italiana = Italiana({
  weight: "400",
  variable: "--font-italiana",
  subsets: ["latin"],
});

const italianno = Italianno({
  weight: "400",
  variable: "--font-italianno",
  subsets: ["latin"],
});

const inria = Inria_Serif({
  weight: "400",
  variable: "--font-inria",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Angela Salon",
  description: "Angela Salon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`
          ${didot.variable}
          ${italiana.variable}
          ${italianno.variable}
          ${inria.variable}
          `}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
