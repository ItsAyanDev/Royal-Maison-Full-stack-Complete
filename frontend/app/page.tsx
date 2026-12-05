import Hero from "./sections/Hero";
import Feature from "./sections/Feature";
import ExploreExtraits from "./sections/ExploreExtraits";
import Arrivals from "./sections/Arrivals";
import CraftVideos from "./sections/CraftVideos";
import Atelier from "./sections/Atelier";
import FooterFeatures from "./sections/FooterFeatures";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-cream text-charcoal flex flex-col">
        <Hero />
        <Feature />
        <ExploreExtraits />
        <Arrivals />
        <CraftVideos />
        <Atelier />
        <FooterFeatures />
      </main>
    </>
  );
}
