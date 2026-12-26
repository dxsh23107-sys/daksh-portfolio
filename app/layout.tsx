import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daksh Prajapati — Developer & Digital Creator",
  description: "The personal portfolio of Daksh Prajapati: software projects, digital marketing, and creative work.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
