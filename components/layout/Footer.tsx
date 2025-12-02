"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Send, CreditCard, Shield, Truck, RotateCcw } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="border-b border-white/10">
        <div className="container py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4">
              <Truck className="w-10 h-10 text-gold" />
              <div>
                <h4 className="font-semibold text-sm uppercase" style={{ fontFamily: "var(--font-display)" }}>Free Shipping</h4>
                <p className="text-xs text-white/60" style={{ fontFamily: "var(--font-body)" }}>On orders over Ksh 5,000</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <RotateCcw className="w-10 h-10 text-gold" />
              <div>
                <h4 className="font-semibold text-sm uppercase" style={{ fontFamily: "var(--font-display)" }}>Easy Returns</h4>
                <p className="text-xs text-white/60" style={{ fontFamily: "var(--font-body)" }}>30 day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Shield className="w-10 h-10 text-gold" />
              <div>
                <h4 className="font-semibold text-sm uppercase" style={{ fontFamily: "var(--font-display)" }}>Secure Payment</h4>
                <p className="text-xs text-white/60" style={{ fontFamily: "var(--font-body)" }}>100% secure checkout</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CreditCard className="w-10 h-10 text-gold" />
              <div>
                <h4 className="font-semibold text-sm uppercase" style={{ fontFamily: "var(--font-display)" }}>Multiple Payment</h4>
                <p className="text-xs text-white/60" style={{ fontFamily: "var(--font-body)" }}>Various payment methods</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>THRIFT<span className="text-gold">TRENDY</span></h2>
            <p className="text-white/70 text-sm mb-6 max-w-sm" style={{ fontFamily: "var(--font-body)" }}>Discover the latest fashion trends at unbeatable prices. Quality clothing and kicks for the modern trendsetter.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-display)" }}>Quick Links</h4>
            <ul className="space-y-3 text-sm text-white/70" style={{ fontFamily: "var(--font-body)" }}>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/products" className="hover:text-gold transition-colors">Store Locator</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Blog</Link></li>
              <li><Link href="/products" className="hover:text-gold transition-colors">Affiliate Program</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-display)" }}>Customer Service</h4>
            <ul className="space-y-3 text-sm text-white/70" style={{ fontFamily: "var(--font-body)" }}>
              <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Track Order</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-display)" }}>Newsletter</h4>
            <p className="text-white/70 text-sm mb-4" style={{ fontFamily: "var(--font-body)" }}>Subscribe for exclusive offers and updates.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="flex-1 px-4 py-3 bg-white/10 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-gold" style={{ fontFamily: "var(--font-body)" }} />
              <button className="px-4 py-3 bg-gold text-navy hover:bg-gold/90 transition-colors"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm" style={{ fontFamily: "var(--font-body)" }}>© 2024 ThriftyTrend. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <div className="h-6 px-3 bg-white/20 rounded flex items-center text-xs font-bold" style={{ fontFamily: "var(--font-body)" }}>VISA</div>
              <div className="h-6 px-3 bg-white/20 rounded flex items-center text-xs font-bold" style={{ fontFamily: "var(--font-body)" }}>MASTERCARD</div>
              <div className="h-6 px-3 bg-white/20 rounded flex items-center text-xs font-bold" style={{ fontFamily: "var(--font-body)" }}>PAYPAL</div>
            </div>
            <div className="flex items-center gap-4 text-white/60 text-sm" style={{ fontFamily: "var(--font-body)" }}>
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

