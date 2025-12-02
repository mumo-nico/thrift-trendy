"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import AddItemModal from "@/components/dashboard/AddItemModal";

const brands = [
  { id: 1, name: "Nike", slug: "nike", products: 45, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop", status: "Active" },
  { id: 2, name: "Adidas", slug: "adidas", products: 38, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=100&h=100&fit=crop", status: "Active" },
  { id: 3, name: "Zara", slug: "zara", products: 67, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop", status: "Active" },
  { id: 4, name: "H&M", slug: "hm", products: 52, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&h=100&fit=crop", status: "Active" },
  { id: 5, name: "Gucci", slug: "gucci", products: 23, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop", status: "Active" },
  { id: 6, name: "Prada", slug: "prada", products: 18, image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=100&h=100&fit=crop", status: "Inactive" },
];

const fields = [
  { name: "name", label: "Brand Name", type: "text" as const, placeholder: "Enter brand name" },
  { name: "slug", label: "Slug", type: "text" as const, placeholder: "brand-slug" },
  { name: "website", label: "Website", type: "text" as const, placeholder: "https://example.com" },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Enter brand description" },
  { name: "status", label: "Status", type: "select" as const, options: ["Active", "Inactive"] },
];

export default function BrandsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Brands</h1>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage product brands</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span style={{ fontFamily: "var(--font-body)" }}>Add Brand</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search brands..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Brand</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Products</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {brands.map((brand) => (
                <tr key={brand.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={brand.image} alt={brand.name} className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-sm font-medium text-gray-800">{brand.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{brand.slug}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{brand.products}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${brand.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>{brand.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Edit className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AddItemModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Brand" fields={fields} />
    </div>
  );
}

