"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, Calendar } from "lucide-react";
import AddItemModal from "@/components/dashboard/AddItemModal";

const sales = [
  { id: 1, customer: "Walk-in Customer", items: 2, total: 5200, payment: "Cash", staff: "Mary K.", date: "2024-01-15 14:30" },
  { id: 2, customer: "John Mwangi", items: 3, total: 8400, payment: "M-Pesa", staff: "Peter O.", date: "2024-01-15 13:45" },
  { id: 3, customer: "Walk-in Customer", items: 1, total: 2800, payment: "Cash", staff: "Mary K.", date: "2024-01-15 12:20" },
  { id: 4, customer: "Grace Wanjiku", items: 4, total: 12600, payment: "Card", staff: "James M.", date: "2024-01-15 11:15" },
  { id: 5, customer: "Walk-in Customer", items: 2, total: 4500, payment: "M-Pesa", staff: "Peter O.", date: "2024-01-15 10:30" },
  { id: 6, customer: "David Ochieng", items: 1, total: 3200, payment: "Cash", staff: "Mary K.", date: "2024-01-14 16:45" },
  { id: 7, customer: "Walk-in Customer", items: 3, total: 7800, payment: "M-Pesa", staff: "James M.", date: "2024-01-14 15:20" },
  { id: 8, customer: "Faith Njeri", items: 2, total: 5600, payment: "Card", staff: "Peter O.", date: "2024-01-14 14:00" },
];

const fields = [
  { name: "customer", label: "Customer Name", type: "text" as const, placeholder: "Walk-in Customer" },
  { name: "items", label: "Number of Items", type: "number" as const, placeholder: "0" },
  { name: "total", label: "Total Amount (Ksh)", type: "number" as const, placeholder: "0" },
  { name: "payment", label: "Payment Method", type: "select" as const, options: ["Cash", "M-Pesa", "Card"] },
  { name: "staff", label: "Staff Member", type: "select" as const, options: ["Mary K.", "Peter O.", "James M."] },
];

export default function SalesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const todayTotal = sales.filter(s => s.date.includes("2024-01-15")).reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>On Shop Sales</h1>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Record in-store sales</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span style={{ fontFamily: "var(--font-body)" }}>New Sale</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <p className="text-sm text-green-600 font-medium">Today&apos;s Sales</p>
          <p className="text-3xl font-bold text-green-700 mt-2">Ksh {todayTotal.toLocaleString()}</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <p className="text-sm text-blue-600 font-medium">Transactions Today</p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{sales.filter(s => s.date.includes("2024-01-15")).length}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <p className="text-sm text-purple-600 font-medium">Average Sale</p>
          <p className="text-3xl font-bold text-purple-700 mt-2">Ksh {Math.round(todayTotal / sales.filter(s => s.date.includes("2024-01-15")).length).toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search sales..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input type="date" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Items</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Payment</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Staff</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date/Time</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">#{sale.id.toString().padStart(4, "0")}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.items}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">Ksh {sale.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      sale.payment === "Cash" ? "bg-green-100 text-green-700" :
                      sale.payment === "M-Pesa" ? "bg-blue-100 text-blue-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>{sale.payment}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.staff}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{sale.date}</td>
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

      <AddItemModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Record New Sale" fields={fields} hasImage={false} />
    </div>
  );
}

