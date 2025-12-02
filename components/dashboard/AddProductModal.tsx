"use client";

import { useState } from "react";
import { X, Upload, Plus, Trash2 } from "lucide-react";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddProductModal = ({ isOpen, onClose }: AddProductModalProps) => {
  const [colors, setColors] = useState<string[]>(["Black", "White"]);
  const [sizes, setSizes] = useState<string[]>(["S", "M", "L", "XL"]);
  const [newColor, setNewColor] = useState("");
  const [newSize, setNewSize] = useState("");
  const [secondaryImages, setSecondaryImages] = useState<string[]>([]);

  if (!isOpen) return null;

  const addColor = () => {
    if (newColor && !colors.includes(newColor)) {
      setColors([...colors, newColor]);
      setNewColor("");
    }
  };

  const addSize = () => {
    if (newSize && !sizes.includes(newSize)) {
      setSizes([...sizes, newSize]);
      setNewSize("");
    }
  };

  const addSecondaryImage = () => {
    if (secondaryImages.length < 10) {
      setSecondaryImages([...secondaryImages, `Image ${secondaryImages.length + 1}`]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 uppercase" style={{ fontFamily: "var(--font-display)" }}>Add New Product</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Enter product name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Enter SKU" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price (Ksh)</label>
              <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Original Price (Ksh)</label>
              <input type="number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                <option>Select category</option>
                <option>Women&apos;s Fashion</option>
                <option>Men&apos;s Fashion</option>
                <option>Footwear</option>
                <option>Accessories</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                <option>Select brand</option>
                <option>Nike</option>
                <option>Adidas</option>
                <option>Zara</option>
                <option>H&M</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Enter product description" />
          </div>

          {/* Primary Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Image</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-sky-500 transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Secondary Images */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">Secondary Images (up to 10)</label>
              <button onClick={addSecondaryImage} disabled={secondaryImages.length >= 10} className="text-sm text-sky-600 hover:text-sky-700 flex items-center gap-1 disabled:opacity-50">
                <Plus className="w-4 h-4" /> Add Image
              </button>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {secondaryImages.map((img, idx) => (
                <div key={idx} className="relative aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
                  <span className="text-xs text-gray-400">{img}</span>
                  <button onClick={() => setSecondaryImages(secondaryImages.filter((_, i) => i !== idx))} className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Color Variants */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color Variants</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {colors.map((color) => (
                <span key={color} className="px-3 py-1 bg-gray-100 rounded-full text-sm flex items-center gap-2">
                  {color}
                  <button onClick={() => setColors(colors.filter(c => c !== color))} className="text-gray-400 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newColor} onChange={(e) => setNewColor(e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg" placeholder="Add color" />
              <button onClick={addColor} className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90">Add</button>
            </div>
          </div>

          {/* Size Variants */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Size Variants</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {sizes.map((size) => (
                <span key={size} className="px-3 py-1 bg-gray-100 rounded-full text-sm flex items-center gap-2">
                  {size}
                  <button onClick={() => setSizes(sizes.filter(s => s !== size))} className="text-gray-400 hover:text-red-500"><Trash2 className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={newSize} onChange={(e) => setNewSize(e.target.value)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg" placeholder="Add size" />
              <button onClick={addSize} className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/90">Add</button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-sky-600 rounded" />
              <span className="text-sm text-gray-700">Mark as New Arrival</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-sky-600 rounded" />
              <span className="text-sm text-gray-700">Featured Product</span>
            </label>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
          <button className="px-6 py-2 bg-navy text-white rounded-lg hover:bg-navy/90">Add Product</button>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;

