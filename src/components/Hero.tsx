import React from 'react';
import { Phone, Clock, ShieldCheck, Wrench, Sparkles, CheckCircle2, ChevronRight, Star, Award, Zap } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

interface HeroProps {
  onOpenBooking: (serviceName?: string) => void;
  onExploreProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreProducts }) => {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-blue-50/40 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-sky-100">
      {/* Decorative Ice/Cooling circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-blue-200/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-sky-100/90 text-sky-800 border border-sky-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm">
              <Sparkles size={14} className="text-sky-600 animate-spin-slow" />
              <span>DỊCH VỤ ĐIỆN LẠNH UY TÍN TẠI TPHCM & CÁC TỈNH LÂN CẬN</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              ĐIỆN LẠNH HỮU TÍN <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                SỬA CHỮA & BẢO TRÌ TẬN NHÀ
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Chuyên vệ sinh, sửa chữa, bơm ga, lắp đặt <strong className="text-slate-800">Máy Lạnh - Tủ Lạnh - Máy Giặt - Tủ Đông</strong>. Cam kết thợ giỏi đến tận nhà sau <span className="text-sky-700 font-bold underline decoration-sky-400">15 - 30 phút</span>, bắt đúng bệnh, báo giá công khai, linh kiện chính hãng bảo hành tới 24 tháng.
            </p>

            {/* Feature Bullets Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                <span>Có mặt nhanh 15 - 30 phút</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                <span>Báo giá minh bạch trước khi làm</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                <span>Linh kiện thay thế chính hãng</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl shadow-sm border border-slate-100">
                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                <span>Bảo hành tận tâm 6 - 24 tháng</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-base px-7 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/40 transition-all flex items-center gap-3 transform hover:-translate-y-0.5"
              >
                <Phone size={22} className="animate-bounce" />
                <div className="text-left leading-none">
                  <span className="text-[10px] opacity-80 uppercase block tracking-wider font-semibold">GỌI KHẨN CẤP</span>
                  <span>{STORE_INFO.hotline}</span>
                </div>
              </a>

              <button
                onClick={() => onOpenBooking()}
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-base px-6 py-3.5 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Wrench size={18} />
                <span>Đặt Lịch Thợ Tới Ngay</span>
              </button>

              <button
                onClick={onExploreProducts}
                className="bg-white hover:bg-sky-50 text-slate-800 font-bold text-base px-5 py-3.5 rounded-2xl border border-slate-200 shadow-sm transition-all flex items-center gap-1.5"
              >
                <span>Xem Sản Phẩm Giá Tốt</span>
                <ChevronRight size={18} className="text-sky-600" />
              </button>
            </div>

            {/* Store Rating & Trust */}
            <div className="pt-2 flex items-center gap-4 text-xs font-medium text-slate-600">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span>
                <strong className="text-slate-900 font-bold">4.9/5</strong> từ hơn <strong className="text-slate-900 font-bold">5.800+</strong> khách hàng hài lòng tại TPHCM
              </span>
            </div>
          </div>

          {/* Right Column Visual Card / Banner Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Banner Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                <img
                  src="https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=1000&q=80"
                  alt="Dịch vụ điện lạnh Hữu Tín"
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent"></div>

                {/* Floating Overlay Badge Top */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3.5 py-2 rounded-2xl shadow-lg border border-white/50 flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
                    <Award size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Thợ Giỏi Kinh Nghiệm</div>
                    <div className="text-[10px] text-slate-500">Kỹ thuật viên chứng chỉ nghề</div>
                  </div>
                </div>

                {/* Bottom Overlay Text */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <span className="bg-sky-500 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Bảo hành dài hạn
                  </span>
                  <h3 className="text-xl font-extrabold text-white leading-snug">
                    Vệ Sinh & Bơm Ga Máy Lạnh Trọn Gói Chỉ Từ 150K
                  </h3>
                  <p className="text-xs text-sky-100 line-clamp-2">
                    Làm sạch triệt để nấm mốc, bụi bẩn lâu ngày, giúp máy lạnh mát sâu, chạy êm và siêu tiết kiệm điện.
                  </p>
                </div>
              </div>

              {/* Floating Quick Stats Card Bottom Right */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-sky-100 max-w-xs space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-sky-100 text-sky-700 rounded-xl font-bold">
                    <Zap size={22} />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">Phục Vụ Siêu Tốc</div>
                    <div className="text-xs text-slate-500">24/7 Cả Thứ 7, CN & Ngày Lễ</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Numbers Bar */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-sky-100/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-black text-sky-600">10+ Năm</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-600">Kinh nghiệm nghề điện lạnh</div>
          </div>
          <div className="space-y-1 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-black text-sky-600">15 - 30 Phút</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-600">Thời gian thợ đến tận nơi</div>
          </div>
          <div className="space-y-1 border-r border-slate-100 last:border-0">
            <div className="text-2xl sm:text-3xl font-black text-sky-600">8.500+</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-600">Lượt phục vụ mỗi năm</div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-emerald-600">100%</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-600">Bảo hành linh kiện uy tín</div>
          </div>
        </div>

      </div>
    </section>
  );
};
