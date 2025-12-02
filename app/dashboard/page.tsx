"use client";

import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, DollarSign, Eye, ShoppingBag } from "lucide-react";

const stats = [
  { name: "Total Revenue", value: "Ksh 2,450,000", change: "+12.5%", up: true, icon: DollarSign, color: "bg-green-500" },
  { name: "Total Orders", value: "1,234", change: "+8.2%", up: true, icon: ShoppingCart, color: "bg-blue-500" },
  { name: "Total Products", value: "456", change: "+3.1%", up: true, icon: Package, color: "bg-purple-500" },
  { name: "Total Customers", value: "8,234", change: "+15.3%", up: true, icon: Users, color: "bg-orange-500" },
  { name: "Page Views", value: "125,430", change: "+22.4%", up: true, icon: Eye, color: "bg-pink-500" },
  { name: "Conversion Rate", value: "3.24%", change: "-0.5%", up: false, icon: ShoppingBag, color: "bg-red-500" },
];

const recentOrders = [
  { id: "#ORD-001", customer: "John Doe", product: "Nike Air Max", amount: "Ksh 3,500", status: "Completed", date: "2024-01-15" },
  { id: "#ORD-002", customer: "Jane Smith", product: "Designer Dress", amount: "Ksh 4,800", status: "Processing", date: "2024-01-15" },
  { id: "#ORD-003", customer: "Mike Johnson", product: "Leather Jacket", amount: "Ksh 2,800", status: "Pending", date: "2024-01-14" },
  { id: "#ORD-004", customer: "Sarah Wilson", product: "Gold Jewelry Set", amount: "Ksh 1,200", status: "Completed", date: "2024-01-14" },
  { id: "#ORD-005", customer: "Chris Brown", product: "Running Shoes", amount: "Ksh 3,800", status: "Shipped", date: "2024-01-13" },
];

const topProducts = [
  { name: "Nike Air Max 270", sales: 234, revenue: "Ksh 819,000", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop" },
  { name: "Designer Evening Gown", sales: 189, revenue: "Ksh 907,200", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&h=100&fit=crop" },
  { name: "Leather Bomber Jacket", sales: 156, revenue: "Ksh 436,800", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop" },
  { name: "Gold Jewelry Set", sales: 142, revenue: "Ksh 170,400", image: "https://images.unsplash.com/photo-1591348122449-02525d70379b?w=100&h=100&fit=crop" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Welcome back! Here&apos;s your store overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.up ? "text-green-600" : "text-red-600"}`}>
                  {stat.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-body)" }}>{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>{stat.name}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        order.status === "Completed" ? "bg-green-100 text-green-700" :
                        order.status === "Processing" ? "bg-blue-100 text-blue-700" :
                        order.status === "Shipped" ? "bg-purple-100 text-purple-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Top Products</h2>
          </div>
          <div className="p-6 space-y-4">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sales} sales</p>
                </div>
                <p className="text-sm font-bold text-gray-800">{product.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

