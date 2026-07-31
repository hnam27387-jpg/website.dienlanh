import React from 'react';
import { Phone, MapPin, Mail, Clock, Snowflake, ShieldCheck, ChevronRight, MessageSquare, ExternalLink, Wrench } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

interface FooterProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand & Contact Info (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-blue-500 flex items-center justify-center text-white shadow-lg">
                <Snowflake size={28} className="animate-spin-slow" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  ĐIỆN LẠNH HỮU TÍN
                </h3>
                <p className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  Chuyên Điện Lạnh Dân Dụng & Công Nghiệp
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Dịch vụ sửa chữa, vệ sinh, bảo trì, tháo lắp máy lạnh, tủ lạnh, máy giặt tận nhà chuyên nghiệp hàng đầu tại TPHCM. Báo giá công khai, linh kiện chính hãng 100%.
            </p>

            {/* Direct Contact List */}
            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-start gap-3 text-slate-200">
                <MapPin size={18} className="text-sky-400 shrink-0 mt-0.5" />
                <span><strong>Địa chỉ chính:</strong> {STORE_INFO.address}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-200">
                <Phone size={18} className="text-emerald-400 shrink-0" />
                <div>
                  <strong className="block text-white text-sm">
                    Hotline: <a href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`} className="text-emerald-400 hover:underline">{STORE_INFO.hotline}</a> - <a href={`tel:${STORE_INFO.hotline2.replace(/\./g, '')}`} className="text-emerald-400 hover:underline">{STORE_INFO.hotline2}</a>
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-200">
                <Mail size={18} className="text-sky-400 shrink-0" />
                <span>Email: <a href={`mailto:${STORE_INFO.email}`} className="text-sky-300 hover:underline">{STORE_INFO.email}</a></span>
              </div>

              <div className="flex items-center gap-3 text-slate-200">
                <Clock size={18} className="text-amber-400 shrink-0" />
                <span>Giờ làm việc: {STORE_INFO.workingHours}</span>
              </div>
            </div>
          </div>

          {/* Col 2: System Branches (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              HỆ THỐNG CHI NHÁNH TPHCM
            </h4>

            <div className="space-y-3 text-xs text-slate-300">
              {STORE_INFO.branches.map((b, i) => (
                <div key={i} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800/80 space-y-1">
                  <span className="font-bold text-sky-400 block">{b.name}</span>
                  <p className="text-slate-400 text-[11px]">{b.address}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Quick Services Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              DỊCH VỤ CHÍNH
            </h4>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={() => onOpenBooking('Vệ sinh máy lạnh')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight size={14} className="text-sky-500" />
                  <span>Vệ sinh máy lạnh 150k</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenBooking('Sửa máy lạnh tận nhà')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight size={14} className="text-sky-500" />
                  <span>Sửa chữa máy lạnh 24/7</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenBooking('Sửa tủ lạnh')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight size={14} className="text-sky-500" />
                  <span>Sửa & nạp ga tủ lạnh</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenBooking('Sửa máy giặt')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight size={14} className="text-sky-500" />
                  <span>Sửa & vệ sinh máy giặt</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenBooking('Tháo lắp di dời máy lạnh')} className="hover:text-sky-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight size={14} className="text-sky-500" />
                  <span>Tháo lắp di dời máy lạnh</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Commitments & Action (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              CAM KẾT CHẤT LƯỢNG
            </h4>

            <div className="bg-gradient-to-br from-sky-950 to-slate-900 p-4 rounded-2xl border border-sky-800/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                <ShieldCheck size={18} className="text-emerald-400" />
                <span>Bảo Hành Chu Đáo 6 - 24 Tháng</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Mọi công việc sửa chữa và linh kiện thay thế đều có tem dán bảo hành kèm phiếu thu rõ ràng. Hỗ trợ sự cố trong ngày hoàn toàn miễn phí.
              </p>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow flex items-center justify-center gap-2"
                >
                  <Wrench size={14} />
                  <span>Đặt Lịch Thợ Tận Nhà</span>
                </button>

                <a
                  href={`https://zalo.me/${STORE_INFO.zalo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare size={14} />
                  <span>Nhắn Tin Zalo Tư Vấn</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong>ĐIỆN LẠNH HỮU TÍN</strong>. Tất cả quyền được bảo lưu.
          </div>
          <div className="flex items-center gap-4">
            <span>Chính sách bảo hành</span>
            <span>•</span>
            <span>Quy định phục vụ</span>
            <span>•</span>
            <span>Báo giá minh bạch</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
