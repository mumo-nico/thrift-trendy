"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import AddItemModal from "@/components/dashboard/AddItemModal";

const categories = [
  { id: 1, name: "Women's Fashion", slug: "womens-fashion", products: 156, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop", status: "Active" },
  { id: 2, name: "Men's Fashion", slug: "mens-fashion", products: 124, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&h=100&fit=crop", status: "Active" },
  { id: 3, name: "Footwear", slug: "footwear", products: 89, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop", status: "Active" },
  { id: 4, name: "Accessories", slug: "accessories", products: 67, image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=100&h=100&fit=crop", status: "Active" },
  { id: 5, name: "Bags & Purses", slug: "bags-purses", products: 45, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop", status: "Active" },
  { id: 6, name: "Jewelry", slug: "jewelry", products: 34, image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=100&h=100&fit=crop", status: "Inactive" },
];

const fields = [
  { name: "name", label: "Category Name", type: "text" as const, placeholder: "Enter category name" },
  { name: "slug", label: "Slug", type: "text" as const, placeholder: "category-slug" },
  { name: "description", label: "Description", type: "textarea" as const, placeholder: "Enter category description" },
  { name: "status", label: "Status", type: "select" as const, options: ["Active", "Inactive"] },
];

export default function CategoriesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Categories</h1>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage product categories</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span style={{ fontFamily: "var(--font-body)" }}>Add Category</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search categories..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Slug</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Products</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={category.image} alt={category.name} className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-sm font-medium text-gray-800">{category.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{category.slug}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{category.products}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${category.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>{category.status}</span>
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

      <AddItemModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Category" fields={fields} />
    </div>
  );
}

