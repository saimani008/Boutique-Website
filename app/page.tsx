import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury fashion editorial"
          fill
          priority
          className="object-cover object-top scale-105 animate-[ken-burns_20s_ease-out_forwards]"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white px-4 md:px-12 xl:px-24 w-full flex flex-col items-center">
          <h1 className="font-serif font-bold text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.1] tracking-tight mb-6">
            The Autumn<br className="md:hidden" /><span className="md:inline hidden"> </span>Collection
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide max-w-lg mb-10 text-white/90">
            Discover a curated selection of premium pieces designed for the modern aesthete.
          </p>
          <Link href="/products" className="group">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 uppercase tracking-widest text-xs font-semibold px-8 py-4 transition-transform md:hover:scale-105 duration-300">
              Explore Collection
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Categories (Asymmetrical Grid) */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-12 xl:px-24 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-tight">Curated<br/>Categories</h2>
          <Link href="/products" className="text-xs uppercase tracking-widest font-medium border-b border-black pb-1 hover:text-gray-600 transition-colors self-start md:self-auto">
            View All Series
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-12">
          {/* Main feature */}
          <Link href="/products" className="group md:col-span-8 md:row-span-2 relative aspect-square md:aspect-auto overflow-hidden bg-gray-100">
            <Image 
              src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&q=80&w=1200"
              alt="Editorial look"
              fill
              className="object-cover transition-transform duration-1000 md:group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-8 md:p-12 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500">
              <h3 className="text-white font-serif text-3xl mb-2">Evening Wear</h3>
              <p className="text-white/80 text-sm tracking-widest uppercase">Shop the Edit</p>
            </div>
          </Link>
          {[
            { name: "Casual Chic", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800", link: "/products", className: "md:col-span-4 aspect-3/4" },
            { name: "Accessories", image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800", link: "/products", className: "md:col-span-4 aspect-3/4" }
          ].map((category, idx) => (
            <Link key={idx} href={category.link} className={`group cursor-pointer block relative overflow-hidden ${category.className}`}>
              <Image 
                src={category.image} 
                alt={category.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-white font-serif text-2xl mb-2">{category.name}</h3>
                <span className="text-white/90 text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-4 transition-all">
                  Explore <span className="text-lg">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-gray-50 py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-20 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-4/5 overflow-hidden">
             <Image 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=1200" 
                alt="Brand heritage" 
                fill 
                className="object-cover"
             />
          </div>
          <div className="flex flex-col justify-center max-w-lg">
            <h2 className="font-serif text-3xl md:text-5xl text-gray-900 mb-8 leading-tight">Heritage Meets Minimalism.</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded on the belief that true luxury whispers rather than shouts, our collections are meticulously crafted from the world's finest materials. We strip away the unnecessary, leaving only perfect forms and uncompromising quality.
            </p>
            <p className="text-gray-600 mb-10 leading-relaxed">
              Every seam, every texture, and every silhouette is designed to empower you through effortless elegance. Welcome to the art of timeless design.
            </p>
            <div>
              <Link href="/about">
                <Button variant="outline" className="uppercase tracking-widest text-xs px-8 py-3">
                  Read Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
