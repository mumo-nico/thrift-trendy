"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto animate-fade-up">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
        <div className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>THRIFTY<span className="text-rose">TREND</span></h2>
            <p className="text-gray-500 text-sm mt-2">{isLogin ? "Welcome back! Please login." : "Create an account."}</p>
          </div>
          <div className="flex border-b border-gray-200 mb-6">
            <button onClick={() => setIsLogin(true)} className={`flex-1 py-3 text-sm font-semibold uppercase tracking-wider ${isLogin ? "text-rose border-b-2 border-rose" : "text-gray-400"}`}>Login</button>
            <button onClick={() => setIsLogin(false)} className={`flex-1 py-3 text-sm font-semibold uppercase tracking-wider ${!isLogin ? "text-rose border-b-2 border-rose" : "text-gray-400"}`}>Sign Up</button>
          </div>
          <form className="space-y-4">
            {!isLogin && <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose text-sm" />}
            <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose text-sm" />
            {!isLogin && <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose text-sm" />}
            <input type="password" placeholder="Password" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose text-sm" />
            {!isLogin && <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose text-sm" />}
            <button type="submit" className="w-full py-3 bg-navy text-white font-semibold uppercase tracking-wider rounded-lg hover:bg-navy/90">{isLogin ? "Login" : "Create Account"}</button>
          </form>
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-sm">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button className="py-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">Google</button>
            <button className="py-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">Facebook</button>
            <button className="py-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">Apple</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

