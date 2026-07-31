import React, { useState } from 'react';
import { Phone, MapPin, Clock, Menu, X, Snowflake, Wrench, ShieldCheck, ChevronRight } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      {/* Top Notification / Contact Bar */}
      <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-blue-700 text-white text-xs py-2 px-4 border-b border-sky-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a 
              href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`} 
              className="flex items-center gap-1.5 font-bold hover:text-sky-200 transition-colors bg-sky-800/60 px-2.5 py-0.5 rounded-full"
            >
              <Phone size={13} className="animate-bounce text-yellow-300" />
              <span>Hotline 24/7: {STORE_INFO.hotline}</span>
            </a>
            <span className="hidden sm:inline text-sky-200">|</span>
            <div className="hidden md:flex items-center gap-1 text-sky-100">
              <MapPin size={13} className="text-sky-300" />
              <span className="truncate max-w-xs">{STORE_INFO.address}</span>
            </div>
            <span className="hidden lg:inline text-sky-200">|</span>
            <div className="hidden lg:flex items-center gap-1 text-sky-100">
              <Clock size={13} className="text-sky-300" />
              <span>{STORE_INFO.workingHours}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-500/90 text-white font-medium text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
              Phục vụ tận nhà sau 15 phút
            </span>
            <a
              href={`https://zalo.me/${STORE_INFO.zalo}`}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-500 hover:bg-blue-600 font-bold px-2.5 py-0.5 rounded text-[11px] transition-colors"
            >
              Zalo Chat
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand Name */}
          <div 
            onClick={() => scrollTo('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-sky-500/30 group-hover:scale-105 transition-transform">
              <Snowflake size={28} className="animate-spin-slow text-sky-100" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-700 via-blue-700 to-sky-900 bg-clip-text text-transparent">
                  ĐIỆN LẠNH HỮU TÍN
                </span>
                <ShieldCheck size={18} className="text-emerald-500 hidden sm:inline" />
              </div>
              <p className="text-[11px] font-semibold text-sky-600 tracking-wider uppercase">
                Uy Tín • Tận Tâm • Phục Vụ 24/7
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <button
              onClick={() => scrollTo('hero')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'hero' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Trang Chủ
            </button>
            <button
              onClick={() => scrollTo('services')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'services' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Dịch Vụ Nổi Bật
            </button>
            <button
              onClick={() => scrollTo('products')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'products' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Sản Phẩm & Thiết Bị
            </button>
            <button
              onClick={() => scrollTo('pricelist')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'pricelist' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Bảng Giá
            </button>
            <button
              onClick={() => scrollTo('reviews')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'reviews' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Đánh Giá
            </button>
            <button
              onClick={() => scrollTo('footer')}
              className={`hover:text-sky-600 transition-colors py-1 border-b-2 ${
                activeSection === 'footer' ? 'border-sky-600 text-sky-600 font-bold' : 'border-transparent'
              }`}
            >
              Liên Hệ & Địa Chỉ
            </button>
          </nav>

          {/* Call / Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenBooking()}
              className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 text-sm group"
            >
              <Wrench size={16} className="group-hover:rotate-45 transition-transform" />
              <span>Đặt Lịch Ngay</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-sky-50 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <button
            onClick={() => scrollTo('hero')}
            className="w-full text-left py-2 px-3 rounded-lg font-semibold text-slate-800 hover:bg-sky-50 flex justify-between items-center"
          >
            <span>Trang Chủ</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="w-full text-left py-2 px-3 rounded-lg font-semibold text-slate-800 hover:bg-sky-50 flex justify-between items-center"
          >
            <span>Dịch Vụ Điện Lạnh</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
          <button
            onClick={() => scrollTo('products')}
            className="w-full text-left py-2 px-3 rounded-lg font-semibold text-slate-800 hover:bg-sky-50 flex justify-between items-center"
          >
            <span>Danh Mục Sản Phẩm</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
          <button
            onClick={() => scrollTo('pricelist')}
            className="w-full text-left py-2 px-3 rounded-lg font-semibold text-slate-800 hover:bg-sky-50 flex justify-between items-center"
          >
            <span>Bảng Giá Tham Khảo</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
          <button
            onClick={() => scrollTo('footer')}
            className="w-full text-left py-2 px-3 rounded-lg font-semibold text-slate-800 hover:bg-sky-50 flex justify-between items-center"
          >
            <span>Địa Chỉ & Chi Nhánh</span>
            <ChevronRight size={16} className="text-slate-400" />
          </button>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-sky-600 text-white font-bold py-3 rounded-xl shadow flex items-center justify-center gap-2"
            >
              <Wrench size={18} />
              <span>Đặt Lịch Thợ Đến Ngay</span>
            </button>
            <a
              href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`}
              className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl shadow flex items-center justify-center gap-2 text-center"
            >
              <Phone size={18} />
              <span>Gọi Hotline: {STORE_INFO.hotline}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
