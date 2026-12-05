import NewArrivalsHero from "./sections/NewArrivalsHero";
import NewArrivalsGrid from "./sections/NewArrivalsGrid";
import NewArrivalsAtelierNote from "./sections/NewArrivalsAtelierNote";
import NewArrivalsAtelier from "./sections/NewArrivalsAtelier";
import NewArrivalsHighlights from "./sections/NewArrivalsHighlights";

export default function About() {
    return(
        <>
            <main className="min-h-screen bg-cream text-charcoal flex flex-col " >
                <NewArrivalsHero />
                <NewArrivalsGrid />
                <NewArrivalsAtelier />
                <NewArrivalsHighlights />
                <NewArrivalsAtelierNote />
            </main>
        </>
    )
}