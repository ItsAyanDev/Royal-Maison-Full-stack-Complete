export const content = [
    {
        id: 1,
        image: "/images/hero/hero-oud.webp",
        eyeBrowTitle: "— THE ROYAL OUD COLLECTION",
        title: "Liquid Gold. Timeless Spirit.",
        subTitle: "Pure Cambodian and Indian agarwood distilled with smoked amber, rose, and warm cedarwood. A scent of royalty that lingers.",
        btnText: "EXPLORE ROYAL OUD",
        ctaHref: "/fragrances/oud-collection",
    },
    {
        id: 2,
        image: "/images/hero/hero-amber.webp",
        eyeBrowTitle: "— ORIENTAL & AMBER EDIT",
        title: "Quiet Mystery. Rich Warmth.",
        subTitle: "Rich saffron, dark leather, and vanilla absolute blended into a velvety, mysterious oriental masterpiece for the evening.",
        btnText: "VIEW PRIVATE RESERVE",
        ctaHref: "/fragrances/private-reserve",
    },
    {
        id: 3,
        image: "/images/hero/hero-private.webp",
        eyeBrowTitle: "— THE PERFUMER'S PRIVATE RESERVE",
        title: "Crafted in Shadows.",
        subTitle: "Limited edition small-batch Extraits de Parfum, hand-bottled and matured in French oak for unparalleled depth and projection.",
        btnText: "DISCOVER NOIRE COLLECTION",
        ctaHref: "/fragrances/noire-collection",
    },
    {
        id: 4,
        image: "/images/hero/hero-attar.webp",
        eyeBrowTitle: "— TRADITIONAL ESSENTIAL ATTARS",
        title: "Pure Essence. Zero Alcohol.",
        subTitle: "Concentrated perfume oils extracted through ancient steam-distillation. Sandalwood, white musk, and blooming Taif rose.",
        btnText: "EXPLORE PURE SIGNATURE ATTARS",
        ctaHref: "/fragrances/signature",
    },
];

export const perfumes = [
    {
        id: 1,
        name: "Royal Oud",
        notes: "Rich Cambodian agarwood, smoked cedar, and warm tobacco.",
        size: "50ml",
        price: "$245",
        image: "/images/products/royal-oud.webp",
        href: "/collections/royal-oud",
    },
    {
        id: 2,
        name: "Blue Oriental",
        notes: "Bergamot, rare amber, and frankincense with fresh sea notes.",
        size: "50ml",
        price: "$220",
        image: "/images/products/blue-oriental.webp",
        href: "/collections/oriental-amber",
    },
    {
        id: 3,
        name: "Ambre Souverain",
        notes: "Madagascar vanilla, warm benzoin, and rich saffron resin.",
        size: "50ml",
        price: "$230",
        image: "/images/products/amber-souverain.webp",
        href: "/collections/pure-attars",
    },
    {
        id: 4,
        name: "Private Reserve",
        notes: "Aged oakwood, dark leather, and smoked black musk.",
        size: "50ml",
        price: "$275",
        image: "/images/products/privet-reserve.webp",
        href: "/collections/private-reserve",
    },
    {
        id: 5,
        name: "Bespoke Gift Sets",
        notes: "Curated discovery coffret featuring five signature extraits and pure attars.",
        size: "5 x 10ml",
        price: "$340",
        image: "/images/products/atelier-archive-bottles.webp",
        href: "/collections/gift-sets",
    }
];

export const NowArrivals = [
    {
        id: 1,
        name: "Velvet Saffron",
        price: "$240",
        notes: "Warm saffron threads, dark rose, and roasted sandalwood.",
        size: "50ml",
        image: "/images/products/nuit-de-saffron-attar.webp",
        href: "/new-arrivals",
    },
    {
        id: 2,
        name: "Nocturne Iris",
        price: "$225",
        notes: "Powdery iris root, bergamot peel, and smooth cedar.",
        size: "50ml",
        image: "/images/products/velours-noir.webp",
        href: "/new-arrivals",
    },
    {
        id: 3,
        name: "Santal Imperial",
        price: "$255",
        notes: "Creamy Mysore sandalwood, cardamom pod, and golden amber.",
        size: "50ml",
        image: "/images/products/bois-d-or-elixir.webp",
        href: "/new-arrivals",
    },
    {
        id: 4,
        name: "Smoked Vetiver",
        price: "$265",
        notes: "Earthy vetiver root, labdanum resin, and dry patchouli.",
        size: "50ml",
        image: "/images/products/sultan-oud-royale.webp",
        href: "/new-arrivals",
    },
];

