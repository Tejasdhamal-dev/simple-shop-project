import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-14">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="text-lg font-extrabold text-white flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block" />
            Simple<span className="text-teal-400">Shop</span>
          </h3>
          <p className="mt-2 text-slate-400 leading-relaxed">
            Curated everyday essentials in tech, accessories, footwear, and home
            living — delivered across India.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-2 space-y-1.5 text-slate-400">
            <li><Link to="/" className="hover:text-teal-400 transition">Home</Link></li>
            <li><Link to="/shop" className="hover:text-teal-400 transition">Shop</Link></li>
            <li><Link to="/about" className="hover:text-teal-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-teal-400 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Customer Support</h4>
          <p className="mt-2 text-slate-400">support@simpleshop.local</p>
          <p className="text-slate-400">Free Pan-India shipping &amp; 30-day returns</p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} SimpleShop &bull; All rights reserved
      </div>
    </footer>
  );
}
