"use client";

import { Search, Star, CheckCircle, XCircle, Eye } from "lucide-react";

const reviews = [
  { id: 1, customer: "John Mwangi", product: "Nike Air Max 270", rating: 5, comment: "Amazing quality! The shoes are exactly as described and very comfortable.", status: "Approved", date: "2024-01-15", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop" },
  { id: 2, customer: "Grace Wanjiku", product: "Designer Evening Gown", rating: 4, comment: "Beautiful dress, fits perfectly. Delivery was a bit slow though.", status: "Pending", date: "2024-01-14", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop" },
  { id: 3, customer: "David Ochieng", product: "Leather Bomber Jacket", rating: 5, comment: "Excellent quality leather. Worth every shilling!", status: "Approved", date: "2024-01-14", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop" },
  { id: 4, customer: "Faith Njeri", product: "Gold Jewelry Set", rating: 3, comment: "Good product but packaging could be better.", status: "Pending", date: "2024-01-13", image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=100&h=100&fit=crop" },
  { id: 5, customer: "Peter Kamau", product: "Premium Cotton Hoodie", rating: 5, comment: "Super comfortable and great fit. Will buy more!", status: "Approved", date: "2024-01-13", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&h=100&fit=crop" },
  { id: 6, customer: "Mary Akinyi", product: "Classic Leather Sneakers", rating: 2, comment: "Size was smaller than expected. Had to return.", status: "Rejected", date: "2024-01-12", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop" },
];

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Reviews</h1>
        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage customer reviews</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Reviews</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">1,234</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Average Rating</p>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-2xl font-bold text-gray-800">4.5</p>
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">23</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">This Month</p>
          <p className="text-2xl font-bold text-green-600 mt-1">+156</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search reviews..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
            <option>All Status</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
            <option>All Ratings</option>
            <option>5 Stars</option>
            <option>4 Stars</option>
            <option>3 Stars</option>
            <option>2 Stars</option>
            <option>1 Star</option>
          </select>
        </div>

        <div className="divide-y divide-gray-100">
          {reviews.map((review) => (
            <div key={review.id} className="p-6 hover:bg-gray-50">
              <div className="flex gap-4">
                <img src={review.image} alt={review.product} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{review.product}</p>
                      <p className="text-xs text-gray-500 mt-1">by {review.customer} • {review.date}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                      review.status === "Approved" ? "bg-green-100 text-green-700" :
                      review.status === "Rejected" ? "bg-red-100 text-red-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>{review.status}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-green-600 bg-green-50 rounded-lg hover:bg-green-100">
                      <CheckCircle className="w-3 h-3" /> Approve
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                      <XCircle className="w-3 h-3" /> Reject
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <Eye className="w-3 h-3" /> View Product
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1-6 of 1,234 reviews</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-navy text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

