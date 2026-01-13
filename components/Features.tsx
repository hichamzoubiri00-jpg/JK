
import React from 'react';

const FEATURE_DATA = [
  {
    icon: 'fa-bolt',
    title: 'تنقل فائق السرعة',
    desc: 'تنقل بين القنوات في أقل من 0.5 ثانية بفضل شبكة CDN المتقدمة لدينا.'
  },
  {
    icon: 'fa-globe',
    title: 'تغطية عالمية',
    desc: 'قنوات من أمريكا، بريطانيا، كندا، الوطن العربي، وأوروبا مدرجة بشكل افتراضي.'
  },
  {
    icon: 'fa-shield-halved',
    title: 'استقرار 99.9%',
    desc: 'بنية سيرفرات مخصصة تضمن بثاً مستقراً دون أي انقطاعات مزعجة.'
  },
  {
    icon: 'fa-mobile-screen',
    title: 'دعم الأجهزة المتعددة',
    desc: 'متوافق مع الشاشات الذكية، Firestick، أندرويد، iOS، ويندوز، وأجهزة Mag.'
  },
  {
    icon: 'fa-film',
    title: 'مكتبة أفلام ضخمة',
    desc: 'تحديثات أسبوعية لأحدث إصدارات نتفليكس، ديزني بلس، وأمازون برايم.'
  },
  {
    icon: 'fa-headset',
    title: 'دعم فني 24/7',
    desc: 'فريقنا التقني متواجد دائماً لمساعدتك في الإعداد وحل أي مشكلات.'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-zinc-950 text-right">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">لماذا تختار <span className="text-blue-500">فيجن فلو</span>؟</h2>
          <p className="text-gray-400">مزود الـ IPTV الأكثر موثوقية بجودة لا تضاهى.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURE_DATA.map((feature, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl hover:border-blue-500/30 transition-all group">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                <i className={`fas ${feature.icon} text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
