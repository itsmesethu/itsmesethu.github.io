/**
 * Gallery data — each entry describes one photograph.
 *
 * `subs` is optional — a list of additional image srcs that belong to the
 * same card/moment. When present the card automatically cycles through all
 * images (primary src + subs) every 3 s with a smooth crossfade, both in the
 * collage grid and in the fullscreen preview.
 *
 * No width/height needed — the gallery measures natural dimensions from the
 * browser automatically.
 */
export interface GalleryPhoto {
  id: string;
  src: string;
  /** Additional images that cycle automatically on this card */
  subs?: string[];
  title: string;
  location: string;
  description: string;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "g1",
    src: "/assets/gallery/farm.heic",
    title: "First Light",
    location: "Nugumbal Village, TN",
    description: "The morning sun spilling over green paddy fields, capturing the peaceful rhythm of countryside life.",
  },
  {
    id: "g2",
    src: "/assets/gallery/flower.jpg",
    title: "Quiet Bloom",
    location: "Home Garden",
    description: "A delicate yellow blossom opening gently in the morning stillness.",
  },
  {
    id: "g3",
    src: "/assets/gallery/chilli.jpg",
    title: "A Touch of Fire",
    location: "Backyard",
    description: "A bright red chilli standing out sharply amidst a sea of dense green foliage.",
  },
  {
    id: "g4",
    src: "/assets/gallery/monu1.heic",
    subs: ["/assets/gallery/monu2.heic", "/assets/gallery/monu3.heic"],
    title: "Sacred Stone",
    location: "Shani Shingnapur, MH",
    description: "A grand carved stone temple pillar towering gracefully against the open sky.",
  },
  {
    id: "g5",
    src: "/assets/gallery/scenary.heic",
    title: "Path to the Sky",
    location: "Kodaikanal, TN",
    description: "A stone pathway winding upward through lush greenery toward a bright blue sky.",
  },
  {
    id: "g6",
    src: "/assets/gallery/sunflower.jpg",
    title: "Towards the Sun",
    location: "Backyard",
    description: "A single sunflower reaching upward, bathed in warm direct sunlight.",
  },
  {
    id: "g7",
    src: "/assets/gallery/moonback.jpg",
    title: "Night's Crown",
    location: "Nugumbal, TN",
    description: "A luminous full moon shining brightly against a deep twilight backdrop.",
  },
  {
    id: "g8",
    src: "/assets/gallery/sunset1.jpg",
    subs: ["/assets/gallery/sunset2.jpg"],
    title: "Golden Twilight",
    location: "Nugumbal Farm, TN",
    description: "Soft gradients of amber and rose as the sun dips below the horizon.",
  },
  {
    id: "g9",
    src: "/assets/gallery/evening1.jpg",
    subs: ["/assets/gallery/evening2.jpg"],
    title: "Fading Light",
    location: "HNugumbal Farm, TN",
    description: "Atmospheric evening sky painting silhouettes across the quiet city edge.",
  },
  {
    id: "g10",
    src: "/assets/gallery/temple.jpg",
    title: "Ancient Echoes",
    location: "Shani Shingnapur, MH",
    description: "Intricate ancient temple architecture glowing softly in the quiet morning light.",
  },
  {
    id: "g11",
    src: "/assets/gallery/orangeflower.jpg",
    title: "Vibrant Flame",
    location: "Backyard",
    description: "Vivid orange petals layered in striking natural symmetry.",
  },
  {
    id: "g12",
    src: "/assets/gallery/sunflowerbed.jpg",
    title: "Field of Gold",
    location: "Roadside, Hyderabad",
    description: "A sunlit bed of bright yellow sunflowers blooming together in full chorus.",
  },
  {
    id: "g13",
    src: "/assets/gallery/streetlight1.jpg",
    subs: ["/assets/gallery/streetlight2.jpg"],
    title: "Midnight Glow",
    location: "Hyderabad, Telangana",
    description: "A lone street lamp casting warm light onto a quiet, peaceful night street.",
  },
  {
    id: "g14",
    src: "/assets/gallery/coffeemug.jpg",
    title: "Quiet Brew",
    location: "Hyderabad, TS",
    description: "A warm cup of coffee served in stillness — a small pause in the middle of the day.",
  },
  {
    id: "g15",
    src: "/assets/gallery/dplant.jpg",
    title: "Green Haven",
    location: "Hyderabad, TS",
    description: "Soft daylight filtering across fresh plant fronds in a peaceful indoor corner.",
  }
  ,
  {
    id: "g16",
    src: "/assets/gallery/lilybloom1.webp",
    subs: ["/assets/gallery/lilybloom2.webp"],
    title: "Lily Bloom",
    location: "Home Garden",
    description: "A water lily gracefully opening its petals above still pond waters.",
  },
  {
    id: "g17",
    src: "/assets/gallery/farmplant.webp",
    title: "Earth's Rhythm",
    location: "Numgumbal, TN",
    description: "Young green shoots rising with quiet energy from rich farmland soil.",
  }
  , 
  {
    id: "g18",
    src: "/assets/gallery/ant.webp",
    title: "The Tiny Worker",
    location: "Home Garden",
    description: "A macro close-up revealing the intricate micro-world of a tiny ant.",
  },
  {
    id: "g19",
    src: "/assets/gallery/spider.webp",
    title: "Weaver's Geometry",
    location: "Backyard",
    description: "Fine, delicate web strands woven in precise geometric lines.",
  },
  {
    id: "g20",
    src: "/assets/gallery/treebark.webp",
    title: "Textures of Time",
    location: "Nugumbal, TN",
    description: "Deep, weathered bark grooves telling the quiet story of years in the sun.",
  },
  {
    id: "g21",
    src: "/assets/gallery/gooseberry.webp",
    title: "Cluster of Green",
    location: "Nugumbal, TN",
    description: "Translucent green gooseberries glowing in dappled branch light.",
  },
  {
    id: "g22",
    src: "/assets/gallery/cloud.webp",
    title: "Drifting Horizon",
    location: "Nugumbal, TN",
    description: "Billowy white clouds floating across an endless sky.",
  },
  {
    id: "g23",
    src: "/assets/gallery/coconuttree.webp",
    title: "Tropical Silhouette",
    location: "Backyard",
    description: "Feathery coconut palm fronds reaching into the bright summer sky.",
  },
  {
    id: "g24",
    src: "/assets/gallery/farmwindow.webp",
    title: "Rustic Window",
    location: "Nugumbal, TN",
    description: "A weathered wooden window framing a quiet view of lush farmland beyond.",
  }
];
