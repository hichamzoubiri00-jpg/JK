
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-white/10 text-right">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <i className="fas fa-play text-white text-sm"></i>
              </div>
              <span className="text-xl font-black tracking-tight">فيجن<span className="text-blue-500">فلو</span></span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              نحن نقدم أكثر سيرفرات الـ IPTV استقراراً في جميع أنحاء العالم. بث عالي الجودة بدقة 4K لجميع قنواتك المباشرة المفضلة وأحدث الأفلام.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">أدلة الإعداد</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">قائمة القنوات</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">شروط الخدمة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">تواصل معنا</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-telegram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© 2025 فيجن فلو IPTV المميز. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
             <div className="flex items-center gap-1">
               <i className="fas fa-lock text-green-500"></i> حماية SSL
             </div>
             <div className="flex items-center gap-1">
               <i className="fas fa-credit-card"></i> دفع آمن وموثوق
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
