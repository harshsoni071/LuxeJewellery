import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Play,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, categories, testimonials } from "../data/products";

// Animated reveal hook
function useInView(options = {}) {
  const ref = useRef();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

const heroSlides = [
  {
    title: "Timeless Elegance",
    subtitle: "Bridal Collection 2025",
    desc: "Exquisite handcrafted jewellery for life's most precious moments",
    cta: "Explore Bridal",
    bg: "from-amber-950/60 to-black/40",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1600&q=90",
  },
  {
    title: "Fine Diamonds",
    subtitle: "Certified & Hallmarked",
    desc: "Every diamond tells a story of perfection, clarity and eternal brilliance",
    cta: "Shop Diamonds",
    bg: "from-slate-950/70 to-slate-800/30",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600&q=90",
  },
  {
    title: "Heritage Craft",
    subtitle: "Royal Kundan Collection",
    desc: "Centuries of royal craftsmanship woven into modern masterpieces",
    cta: "Discover Heritage",
    bg: "from-stone-900/60 to-amber-900/20",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&q=90",
  },
];

export default function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [trendingRef, trendingInView] = useInView();
  const [bestRef, bestInView] = useInView();
  const [catRef, catInView] = useInView();
  const [testiRef, testiInView] = useInView();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(
      () => setHeroSlide((s) => (s + 1) % heroSlides.length),
      5000,
    );
    return () => clearInterval(interval);
  }, []);

  const featured = products.filter((p) => p.isBestSeller).slice(0, 4);
  const trending = products.filter((p) => p.isTrending).slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  const slide = heroSlides[heroSlide];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === heroSlide ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${s.bg}`} />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-xl">
              <p
                key={`sub-${heroSlide}`}
                className="font-accent text-xs tracking-[0.4em] uppercase text-gold-400 mb-4 animate-fade-up"
              >
                {slide.subtitle}
              </p>
              <h1
                key={`title-${heroSlide}`}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-6 animate-fade-up"
                style={{ animationDelay: "0.1s" }}
              >
                {slide.title}
              </h1>
              <p
                key={`desc-${heroSlide}`}
                className="font-body text-base text-white/70 leading-relaxed mb-8 animate-fade-up"
                style={{ animationDelay: "0.2s" }}
              >
                {slide.desc}
              </p>
              <div
                key={`cta-${heroSlide}`}
                className="flex gap-4 animate-fade-up"
                style={{ animationDelay: "0.3s" }}
              >
                <Link
                  to="/products"
                  className="btn-gold inline-flex items-center gap-2"
                >
                  {slide.cta} <ArrowRight size={14} />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-white border border-white/30 px-8 py-3 hover:border-white hover:bg-white/10 transition-all duration-300"
                >
                  View All
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroSlide(i)}
              className={`transition-all duration-300 rounded-full ${i === heroSlide ? "w-8 h-2 bg-gold-400" : "w-2 h-2 bg-white/40 hover:bg-white/60"}`}
            />
          ))}
        </div>

        {/* Arrow controls */}
        <button
          onClick={() =>
            setHeroSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)
          }
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setHeroSlide((s) => (s + 1) % heroSlides.length)}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all"
        >
          <ChevronRight size={18} />
        </button>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2">
          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-white/50 rotate-90 mb-4">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* USP strip */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "✦", text: "BIS Hallmarked", sub: "Certified purity" },
            { icon: "◆", text: "Free Shipping", sub: "On orders above ₹5,000" },
            { icon: "✧", text: "Easy Returns", sub: "15-day return policy" },
            { icon: "◇", text: "EMI Available", sub: "0% on 3 months" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-1">
              <span className="text-gold-500 text-lg">{item.icon}</span>
              <div>
                <p className="font-body text-xs font-medium tracking-widest uppercase text-white">
                  {item.text}
                </p>
                <p className="font-body text-[10px] text-gray-500">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto" ref={catRef}>
        <div
          className={`text-center mb-12 transition-all duration-700 ${catInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="section-subtitle">Browse by</p>
          <h2 className="section-title">Our Collections</h2>
          <div className="divider-gold mt-4 max-w-xs mx-auto" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className={`group relative overflow-hidden aspect-[3/4] transition-all duration-700 ${catInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-2xl font-light text-white mb-1">
                  {cat.name}
                </h3>
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gold-400">
                  {cat.count} pieces
                </p>
                <div className="mt-2 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / Best Sellers */}
      <section className="py-16 bg-cream-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-subtitle">Handpicked</p>
              <h2 className="section-title">Featured Jewellery</h2>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gold-600 hover:gap-3 transition-all"
            >
              View All <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {isLoading
              ? [...Array(4)].map((_, i) => <ProductCard key={i} skeleton />)
              : featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1600&q=80"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left max-w-lg">
          <p className="font-accent text-xs tracking-[0.4em] uppercase text-gold-400 mb-3">
            Limited Time
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white mb-4 leading-tight">
            Bridal Season
            <br />
            Special Offers
          </h2>
          <p className="font-body text-sm text-white/70 mb-8 leading-relaxed">
            Discover our exclusive bridal sets crafted with love and exceptional
            attention to detail. Make your special day truly unforgettable.
          </p>
          <Link
            to="/products?occasion=Wedding"
            className="btn-gold inline-flex items-center gap-2"
          >
            Explore Bridal Sets <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto" ref={trendingRef}>
        <div
          className={`flex items-end justify-between mb-10 transition-all duration-700 ${trendingInView ? "opacity-100" : "opacity-0"}`}
        >
          <div>
            <p className="section-subtitle">Most Loved</p>
            <h2 className="section-title">Trending Now</h2>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gold-600 hover:gap-3 transition-all"
          >
            See All <ArrowRight size={12} />
          </Link>
        </div>
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 transition-all duration-700 delay-100 ${trendingInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {trending.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New Arrivals + Best Sellers */}
      <section className="py-16 bg-gray-950" ref={bestRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* New Arrivals */}
            <div
              className={`transition-all duration-700 ${bestInView ? "opacity-100" : "opacity-0"}`}
            >
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="font-accent text-xs tracking-[0.3em] uppercase text-gold-500 mb-2">
                    Just In
                  </p>
                  <h2 className="font-display text-3xl font-light text-white">
                    New Arrivals
                  </h2>
                </div>
                <Link
                  to="/products?sort=newest"
                  className="font-body text-xs tracking-widest uppercase text-gold-500 hover:text-gold-400"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {newArrivals.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.id}`}
                    className="flex gap-3 group min-w-0"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-14 h-18 object-cover bg-gray-800 flex-shrink-0 group-hover:opacity-80 transition-opacity"
                    />
                    <div className="flex-1 min-w-0 border-b border-gray-800 pb-4">
                      <h3 className="font-display text-base font-light text-white group-hover:text-gold-400 transition-colors line-clamp-1">
                        {p.name}
                      </h3>
                      <p className="font-body text-xs text-gray-500 capitalize mt-0.5">
                        {p.category} • {p.metal}
                      </p>
                      <p className="font-body text-sm text-gold-500 mt-1">
                        ₹{p.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Best Sellers */}
            <div
             className={`transition-all duration-700 delay-200 ${bestInView ? "opacity-100" : "opacity-0"}`}
            >
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="font-accent text-xs tracking-[0.3em] uppercase text-gold-500 mb-2">
                    Most Popular
                  </p>
                  <h2 className="font-display text-3xl font-light text-white">
                    Best Sellers
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="font-body text-xs tracking-widest uppercase text-gold-500 hover:text-gold-400"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {bestSellers.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.id}`}
                    className="flex gap-3 group min-w-0"
                  >
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-14 h-18 object-cover bg-gray-800 flex-shrink-0 group-hover:opacity-80 transition-opacity"
                    />
                    <div className="flex-1 min-w-0 border-b border-gray-800 pb-4">
                      <h3 className="font-display text-base font-light text-white group-hover:text-gold-400 transition-colors line-clamp-1">
                        {p.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={9}
                            className={
                              i < Math.floor(p.rating)
                                ? "fill-gold-500 text-gold-500"
                                : "text-gray-700"
                            }
                          />
                        ))}
                        <span className="text-[10px] font-body text-gray-500 ml-0.5">
                          ({p.reviews})
                        </span>
                      </div>
                      <p className="font-body text-sm text-gold-500 mt-1">
                        ₹{p.price.toLocaleString()}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 max-w-7xl mx-auto" ref={testiRef}>
        <div
          className={`text-center mb-12 transition-all duration-700 ${testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="section-subtitle">Cherished by</p>
          <h2 className="section-title">Our Customers</h2>
          <div className="divider-gold mt-4 max-w-xs mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`bg-white border border-gray-100 p-6 hover:border-gold-200 hover:shadow-lg transition-all duration-500 ${testiInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className="fill-gold-500 text-gold-500"
                  />
                ))}
              </div>
              <p className="font-display text-base italic text-gray-700 leading-relaxed mb-5">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="font-body text-xs font-medium text-gray-900">
                    {t.name}
                  </p>
                  <p className="font-body text-[10px] text-gray-400">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collection Showcase */}
      <section className="py-16 bg-cream-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative overflow-hidden group aspect-[4/5] md:row-span-2">
              <img
                src="https://images.unsplash.com/photo-1573408301185-9519f94815b2?w=800&q=80"
                alt="Showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="font-accent text-xs tracking-widest uppercase text-gold-400 mb-1">
                  Heritage
                </p>
                <h3 className="font-display text-2xl text-white font-light">
                  Necklace Collection
                </h3>
              </div>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
                alt="Showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="font-display text-xl text-white font-light">
                  Diamond Rings
                </h3>
              </div>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&q=80"
                alt="Showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="font-display text-xl text-white font-light">
                  Earring Edit
                </h3>
              </div>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"
                alt="Showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="font-display text-xl text-white font-light">
                  Bracelet Collection
                </h3>
              </div>
            </div>
            <div className="relative overflow-hidden group aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
                alt="Showcase"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <h3 className="font-display text-xl text-white font-light">
                  Bridal Sets
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-950 text-center px-6">
        <div className="max-w-xl mx-auto">
          <p className="font-accent text-xs tracking-[0.4em] uppercase text-gold-500 mb-4">
            Stay Inspired
          </p>
          <h2 className="font-display text-4xl font-light text-white mb-3">
            Subscribe & Save
          </h2>
          <p className="font-body text-sm text-gray-400 mb-8 leading-relaxed">
            Join our exclusive community and receive ₹500 off your first
            purchase, plus early access to new collections and special events.
          </p>
          <div className="flex gap-0 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 text-sm font-body bg-white/10 border border-white/20 text-white placeholder-gray-500 outline-none focus:border-gold-500 transition-colors"
            />
            <button className="btn-gold px-6 whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="font-body text-[10px] text-gray-600 mt-3 tracking-wide">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}
