
import React, { useState } from 'react';

const CHANNELS = [
  { id: 1, name: 'سكاي سبورت - الحدث الرئيسي', category: 'رياضة', quality: '4K', logo: '⚽' },
  { id: 2, name: 'اتش بي او HD', category: 'أفلام', quality: 'FHD', logo: '🎬' },
  { id: 3, name: 'بي بي سي ون', category: 'عام', quality: 'FHD', logo: '📺' },
  { id: 4, name: 'ناشونال جيوغرافيك', category: 'وثائقي', quality: '4K', logo: '🌍' },
  { id: 5, name: 'سي ان ان العالمية', category: 'أخبار', quality: 'HD', logo: '📰' },
  { id: 6, name: 'ديزني تشانل', category: 'أطفال', quality: 'FHD', logo: '🏰' },
  { id: 7, name: 'بي إن سبورتس 1 بريميوم', category: 'رياضة', quality: '4K', logo: '⚽' },
  { id: 8, name: 'ديسكفري تشانل', category: 'وثائقي', quality: 'FHD', logo: '🔍' },
];

const ChannelList: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [search, setSearch] = useState('');

  const categories = ['الكل', 'رياضة', 'أفلام', 'أخبار', 'وثائقي', 'أطفال'];
  
  const filtered = CHANNELS.filter(c => 
    (activeCategory === 'الكل' || c.category === activeCategory) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-right">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-black">تصفح القنوات</h2>
        <div className="relative">
          <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="ابحث عن قناة..." 
            className="pr-12 pl-6 py-3 bg-zinc-900 border border-white/10 rounded-xl focus:outline-none focus:border-blue-500 w-full md:w-80"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar flex-row-reverse">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-bold transition-all ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(channel => (
          <div key={channel.id} className="glass-card p-4 rounded-2xl flex items-center gap-4 hover:border-blue-500/40 transition-all group cursor-pointer">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-3xl shadow-inner border border-white/5 group-hover:scale-105 transition-transform">
              {channel.logo}
            </div>
            <div className="flex-grow text-right">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter bg-blue-500/10 px-2 py-0.5 rounded">
                  {channel.quality}
                </span>
                <span className="text-[10px] text-gray-500 uppercase">{channel.category}</span>
              </div>
              <h4 className="font-bold text-sm line-clamp-1">{channel.name}</h4>
              <div className="mt-2 h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-2/3 ml-auto"></div>
              </div>
            </div>
            <div className="text-gray-600 group-hover:text-white transition-colors rotate-180">
              <i className="fas fa-chevron-right"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChannelList;
