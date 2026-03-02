import React from 'react';
import { PawPrint, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className=" text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white p-2 rounded-lg">
                <PawPrint className="w-6 h-6 text-sage-dark" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">M.T.PawParadise</span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Making the world a better place for our furry, feathered, and scaled friends, one paw at a time.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-soft transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/shop" className="hover:text-orange-soft transition-colors">Shop All Products</Link></li>
              <li><Link to="/adopt" className="hover:text-orange-soft transition-colors">Adoption Center</Link></li>
              <li><Link to="/community" className="hover:text-orange-soft transition-colors">Community Hub</Link></li>
              <li><Link to="/quiz" className="hover:text-orange-soft transition-colors">Pet Quiz</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-orange-soft transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-orange-soft transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-orange-soft transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-soft transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-soft" />
                mariyatisha@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-soft" />
                +8801853969990
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-orange-soft" />
                123 Pet Lane, Kushtia City, Khulna
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} PawParadise. All rights reserved. Built with love for pets.</p>
        </div>
      </div>
    </footer>
  );
}
