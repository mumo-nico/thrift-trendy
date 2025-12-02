"use client";

import { Phone, Mail, MapPin } from "lucide-react";

const Topbar = () => {
  return (
    <div className="bg-navy text-white py-2 text-xs" style={{ fontFamily: "var(--font-body)" }}>
      <div className="container flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-6">
          <a href="tel:+254796519795" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Phone className="w-3 h-3" />
            <span>+254 796 519 795</span>
          </a>
          <a href="mailto:info@thriftytrend.com" className="flex items-center gap-2 hover:text-gold transition-colors">
            <Mail className="w-3 h-3" />
            <span>info@thriftytrend.com</span>
          </a>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3 h-3" />
          <span>Free Shipping on Orders Over Ksh 5,000</span>
        </div>
        <div className="flex items-center gap-4">
          <select className="bg-transparent border-none text-xs cursor-pointer focus:outline-none">
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
          </select>
          <select className="bg-transparent border-none text-xs cursor-pointer focus:outline-none">
            <option value="kes">KES</option>
            <option value="usd">USD</option>
            <option value="eur">EUR</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

