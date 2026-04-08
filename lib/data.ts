export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  hoverImage: string;
  description: string;
  colors: string[];
  sizes: string[];
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Silk Evening Gown",
    price: 850,
    category: "Evening Wear",
    image: "https://images.unsplash.com/photo-1566160983946-b32813134608?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1582092100868-b7a4f9104b90?auto=format&fit=crop&q=80&w=800",
    description: "A breathtaking silk evening gown designed to drape beautifully. Perfect for galas and formal events.",
    colors: ["Black", "Midnight Blue", "Emerald"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "p2",
    name: "Cashmere Turtleneck",
    price: 320,
    category: "Casual Chic",
    image: "https://images.unsplash.com/photo-1624623278313-a930126a11c3?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?auto=format&fit=crop&q=80&w=800",
    description: "Premium pure cashmere turtleneck sweater. Unmatched softness and warmth for the colder months.",
    colors: ["Cream", "Charcoal", "Camel"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "p3",
    name: "Leather Crossbody Bag",
    price: 450,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=800",
    description: "Handcrafted from full-grain Italian leather, featuring gold-plated hardware and a minimalist silhouette.",
    colors: ["Tan", "Black"],
    sizes: ["One Size"]
  },
  {
    id: "p4",
    name: "Tailored Wool Blazer",
    price: 680,
    category: "Casual Chic",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=800",
    description: "A structured wool blazer with sharp lapels and a tailored fit. Elevate an everyday look instantly.",
    colors: ["Navy", "Houndstooth"],
    sizes: ["S", "M", "L"]
  },
  {
    id: "p5",
    name: "Pleated Midi Skirt",
    price: 290,
    category: "Casual Chic",
    image: "https://images.unsplash.com/photo-1434389670869-c8c0305b5d5b?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
    description: "A flowing pleated midi skirt that transitions effortlessly from day to night.",
    colors: ["Olive", "Black", "Champagne"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "p6",
    name: "Diamond Station Necklace",
    price: 1200,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    hoverImage: "https://images.unsplash.com/photo-1599643478514-4a76eb14dbe3?auto=format&fit=crop&q=80&w=800",
    description: "14k solid gold chain accented with delicate, conflict-free diamonds.",
    colors: ["Gold", "White Gold"],
    sizes: ["One Size"]
  }
];

export async function getProducts(category?: string): Promise<Product[]> {
  // Simulate network delay for loading states
  await new Promise(resolve => setTimeout(resolve, 800));
  if (category && category !== "All") {
    return MOCK_PRODUCTS.filter(p => p.category === category);
  }
  return MOCK_PRODUCTS;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return MOCK_PRODUCTS.find(p => p.id === id);
}