export const craftVideos = [
    {
        id: 1,
        tag: "01 — OUD & RESINS",
        title: "Aged Agarwood",
        subtitle: "Dark resinous wood that forms the smoky, deep base of our extraits.",
        videoSrc: "/videos/oud-craft.mp4",
    },
    {
        id: 2,
        tag: "02 — SPICES & FLORALS",
        title: "Saffron & Iris",
        subtitle: "Delicate threads and botanical roots balanced for rich opening notes.",
        videoSrc: "/videos/saffron-notes.mp4",
    },
    {
        id: 3,
        tag: "03 — BALSAMS",
        title: "Amber & Benzoin",
        subtitle: "Warm golden resins that round off sillage and add smooth longevity.",
        videoSrc: "/videos/amber-resin.mp4",
    },
    {
        id: 4,
        tag: "04 — AD FILM",
        title: "The Evening Ritual",
        subtitle: "Short campaign film capturing bottle craft, light, and presence.",
        videoSrc: "/videos/campaign-ad.mp4",
    },
];

export const atelierHighlights = [
    {
        num: "01",
        title: "French Oak Maceration",
        desc: "Every extrait rests in toasted French oak casks for 180 days to mature resinous depth."
    },
    {
        num: "02",
        title: "30% Extrait Concentration",
        desc: "Pure perfume oil formulation with near-zero synthetics for authentic, lasting presence."
    },
    {
        num: "03",
        title: "Hand-Numbered Runs",
        desc: "Small-batch micro distillations where every single flacon is inspected, filled, and sealed by hand."
    }
];

export const newArrivals = [
    {
        id: "rm-na-01",
        slug: "sultan-oud-royal-extrait",
        name: "Sultan Oud Royale",
        tagline: "Dark Cambodian Agarwood & Charred Oak",
        category: "Extrait de Parfum",
        concentration: "30% Extrait",
        volume: "100 ml",
        price: 285,
        currency: "$",
        badge: "First Pour",
        isNew: true,
        image: "/images/products/sultan-oud-royale.webp",
        notes: {
            top: ["Crimson Saffron", "Cardamom Pod"],
            heart: ["Aged Cambodian Oud", "Damask Rose"],
            base: ["Charred French Oak", "Smoked Amber"],
        },
        description:
            "Matured in dark oak casks for twelve weeks, pairing dense resinous agarwood with warm spice and velvety amber.",
    },
    {
        id: "rm-na-02",
        slug: "ambre-sacre-reserve",
        name: "Ambre Sacre Reserve",
        tagline: "Warm Balsamic Resin & Spiced Labdanum",
        category: "Private Reserve",
        concentration: "32% Extrait",
        volume: "100 ml",
        price: 310,
        currency: "$",
        badge: "Limited Batch",
        isNew: true,
        image: "/images/products/ambre-sacre-reserve.webp",
        notes: {
            top: ["Pink Peppercorn", "Bitter Bergamot"],
            heart: ["Golden Labdanum", "Benzoin Siam"],
            base: ["Madagascar Vanilla Bean", "Sandalwood"],
        },
        description:
            "A slow, luminous amber composition shaped by warm resins and creamy woods for deep evening sillage.",
    },
    {
        id: "rm-na-03",
        slug: "nuit-de-saffron-attar",
        name: "Nuit de Saffron",
        tagline: "Pure Botanical Oil & Velvet Leather",
        category: "Pure Attar",
        concentration: "100% Pure Oil",
        volume: "12 ml",
        price: 195,
        currency: "$",
        badge: "Atelier Edition",
        isNew: true,
        image: "/images/products/nuit-de-saffron-attar.webp",
        notes: {
            top: ["First-Dawn Saffron", "Neroli Blossom"],
            heart: ["Black Iris", "Guaiac Wood"],
            base: ["Suave Suede", "Oud Assafi"],
        },
        description:
            "Concentrated oil blended without alcohol for close-to-skin intimacy and multi-hour botanical evolution.",
    },
    {
        id: "rm-na-04",
        slug: "velours-noir-extrait",
        name: "Velours Noir",
        tagline: "Smoked Vetiver, Incense & Dark Plum",
        category: "Extrait de Parfum",
        concentration: "28% Extrait",
        volume: "100 ml",
        price: 260,
        currency: "$",
        badge: "New Arrival",
        isNew: true,
        image: "/images/products/velours-noir.webp",
        notes: {
            top: ["Dark Plum", "Frankincense"],
            heart: ["Haitian Vetiver", "Turkish Rose"],
            base: ["Patchouli Leaf", "Ebony Wood"],
        },
        description:
            "Brooding incense and earthy vetiver balanced against dark fruit and dry wood for quiet, composed presence.",
    },
    {
        id: "rm-na-05",
        slug: "bois-d-or-elixir",
        name: "Bois d'Or Elixir",
        tagline: "Aged Mysore Sandalwood & Honeyed Myrrh",
        category: "Extrait de Parfum",
        concentration: "30% Extrait",
        volume: "50 ml",
        price: 220,
        currency: "$",
        badge: "Small Run",
        isNew: true,
        image: "/images/products/bois-d-or-elixir.webp",
        notes: {
            top: ["Sweet Mandarin", "Cinnamon Bark"],
            heart: ["Somali Myrrh", "White Cedar"],
            base: ["Creamy Sandalwood", "Tonka Bean"],
        },
        description:
            "Warm golden woods and sacred myrrh crafted in a compact 50 ml flacon ideal for collectors and travel.",
    },
    {
        id: "rm-na-06",
        slug: "rose-cendree-extrait",
        name: "Rose Cendree",
        tagline: "Ashen Taif Rose & Mineral Oud",
        category: "Private Reserve",
        concentration: "30% Extrait",
        volume: "100 ml",
        price: 295,
        currency: "$",
        badge: "New Arrival",
        isNew: true,
        image: "/images/products/rose-cendree.webp",
        notes: {
            top: ["Pink Grapefruit", "Clove Bud"],
            heart: ["Taif Rose", "Smoked Birch"],
            base: ["Mineral Oud", "Soft Musk"],
        },
        description:
            "A moody contrast of petal-rich rose and cool mineral smoke that feels refined in every season.",
    },
];

