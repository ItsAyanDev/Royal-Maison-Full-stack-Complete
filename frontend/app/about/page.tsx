import AboutHero from "./sections/AboutHero";
import CraftStandards from "./sections/CraftStandards";
import CraftMetrics from "./sections/CraftMetrics";
import Lineage from "./sections/Lineage";

export default function About() {
    return(
        <>
            <main className="min-h-screen bg-cream text-charcoal flex flex-col " >
                <AboutHero />
                <Lineage />
                <CraftStandards />
                <CraftMetrics />
            </main>
        </>
    )
}