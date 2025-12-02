"use client";

import { useState } from "react";
import { Search, Eye, Truck, CheckCircle } from "lucide-react";

const orders = [
  { id: "#ORD-001", customer: "John Doe", email: "john@example.com", items: 3, total: 8500, status: "Completed", payment: "M-Pesa", date: "2024-01-15" },
  { id: "#ORD-002", customer: "Jane Smith", email: "jane@example.com", items: 2, total: 6200, status: "Processing", payment: "Card", date: "2024-01-15" },
  { id: "#ORD-003", customer: "Mike Johnson", email: "mike@example.com", items: 1, total: 2800, status: "Pending", payment: "M-Pesa", date: "2024-01-14" },
  { id: "#ORD-004", customer: "Sarah Wilson", email: "sarah@example.com", items: 4, total: 12400, status: "Shipped", payment: "Card", date: "2024-01-14" },
  { id: "#ORD-005", customer: "Chris Brown", email: "chris@example.com", items: 2, total: 5600, status: "Completed", payment: "M-Pesa", date: "2024-01-13" },
  { id: "#ORD-006", customer: "Emily Davis", email: "emily@example.com", items: 1, total: 3200, status: "Cancelled", payment: "Card", date: "2024-01-13" },
  { id: "#ORD-007", customer: "David Lee", email: "david@example.com", items: 5, total: 15800, status: "Processing", payment: "M-Pesa", date: "2024-01-12" },
  { id: "#ORD-008", customer: "Lisa Anderson", email: "lisa@example.com", items: 2, total: 4500, status: "Shipped", payment: "Card", date: "2024-01-12" },
];

export default function OrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState("All");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Orders</h1>
        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage customer orders</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "All Orders", count: 1234, color: "bg-gray-100 text-gray-800" },
          { label: "Pending", count: 45, color: "bg-yellow-100 text-yellow-800" },
          { label: "Processing", count: 89, color: "bg-blue-100 text-blue-800" },
          { label: "Completed", count: 1100, color: "bg-green-100 text-green-800" },
        ].map((stat) => (
          <div key={stat.label} className={`p-4 rounded-xl ${stat.color}`}>
            <p className="text-2xl font-bold">{stat.count}</p>
            <p className="text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search orders..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
          <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
            <option>All Status</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
          <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Items</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Payment</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-800">{order.customer}</p>
                    <p className="text-xs text-gray-500">{order.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.items}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">Ksh {order.total.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === "Completed" ? "bg-green-100 text-green-700" :
                      order.status === "Processing" ? "bg-blue-100 text-blue-700" :
                      order.status === "Shipped" ? "bg-purple-100 text-purple-700" :
                      order.status === "Cancelled" ? "bg-red-100 text-red-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>{order.status}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600" title="View"><Eye className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-blue-600" title="Ship"><Truck className="w-4 h-4" /></button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-green-600" title="Complete"><CheckCircle className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1-8 of 1,234 orders</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-navy text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

