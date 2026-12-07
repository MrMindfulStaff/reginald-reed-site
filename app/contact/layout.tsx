import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Projects, speaking, partnerships and press: send Reginald Reed Jr. a message.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
