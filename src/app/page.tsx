import { DemoBanner } from "@/components/layout/DemoBanner";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { DeliveryCombos } from "@/features/delivery/components/DeliveryCombos";
import { Hero } from "@/features/home/components/Hero";
import { Rodizio } from "@/features/home/components/Rodizio";
import { LocationSection } from "@/features/location/components/LocationSection";
import { LiveMusic } from "@/features/music/components/LiveMusic";
import { restaurantJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <DemoBanner />
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <Rodizio />
        <DeliveryCombos />
        <LiveMusic />
        <LocationSection />
      </main>
      <SiteFooter />
      <MobileActionBar />
      <script
        type="application/ld+json"
        // JSON.stringify of our own static data; "<" escaped so it can never close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
