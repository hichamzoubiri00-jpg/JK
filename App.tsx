
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import ChannelList from './components/ChannelList';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  return (
    <div className="min-h-screen text-right">
      <Navbar setView={setView} currentView={view} />
      
      {view === 'landing' ? (
        <main>
          <Hero setView={setView} />
          <Features />
          <Pricing />
          <Footer />
        </main>
      ) : (
        <main className="pt-24 px-4 pb-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse gap-8">
            <div className="w-full md:w-3/4">
              <ChannelList />
            </div>
            <div className="w-full md:w-1/4 space-y-6">
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">اشتراكي</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">الحالة</span>
                  <span className="text-green-400 font-medium">نشط</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">ينتهي في</span>
                  <span className="text-white">24 أكتوبر 2025</span>
                </div>
                <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors font-semibold">
                  تجديد الخطة
                </button>
              </div>
              
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-xl font-bold mb-4">إحصائيات سريعة</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <i className="fas fa-tv"></i>
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase">القنوات المباشرة</p>
                      <p className="font-bold">12,400+</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                      <i className="fas fa-film"></i>
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase">أفلام VOD</p>
                      <p className="font-bold">45,000+</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};

export default App;
