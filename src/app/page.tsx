import HeroSec from "@/components/home/HeroSec";
import AboutPage from "./about/page";
import { VerticalInfiniteSliderToBottom, VerticalInfiniteSliderToTop } from "@/components/sliderComponents/Slider";

export default function Home() {
  return (
    <>
      <HeroSec />
      <AboutPage />
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <VerticalInfiniteSliderToTop />
        <VerticalInfiniteSliderToBottom className="hidden! sm:block!" />
        <VerticalInfiniteSliderToTop className="hidden! lg:block!" />
      </div>
    </>
  );
}
