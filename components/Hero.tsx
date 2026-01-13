
import React from 'react';

interface HeroProps {
  setView: (view: 'landing' | 'dashboard') => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/10 text-xs font-bold text-blue-400 mb-8 uppercase tracking-widest">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
          جديد: بث بدقة 4K Ultra HD متاح الآن
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
          مركز الترفيه <br />
          <span className="gradient-text">الأفضل</span> لك.
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          استمتع بأكثر من 12,000 قناة مباشرة، 45,000+ فيلم ومسلسل بدقة 4K مذهلة. 
          بدون تقطيع، استقرار بنسبة 99.9%، ودعم لجميع أجهزتك.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button 
            onClick={() => setView('dashboard')}
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all transform hover:-translate-y-1"
          >
            ابدأ تجربتك المجانية
          </button>
          <button className="px-10 py-5 glass-card hover:bg-white/5 text-white font-bold rounded-2xl border border-white/10 transition-all">
            عرض قائمة القنوات
          </button>
        </div>

        <div className="mt-20 w-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
          <img 
            src="https://picsum.photos/id/2/1200/600" 
            alt="App Preview" 
            className="w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          <div className="absolute bottom-10 right-10 flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <i className="fas fa-play text-white"></i>
             </div>
             <div className="text-right">
                <p className="text-sm font-bold">شاهد الإعلان</p>
                <p className="text-xs text-gray-400">اكتشف واجهة المستخدم</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
