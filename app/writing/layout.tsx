import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays by Reginald Reed Jr. on workforce, Milwaukee, AI and the economics of a closed-loop economy for working people.",
};

export default function WritingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
