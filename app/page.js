import Hero from "@/components/home/Hero";
import JourneyStory from "@/components/home/JourneyStory";
import Process from "@/components/home/Process";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import Trust from "@/components/home/Trust";

export default function HomePage() {
  return (
    <>
      <Hero />
      <JourneyStory />
      <WhoWeHelp />
      <Process />
      <Trust />
    </>
  );
}
