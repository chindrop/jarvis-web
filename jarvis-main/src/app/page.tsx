import About from "@/components/About";
import Ecosystem from "@/components/Ecosystem";
import HeroSection from "@/components/HeroSection";
import ReadyToBuild from "@/components/ReadyToBuild";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Work from "@/components/Work";

export default function Home() {
  return (
    <div className="w-screen min-h-screen flex flex-col relative">
      <HeroSection/>
      <Services/>
      <Work/>
      <Testimonials/>
      <About/>
      <Ecosystem/>
      <ReadyToBuild/>
    </div>
  );
}
