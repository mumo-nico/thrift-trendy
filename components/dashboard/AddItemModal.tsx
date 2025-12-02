"use client";

import { X, Upload } from "lucide-react";

interface Field {
  name: string;
  label: string;
  type: "text" | "number" | "email" | "tel" | "textarea" | "select" | "date";
  placeholder?: string;
  options?: string[];
}

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fields: Field[];
  hasImage?: boolean;
}

const AddItemModal = ({ isOpen, onClose, title, fields, hasImage = true }: AddItemModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-4">
          {hasImage && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-sky-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Click to upload</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
              </div>
            </div>
          )}

          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
              {field.type === "textarea" ? (
                <textarea rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder={field.placeholder} />
              ) : field.type === "select" ? (
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                  <option value="">Select {field.label.toLowerCase()}</option>
                  {field.options?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              ) : (
                <input type={field.type} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder={field.placeholder} />
              )}
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
          <button className="px-6 py-2 bg-navy text-white rounded-lg hover:bg-navy/90">Save</button>
        </div>
      </div>
    </div>
  );
};

export default AddItemModal;

