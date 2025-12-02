"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, Eye, Calendar } from "lucide-react";
import AddItemModal from "@/components/dashboard/AddItemModal";

const posts = [
  { id: 1, title: "Top 10 Fashion Trends for 2024", slug: "top-10-fashion-trends-2024", author: "Admin", status: "Published", views: 1234, date: "2024-01-15", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=150&fit=crop" },
  { id: 2, title: "How to Style Your Thrift Finds", slug: "how-to-style-thrift-finds", author: "Admin", status: "Published", views: 892, date: "2024-01-12", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=200&h=150&fit=crop" },
  { id: 3, title: "Sustainable Fashion: A Complete Guide", slug: "sustainable-fashion-guide", author: "Admin", status: "Draft", views: 0, date: "2024-01-10", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop" },
  { id: 4, title: "Best Sneakers Under Ksh 5,000", slug: "best-sneakers-under-5000", author: "Admin", status: "Published", views: 2156, date: "2024-01-08", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=150&fit=crop" },
  { id: 5, title: "Accessorizing 101: Jewelry Tips", slug: "accessorizing-jewelry-tips", author: "Admin", status: "Published", views: 567, date: "2024-01-05", image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=200&h=150&fit=crop" },
  { id: 6, title: "Summer Wardrobe Essentials", slug: "summer-wardrobe-essentials", author: "Admin", status: "Scheduled", views: 0, date: "2024-01-20", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&h=150&fit=crop" },
];

const fields = [
  { name: "title", label: "Post Title", type: "text" as const, placeholder: "Enter post title" },
  { name: "slug", label: "Slug", type: "text" as const, placeholder: "post-slug" },
  { name: "category", label: "Category", type: "select" as const, options: ["Fashion Tips", "Style Guide", "Trends", "Sustainability", "Product Reviews"] },
  { name: "content", label: "Content", type: "textarea" as const, placeholder: "Write your blog post content..." },
  { name: "status", label: "Status", type: "select" as const, options: ["Draft", "Published", "Scheduled"] },
];

export default function BlogPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Blog</h1>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage blog posts</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span style={{ fontFamily: "var(--font-body)" }}>New Post</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Posts</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">24</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Views</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">45,678</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Drafts</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">3</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search posts..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
            <option>All Status</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Scheduled</option>
          </select>
        </div>

        <div className="divide-y divide-gray-100">
          {posts.map((post) => (
            <div key={post.id} className="p-4 hover:bg-gray-50 flex gap-4">
              <img src={post.image} alt={post.title} className="w-32 h-20 rounded-lg object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-800 truncate">{post.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">/{post.slug}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                    post.status === "Published" ? "bg-green-100 text-green-700" :
                    post.status === "Scheduled" ? "bg-blue-100 text-blue-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>{post.status}</span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {post.views.toLocaleString()} views</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Eye className="w-4 h-4" /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"><Edit className="w-4 h-4" /></button>
                <button className="p-2 hover:bg-gray-100 rounded-lg text-red-600"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1-6 of 24 posts</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-navy text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>

      <AddItemModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Post" fields={fields} />
    </div>
  );
}

