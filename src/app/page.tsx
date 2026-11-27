import { Skiper39 } from "@/components/crowd-canvas";
import { GlobeZoomSection } from "@/components/globe-zoom-section";
import { HeroCrowdSection } from "@/components/hero-crowd-section";
import { ScrollNavbar } from "@/components/scroll-navbar";
import {
  EditorialShowroom,
  ShowroomFooter,
} from "@/components/showroom/editorial-showroom";
import WorldMapDemo from "@/components/world-map-demo";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-black">
      <ScrollNavbar />
      <main>
        <HeroCrowdSection>
          <Skiper39 />
        </HeroCrowdSection>

        <GlobeZoomSection />

        <EditorialShowroom showFooter={false} />

        <section id="world-map" className="w-full">
          <WorldMapDemo />
        </section>

        <div className="bg-white">
          <ShowroomFooter />
        </div>
      </main>
    </div>
  );
}
