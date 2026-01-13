
import React from 'react';

const PLANS = [
  {
    name: 'الباقة الأساسية',
    price: '14.99',
    period: 'شهر',
    features: ['جهاز واحد', 'جودة Full HD', '12,000 قناة', 'دعم فني 24/7'],
    popular: false
  },
  {
    name: 'الباقة المثالية',
    price: '39.99',
    period: '6 أشهر',
    features: ['جهازين في وقت واحد', 'دعم 4K/8K', 'تقنية مضادة للتعليق', 'أولوية في الدعم', 'وصول كامل للمكتبة'],
    popular: true
  },
  {
    name: 'الباقة السنوية',
    price: '59.99',
    period: 'سنة',
    features: ['3 أجهزة', 'جميع المميزات مدرجة', 'مساعدة مجانية في الإعداد', 'مجتمع خاص للمشتركين'],
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 text-right">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">أسعار بسيطة وشفافة</h2>
          <p className="text-gray-400">اختر الباقة التي تناسب احتياجاتك الترفيهية.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative p-8 rounded-3xl flex flex-col ${plan.popular ? 'bg-blue-600 shadow-2xl shadow-blue-500/30 scale-105 z-10' : 'glass-card'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  الأكثر مبيعاً
                </div>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">${plan.price}</span>
                <span className={`text-sm ${plan.popular ? 'text-blue-200' : 'text-gray-400'}`}>/ {plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <i className={`fas fa-check-circle ${plan.popular ? 'text-white' : 'text-blue-500'}`}></i>
                    {f}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-white text-blue-600 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                اشترك الآن
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
