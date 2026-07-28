import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ProductCard } from '../components/product/ProductCard';
import { SellerCard } from '../components/seller/SellerCard';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Heart,
  Truck,
  Gem,
  Store,
  ChevronRight
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (view: string, param?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { products, sellers, categories } = useMarketplace();

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const bestsellerProducts = products.filter((p) => p.isBestseller).slice(0, 8);
  const newArrivals = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const featuredSellers = sellers.filter((s) => s.verificationStatus === 'approved').slice(0, 6);

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="relative bg-stone-900 text-stone-100 overflow-hidden rounded-3xl mx-4 sm:mx-8 mt-4">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=80"
            alt="Handmade Jewelry Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 text-xs font-semibold tracking-wider uppercase">
              <Sparkles size={14} /> Artisanal Multi-Vendor Marketplace
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
              Handmade Jewelry, <br />
              <span className="text-amber-200 italic font-normal">Made to Be Yours.</span>
            </h1>

            <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed font-light">
              Discover one-of-a-kind sterling silver, freshwater pearls, polymer clay dangles, and royal Kundan sets crafted with care by independent artisans across Pakistan.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('shop')}
                className="px-7 py-3.5 bg-amber-800 hover:bg-amber-900 text-white rounded-full font-semibold text-sm transition-all shadow-lg flex items-center gap-2 active:scale-95"
              >
                <span>Shop All Jewelry</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('become-a-seller')}
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-stone-100 border border-white/20 rounded-full font-semibold text-sm transition-all backdrop-blur-xs flex items-center gap-2"
              >
                <Store size={16} className="text-amber-300" />
                <span>Start Selling</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY JEWELRY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Curated Collections
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Explore by Jewelry Category
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1 transition-colors"
          >
            <span>View All Categories</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.slice(0, 12).map((cat) => (
            <div
              key={cat.name}
              onClick={() => onNavigate('shop', cat.name)}
              className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden p-3 hover:border-amber-800/40 hover:shadow-md transition-all cursor-pointer text-center space-y-3"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-stone-100 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <p className="font-serif text-xs font-bold text-stone-900 group-hover:text-amber-950 truncate">
                  {cat.name}
                </p>
                <p className="text-[11px] text-stone-400 font-medium mt-0.5">
                  {cat.count} items
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED JEWELRY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Handpicked Essentials
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Featured Handmade Jewelry
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1"
          >
            <span>View Collection</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* ARTISAN STORY EDITORIAL */}
      <section className="bg-stone-900 text-stone-100 rounded-3xl mx-4 sm:mx-8 py-16 px-6 sm:px-12 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-bold tracking-widest uppercase text-amber-300">
              The Artisan Movement
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Honoring Slow Craft & Empowering Independent Women Jewelers
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed font-light">
              Every ring, pendant, and pair of earrings listed on Zaveri is crafted by hand in home studios and small workshops. By cutting out middlemen, we ensure fair earnings for makers while delivering heirlooms directly to you.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 text-left border-t border-stone-800">
              <div>
                <p className="font-serif text-2xl font-bold text-amber-200">100%</p>
                <p className="text-xs text-stone-400 mt-0.5">Handmade Guarantee</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-200">15+</p>
                <p className="text-xs text-stone-400 mt-0.5">Artisan Shops Nationwide</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
              alt="Artisan at work"
              className="rounded-2xl object-cover w-full h-64 border border-stone-800 shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80"
              alt="Handmade silver ring"
              className="rounded-2xl object-cover w-full h-64 border border-stone-800 shadow-lg mt-8"
            />
          </div>
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Calculated From Real Sales
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Top Bestselling Jewelry
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1"
          >
            <span>See All Bestsellers</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bestsellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* CUSTOM JEWELRY SECTION */}
      <section className="bg-amber-900 text-amber-50 rounded-3xl mx-4 sm:mx-8 py-14 px-6 sm:px-12 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <Sparkles size={32} className="text-amber-300 mx-auto" />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Create Something Personal
          </h2>
          <p className="text-amber-100 text-sm max-w-xl mx-auto leading-relaxed">
            Looking for a custom Urdu nameplate necklace, bridal set matching your lehenga, or a bespoke gemstone birthstone ring? Work directly with artisan makers.
          </p>
          <div>
            <button
              onClick={() => onNavigate('custom-jewelry')}
              className="px-8 py-3.5 bg-white text-amber-950 hover:bg-amber-50 font-bold rounded-full text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              Submit Bespoke Request
            </button>
          </div>
        </div>
      </section>

      {/* FEATURED ARTISAN SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-end justify-between border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Meet the Artisans
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Featured Jewelry Stores
            </h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1"
          >
            <span>View All Stores</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSellers.map((seller) => (
            <SellerCard key={seller.id} seller={seller} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* BECOME A SELLER CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-100 border border-stone-200 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-left max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
              Artisan Onboarding
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              Turn Your Creativity Into Your Jewelry Business.
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Open your shop on Zaveri. List your handmade necklaces, rings, and earrings, reach customers across Pakistan, and manage payouts easily.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4">
            <button
              onClick={() => onNavigate('become-a-seller')}
              className="px-6 py-3.5 bg-amber-900 hover:bg-amber-950 text-white rounded-full font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              Open Your Jewelry Shop
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
