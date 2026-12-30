export type MenuCategory = "all" | "stall" | "cakes" | "healthy-gifting";

export interface MenuItem {
  id: string;
  name: string;
  shortTag: string;
  category: Exclude<MenuCategory, "all">;
  badge?: string;
  description: string;
  highlights: string[];
  image: string;
  availability: string;
  accent?: "gold" | "blush" | "sage";
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All Creations" },
  { id: "stall", label: "Sunday Stall Specials" },
  { id: "cakes", label: "Custom Cakes & Chocolates" },
  { id: "healthy-gifting", label: "Healthy & Gifting" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "heart-cake",
    name: "Heart Celebration Cake",
    shortTag: "Custom Chocolate Cake",
    category: "cakes",
    badge: "Instagram Highlight",
    description:
      "Rich dark chocolate heart-shaped celebration cake resting on a metallic gold board, adorned with ganache piping, truffles, wafer rolls, gold spheres, edible butterflies, and a custom gold topper.",
    highlights: ["Gold board presentation", "Edible butterfly finish", "Custom birthday topper"],
    image: "/images/heart-cake.jpg",
    availability: "Made to order — enquire ahead",
    accent: "gold",
  },
  {
    id: "brownies",
    name: "Isa Homemade Brownies",
    shortTag: "Pure & Homemade",
    category: "stall",
    badge: "Signature",
    description:
      "Where the story began — thick, fudgy dark chocolate crinkle-top brownies made in small batches under Isa Brownies. Every bite is crafted for pure, heartfelt delight.",
    highlights: ["Small-batch homemade", "Deep cocoa crinkle top", "Boxed for gifting"],
    image: "/images/brownies.jpg",
    availability: "Sunday Stall & Pre-orders",
    accent: "gold",
  },
  {
    id: "jar-cake",
    name: "Layered Jar Cakes",
    shortTag: "Stall Special",
    category: "stall",
    badge: "Crowd Favourite",
    description:
      "Decadent layers of moist chocolate sponge, silky cream frosting, and glossy ganache tucked inside grab-and-go cups and glass jars — finished with chocolate curls.",
    highlights: ["Moist sponge layers", "Chilled cream & ganache", "Ready for Sunday evenings"],
    image: "/images/jar-cake.jpg",
    availability: "Sunday Stall 4–9 PM",
    accent: "blush",
  },
  {
    id: "dream-cake",
    name: "Dream Cakes",
    shortTag: "Stall Special",
    category: "stall",
    badge: "Signature Bake",
    description:
      "Our indulgent tin dream cake crowned with a crisp dark chocolate shell that breaks open into velvety cocoa mousse, soft cake sponge, and rich fudge dusting.",
    highlights: ["Signature chocolate snap shell", "Cocoa-dusted finish", "Served in neat tins"],
    image: "/images/dream-cake.jpg",
    availability: "Sunday Stall & Pre-orders",
    accent: "gold",
  },
  {
    id: "korean-buns",
    name: "Korean Buns",
    shortTag: "Stall Special",
    category: "stall",
    description:
      "Golden, pull-apart baked buns brushed with rich aromatic glaze and generously filled with creamy, luscious centre — a warm weekend favourite at the stall.",
    highlights: ["Freshly baked golden crust", "Rich creamy filling", "Served warm on Sundays"],
    image: "/images/korean-buns.jpg",
    availability: "Sunday Stall 4–9 PM",
    accent: "blush",
  },
  {
    id: "dipping-cookies",
    name: "Dipping Cookies",
    shortTag: "Stall Special",
    category: "stall",
    description:
      "Soft-baked chocolate chip cookies paired alongside a cup of warm, glossy melted dark chocolate ganache — made to dip, pull, and share.",
    highlights: ["Warm melted ganache cup", "Chewy chocolate chip bake", "Perfect for sharing"],
    image: "/images/dipping-cookies.jpg",
    availability: "Sunday Stall 4–9 PM",
    accent: "gold",
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    shortTag: "Stall Special",
    category: "stall",
    description:
      "Velvety, comforting mug of rich cocoa crowned with softly whipped cream, dark chocolate drizzle, and a delicate dusting of cocoa powder.",
    highlights: ["Rich dark cocoa base", "Whipped cream crown", "Cozy Sunday evening sip"],
    image: "/images/hot-chocolate.jpg",
    availability: "Sunday Stall 4–9 PM",
    accent: "blush",
  },
  {
    id: "flavoured-popcorn",
    name: "Flavoured Popcorn",
    shortTag: "Stall Special",
    category: "stall",
    description:
      "Freshly popped, generously coated flavoured popcorn served in charming striped boxes — a crunchy companion for an evening stroll near the stall.",
    highlights: ["Freshly popped batches", "Light & crunchy bite", "Classic striped box"],
    image: "/images/popcorn.jpg",
    availability: "Sunday Stall 4–9 PM",
    accent: "gold",
  },
  {
    id: "chocolate-slab",
    name: "Loaded Chocolate Slab",
    shortTag: "Artisan Chocolate",
    category: "cakes",
    badge: "Handcrafted",
    description:
      "Thick dark chocolate bar crowned with a sculpted chocolate rose, crunchy almonds, pumpkin seeds, metallic pearls, and delicate colourful heart accents.",
    highlights: ["Chocolate rose centrepiece", "Nuts, seeds & pearls", "Gift-ready handmade bar"],
    image: "/images/chocolate-slab.jpg",
    availability: "Made to order",
    accent: "blush",
  },
  {
    id: "cake-pops",
    name: "Chocolate Cake Pops",
    shortTag: "Sweet Bite",
    category: "cakes",
    description:
      "Individually wrapped glossy dark chocolate cake pops dusted with warm golden shimmer — ideal for celebrations, return gifts, and little moments of joy.",
    highlights: ["Individually wrapped", "Golden shimmer finish", "Party & return-gift friendly"],
    image: "/images/cake-pops.jpg",
    availability: "Made to order",
    accent: "gold",
  },
  {
    id: "healthy-salad",
    name: "Fresh Healthy Salad Bowl",
    shortTag: "Healthy Version",
    category: "healthy-gifting",
    badge: "Healthy Version",
    description:
      "Crisp, colourful salad bowls combining sweet corn, crunchy cucumber, tomatoes, leafy greens, sprouts, and nutrient-rich seeds — served with three side dressings.",
    highlights: ["Fresh daily chop", "Seeds & sprout crunch", "Three chilled dressing cups"],
    image: "/images/salad-bowl.jpg",
    availability: "Enquire for daily availability",
    accent: "sage",
  },
  {
    id: "gift-bags",
    name: "Customized Gift Bags",
    shortTag: "Curated Gifting",
    category: "healthy-gifting",
    description:
      "Handcrafted woven tote bags with a clear display window to present your brownies, chocolate bars, or custom treat assortments with thoughtful charm.",
    highlights: ["Clear display window", "Woven reusable tote", "Pairs with brownie & treat boxes"],
    image: "/images/gift-bag.jpg",
    availability: "Custom order add-on",
    accent: "sage",
  },
];

