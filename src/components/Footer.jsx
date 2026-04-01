import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-6">
            <h2 className="font-accent text-2xl tracking-[0.4em] text-white">LUXE</h2>
            <p className="font-body text-[9px] tracking-[0.5em] uppercase text-gold-500 -mt-1">JEWELS</p>
          </div>
          <p className="font-body text-sm leading-relaxed text-gray-400 mb-6">
            Crafting timeless jewellery since 1985. Each piece is a testament to our commitment to excellence, beauty, and the art of fine craftsmanship.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 border border-gray-700 flex items-center justify-center hover:border-gold-500 hover:text-gold-500 transition-all duration-300">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-white mb-6">Collections</h3>
          <ul className="space-y-3">
            {['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Bridal Sets', 'Men\'s Jewellery'].map(item => (
              <li key={item}>
                <Link to="/products" className="font-body text-sm text-gray-400 hover:text-gold-400 transition-colors tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-white mb-6">Customer Care</h3>
          <ul className="space-y-3">
            {['Track Your Order', 'Returns & Exchange', 'Size Guide', 'Care Instructions', 'Certification', 'FAQs'].map(item => (
              <li key={item}>
                <Link to="#" className="font-body text-sm text-gray-400 hover:text-gold-400 transition-colors tracking-wide">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-accent text-xs tracking-[0.3em] uppercase text-white mb-6">Get In Touch</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-gold-500 mt-0.5 flex-shrink-0" />
              <span className="font-body text-sm text-gray-400 leading-relaxed">42, Jewellers Lane, Zaveri Bazaar, Mumbai - 400002</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={14} className="text-gold-500 flex-shrink-0" />
              <span className="font-body text-sm text-gray-400">+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={14} className="text-gold-500 flex-shrink-0" />
              <span className="font-body text-sm text-gray-400">care@luxejewels.com</span>
            </li>
          </ul>
          
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="font-body text-xs text-gray-500 tracking-wide mb-3">We Accept</p>
            <div className="flex gap-2">
              {['VISA', 'MC', 'UPI', 'COD'].map(method => (
                <span key={method} className="px-2 py-1 border border-gray-700 text-[9px] font-body tracking-widest text-gray-500 uppercase">{method}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-gray-600 tracking-wide">© 2025 Luxe Jewels. All rights reserved. BIS Hallmarked products.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Sitemap'].map(item => (
              <Link key={item} to="#" className="font-body text-xs text-gray-600 hover:text-gold-500 transition-colors tracking-wide">{item}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
