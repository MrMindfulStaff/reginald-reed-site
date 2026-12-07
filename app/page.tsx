import Hero from "@/components/home/Hero";
import Record from "@/components/home/Record";
import Loop from "@/components/home/Loop";
import Work from "@/components/home/Work";
import Studio from "@/components/home/Studio";
import Founder from "@/components/home/Founder";
import WritingTeaser from "@/components/home/WritingTeaser";
import Closing from "@/components/home/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Record />
      <Loop />
      <Work />
      <Studio />
      <Founder />
      <WritingTeaser />
      <Closing />
    </>
  );
}
