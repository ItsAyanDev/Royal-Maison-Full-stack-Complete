import { CraftMetric } from '../../types/about'

const metrics: CraftMetric[] = [
    {
        id: "01",
        value: "30%",
        label: "Pure Extrait Concentration",
        description:
            "High oil density blended for slow, lasting sillage without synthetic rush.",
    },
    {
        id: "02",
        value: "12 WKS",
        label: "French Oak Maceration",
        description:
            "Rested patiently in dark oak casks so resins and aromatics round out naturally.",
    },
    {
        id: "03",
        value: "150",
        label: "Hand-Numbered Micro-Batches",
        description:
            "Small-run flacons finished and checked by hand in limited seasonal editions.",
    },
];

export default function CraftMetrics() {
    return (
        <section className="bg-[#FAF8F5] text-[#141414] py-20 border-b border-[#B89768]/25">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-xs uppercase tracking-[0.28em] text-[#8C7046] font-medium">
                        Atelier Specifications
                    </p>
                    <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#141414]">
                        The Measure of Our Craft
                    </h2>
                </div>

                {/* 3-Column Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 border border-[#B89768]/35 bg-[#F5F2EA]">
                    {metrics.map((item, index) => (
                        <div
                            key={item.id}
                            className={`p-8 lg:p-10 text-center flex flex-col justify-between ${index < metrics.length - 1
                                    ? "border-b md:border-b-0 md:border-r border-[#B89768]/30"
                                    : ""
                                }`}
                        >
                            <div>
                                <span className="text-[11px] uppercase tracking-[0.24em] text-[#8C7046]">
                                    {item.id}
                                </span>
                                <p className="mt-3 font-serif text-4xl sm:text-5xl text-[#8C7046]">
                                    {item.value}
                                </p>
                                <h3 className="mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#141414] font-semibold">
                                    {item.label}
                                </h3>
                            </div>

                            <p className="mt-4 text-sm text-[#5C5852] leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}