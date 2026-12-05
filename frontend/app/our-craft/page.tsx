import CraftAnatomy from "./sections/CraftAnatomy";
import CraftGuarantee from "./sections/CraftGuarantee";
import CraftHero from "./sections/CraftHero";
import CraftProcess from "./sections/CraftProcess";
import CraftPyramid from "./sections/CraftPyramid";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-cream text-charcoal flex flex-col">
        <CraftHero />
        <CraftProcess />
        <CraftAnatomy />
        <CraftPyramid />
        <CraftGuarantee />
      </main>
    </>
  );
}
