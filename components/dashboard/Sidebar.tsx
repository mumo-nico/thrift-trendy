"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, FolderTree, Award, ShoppingCart, Store, Users, Star, Settings, FileText, LogOut, X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/dashboard/products", icon: Package },
  { name: "Categories", href: "/dashboard/categories", icon: FolderTree },
  { name: "Brands", href: "/dashboard/brands", icon: Award },
  { name: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { name: "On Shop Sales", href: "/dashboard/sales", icon: Store },
  { name: "Customers", href: "/dashboard/customers", icon: Users },
  { name: "Reviews", href: "/dashboard/reviews", icon: Star },
  { name: "Shop Settings", href: "/dashboard/settings", icon: Settings },
  { name: "Blog", href: "/dashboard/blog", icon: FileText },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-navy text-white z-50 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <Link href="/" className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              THRIFT<span className="text-rose">TRENDY</span>
            </Link>
            <button onClick={onClose} className="lg:hidden p-2 hover:bg-white/10 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? "bg-sky-500 text-white"
                          : "text-white/70 hover:bg-sky-500/20 hover:text-white"
                      }`}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/10">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:bg-sky-500/20 hover:text-white transition-all" style={{ fontFamily: "var(--font-body)" }}>
              <LogOut className="w-5 h-5" />
              Back to Store
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

