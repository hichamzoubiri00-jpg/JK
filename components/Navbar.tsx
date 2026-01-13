
import React from 'react';

interface NavbarProps {
  setView: (view: 'landing' | 'dashboard') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView('landing')}
        >
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <i className="fas fa-play text-white text-lg"></i>
          </div>
          <span className="text-2xl font-black tracking-tight group-hover:text-blue-400 transition-colors">فيجن<span className="text-blue-500">فلو</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">المميزات</a>
          <a href="#pricing" className="text-sm font-bold text-gray-400 hover:text-white transition-colors">الأسعار</a>
          <button 
            onClick={() => setView('dashboard')}
            className={`text-sm font-bold transition-colors ${currentView === 'dashboard' ? 'text-blue-400' : 'text-gray-400 hover:text-white'}`}
          >
            لوحة التحكم
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-bold text-gray-300 hover:text-white">تسجيل الدخول</button>
          <button 
            onClick={() => setView('dashboard')}
            className="px-6 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-blue-500 hover:text-white transition-all transform active:scale-95"
          >
            ابدأ الآن
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