export const arrivalNotes = [
    {
        id: "note-01",
        label: "Aged Oud",
        title: "Cambodian Agarwood",
        text: "Deep resinous wood aged for quiet strength and smoky depth.",
        image: "/images/products/royal-oud.webp",
    },
    {
        id: "note-02",
        label: "Golden Resin",
        title: "Amber & Labdanum",
        text: "Warm balsamic tears blended for rich, glowing evening sillage.",
        image: "/images/products/amber-souverain.webp",
    },
    {
        id: "note-03",
        label: "Pure Oil",
        title: "First-Dawn Saffron",
        text: "Concentrated botanical oil without alcohol for close skin wear.",
        image: "/images/products/nuit-de-saffron-attar.webp",
    },
    {
        id: "note-04",
        label: "Dark Incense",
        title: "Smoked Vetiver",
        text: "Earthy roots and charred incense crafted for bold composure.",
        image: "/images/products/velours-noir.webp",
    },
    {
        id: "note-05",
        label: "Warm Timber",
        title: "Mysore Sandalwood",
        text: "Smooth creamy wood and sacred myrrh in small collector runs.",
        image: "/images/products/bois-d-or-elixir.webp",
    },
    {
        id: "note-06",
        label: "Mineral Floral",
        title: "Ashen Taif Rose",
        text: "Velvet rose petals balanced against cool stone and dark smoke.",
        image: "/images/products/rose-cendree.webp",
    },
];

export const pillars = [
    { num: "01", title: "Small Batch Pour", text: "Numbered runs with unhurried oak resting." },
    { num: "02", title: "High Extrait", text: "Rich concentration built for long sillage." },
    { num: "03", title: "Raw Botanicals", text: "Oud, saffron, amber, and deep woods." },
];

export const craftSteps = [
    {
        step: "01",
        title: "Raw Sourcing",
        text: "Wild agarwood, amber resin, and saffron selected directly at origin.",
        image: "/images/products/craft-sourcing.webp",
    },
    {
        step: "02",
        title: "Copper Distillation",
        text: "Slow-heated copper stills extract deep aromatic oil without rush.",
        image: "/images/products/craft-distillation.webp",
    },
    {
        step: "03",
        title: "Oak Maceration",
        text: "Blends rest in charred French oak casks to round out sillage.",
        image: "/images/products/craft-maceration.webp",
    },
    {
        step: "04",
        title: "Hand Bottling",
        text: "Each flacon is poured, sealed, and numbered in small batches.",
        image: "/images/products/craft-bottling.webp",
    },
];