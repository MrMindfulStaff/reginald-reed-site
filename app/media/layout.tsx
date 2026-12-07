import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media",
  description: "Recognition, press coverage and speaking topics for Reginald Reed Jr., founder of the Mindful Companies in Milwaukee.",
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
