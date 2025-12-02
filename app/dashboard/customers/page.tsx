"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, Mail, Phone } from "lucide-react";
import AddItemModal from "@/components/dashboard/AddItemModal";

const customers = [
  { id: 1, name: "John Mwangi", email: "john@example.com", phone: "+254 712 345 678", orders: 12, spent: 45600, joined: "2023-06-15", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" },
  { id: 2, name: "Grace Wanjiku", email: "grace@example.com", phone: "+254 723 456 789", orders: 8, spent: 32400, joined: "2023-08-22", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
  { id: 3, name: "David Ochieng", email: "david@example.com", phone: "+254 734 567 890", orders: 15, spent: 58900, joined: "2023-04-10", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" },
  { id: 4, name: "Faith Njeri", email: "faith@example.com", phone: "+254 745 678 901", orders: 6, spent: 24500, joined: "2023-10-05", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" },
  { id: 5, name: "Peter Kamau", email: "peter@example.com", phone: "+254 756 789 012", orders: 20, spent: 78200, joined: "2023-02-18", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
  { id: 6, name: "Mary Akinyi", email: "mary@example.com", phone: "+254 767 890 123", orders: 4, spent: 15800, joined: "2023-11-30", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" },
];

const fields = [
  { name: "name", label: "Full Name", type: "text" as const, placeholder: "Enter customer name" },
  { name: "email", label: "Email Address", type: "email" as const, placeholder: "customer@example.com" },
  { name: "phone", label: "Phone Number", type: "tel" as const, placeholder: "+254 7XX XXX XXX" },
  { name: "address", label: "Address", type: "textarea" as const, placeholder: "Enter customer address" },
];

export default function CustomersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Customers</h1>
          <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: "var(--font-body)" }}>Manage your customer base</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90 transition-colors">
          <Plus className="w-5 h-5" />
          <span style={{ fontFamily: "var(--font-body)" }}>Add Customer</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search customers..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total Spent</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Joined</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={customer.image} alt={customer.name} className="w-10 h-10 rounded-full object-cover" />
                      <span className="text-sm font-medium text-gray-800">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-gray-600 flex items-center gap-1"><Mail className="w-3 h-3" /> {customer.email}</span>
                      <span className="text-sm text-gray-600 flex items-center gap-1"><Phone className="w-3 h-3" /> {customer.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{customer.orders}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">Ksh {customer.spent.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{customer.joined}</td>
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

        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1-6 of 8,234 customers</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-navy text-white rounded-lg text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>

      <AddItemModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Customer" fields={fields} />
    </div>
  );
}

