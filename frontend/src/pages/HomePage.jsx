import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { formatPrice } from "../utils/currency";

export default function HomePage() {
  const { products } = useStore();
  const featured = products.slice(0, 4);
  const trending = products.slice(4, 8);

  const categories = [
    { name: "Electronics", count: products.filter((p) => p.category === "Electronics").length, icon: "🎧", color: "from-slate-800 to-slate-900" },
    { name: "Accessories", count: products.filter((p) => p.category === "Accessories").length, icon: "⌚", color: "from-teal-600 to-emerald-700" },
    { name: "Footwear", count: products.filter((p) => p.category === "Footwear").length, icon: "👟", color: "from-cyan-600 to-teal-700" },
    { name: "Home", count: products.filter((p) => p.category === "Home").length, icon: "🏠", color: "from-amber-500 to-orange-600" },
    { name: "Fitness", count: products.filter((p) => p.category === "Fitness").length, icon: "🏋️", color: "from-rose-500 to-red-600" },
    { name: "Office", count: products.filter((p) => p.category === "Office").length, icon: "💼", color: "from-slate-600 to-slate-800" },
  ];

  const heroProduct = products[0];

  return (
    <div className="fade-in space-y-12">
      {/* Stylish Midnight Slate & Teal Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 animate-gradient text-white rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 slide-up space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-semibold tracking-wide uppercase">
              ✨ Curated Storefront &bull; Free Delivery Across India
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Elevate Your Everyday{" "}
              <span className="text-teal-400">With Modern Essentials.</span>
            </h1>
            <p className="text-slate-300 text-base md:text-lg max-w-xl">
              Explore {products.length}+ handpicked products across Electronics,
              Accessories, Footwear, Home, Fitness, and Office — priced fairly
              in Indian Rupees.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop"
                className="px-6 py-3 bg-teal-500 text-slate-950 font-bold rounded-xl shadow-md hover:bg-teal-400 hover:scale-105 active:scale-95 transition-all"
              >
                Shop Collection &rarr;
              </Link>
              <Link
                to="/about"
                className="px-6 py-3 bg-white/10 border border-white/15 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition"
              >
                Our Story
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10 max-w-md">
              <div>
                <p className="text-2xl font-bold text-white">{products.length}+</p>
                <p className="text-xs text-slate-400">Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-400">4.8★</p>
                <p className="text-xs text-slate-400">Customer Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-teal-400">Free</p>
                <p className="text-xs text-slate-400">Pan-India Shipping</p>
              </div>
            </div>
          </div>

          {heroProduct && (
            <div className="lg:col-span-5 float-slow hidden lg:block">
              <Link
                to={`/product/${heroProduct.id}`}
                className="block bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 shadow-2xl hover:bg-white/15 transition"
              >
                <img
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  className="w-full h-64 object-cover rounded-xl"
                />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-teal-300 font-semibold">
                      Featured Pick
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {heroProduct.name}
                    </h3>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-extrabold">
                    {formatPrice(heroProduct.price)}
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Shop by Category */}
      <section className="slide-up">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Shop by Category</h2>
            <p className="text-sm text-slate-500">Explore our top collections</p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            Browse all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${cat.color} text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}
              >
                {cat.icon}
              </div>
              <h3 className="mt-3 font-semibold text-slate-900 dark:text-white text-sm">
                {cat.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{cat.count} items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products (4-column on laptop) */}
      <section className="slide-up">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
            <p className="text-sm text-slate-500">Handpicked favorites for you</p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trending Now (4-column on laptop) */}
      <section className="slide-up">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Trending Now</h2>
            <p className="text-sm text-slate-500">Popular picks this week</p>
          </div>
          <Link
            to="/shop"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            See more &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-lg">
        <div className="space-y-1">
          <p className="text-2xl">🚚</p>
          <h3 className="font-bold text-lg">Free Pan-India Delivery</h3>
          <p className="text-sm text-slate-400">
            Fast dispatch within 24 hours with zero extra shipping fees.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl">🔄</p>
          <h3 className="font-bold text-lg">30-Day Easy Returns</h3>
          <p className="text-sm text-slate-400">
            Hassle-free returns and instant replacements on all items.
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl">💬</p>
          <h3 className="font-bold text-lg">Direct Support</h3>
          <p className="text-sm text-slate-400">
            Questions?{" "}
            <Link to="/contact" className="text-teal-400 underline">
              Message our team
            </Link>{" "}
            and we reply right away.
          </p>
        </div>
      </section>
    </div>
  );
}