export interface Showcase3DItem {
  id: "heart-cake" | "brownies" | "jar-cake" | "dream-cake";
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  notes: { label: string; value: string }[];
  menuId: string;
}

export const SHOWCASE_3D_ITEMS: Showcase3DItem[] = [
  {
    id: "heart-cake",
    label: "Heart Cake",
    eyebrow: "Instagram Highlight · Custom Bake",
    title: "Heart Celebration Cake",
    description:
      "Inspired directly by the celebration heart cake featured on @tastytreat_by_isa — glossy dark chocolate sponge on a metallic gold board, topped with piped rosettes, truffles, wafer rolls, gold pearls, and fluttering butterflies.",
    notes: [
      { label: "Base", value: "Rich Chocolate" },
      { label: "Board", value: "Metallic Gold" },
      { label: "Finish", value: "Butterflies & Truffles" },
    ],
    menuId: "heart-cake",
  },
  {
    id: "brownies",
    label: "Brownie Stack",
    eyebrow: "Origin Signature · Pure & Homemade",
    title: "Isa Fudge Brownies",
    description:
      "Crafted in small batches since the days of Isa Brownies by Isa Organics — dense, deeply chocolatey crinkle-top squares draped with molten ganache and roasted nut crunch.",
    notes: [
      { label: "Texture", value: "Dense & Fudgy" },
      { label: "Top", value: "Crinkle & Drizzle" },
      { label: "Mood", value: "Pure Delight" },
    ],
    menuId: "brownies",
  },
  {
    id: "jar-cake",
    label: "Jar Cake",
    eyebrow: "Stall Favourite · Layered Cup",
    title: "Layered Chocolate Jar Cake",
    description:
      "Alternating ribbons of dark cocoa cake crumb and chilled vanilla cream stacked inside a clear glass jar, sealed with glossy ganache and chocolate curls for effortless Sunday indulgence.",
    notes: [
      { label: "Layers", value: "Sponge & Cream" },
      { label: "Serve", value: "Chilled Cup / Jar" },
      { label: "Event", value: "Sunday Stall" },
    ],
    menuId: "jar-cake",
  },
  {
    id: "dream-cake",
    label: "Dream Cake",
    eyebrow: "Re-Opening Special · Tin Bake",
    title: "Dark Chocolate Dream Cake",
    description:
      "Presented in a sleek cocoa-toned round tin with a delicate tempered chocolate dome dusted generously with dark cocoa powder — tap, crack, and discover velvety chocolate bliss beneath.",
    notes: [
      { label: "Vessel", value: "Round Keepsake Tin" },
      { label: "Shell", value: "Tempered Snap Top" },
      { label: "Dusting", value: "Dark Cocoa" },
    ],
    menuId: "dream-cake",
  },
];
