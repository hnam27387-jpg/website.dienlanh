import React, { useState } from 'react';
import { Sparkles, Wrench, ArrowLeftRight, CheckCircle2, ShieldCheck, ChevronDown, ChevronUp, Clock, DollarSign, Waves } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/servicesData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);

  const activeService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Wrench size={14} className="text-sky-600" />
            <span>Dịch Vụ Trọn Gói Tận Nhà</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            CÁC DỊCH VỤ ĐIỆN LẠNH HỮU TÍN PHỤC VỤ
          </h2>
          <p className="text-slate-600 text-base">
            Kiểm tra miễn phí tận nhà, chẩn đoán chính xác nguyên nhân, báo giá niêm yết công khai trước khi sửa chữa.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => {
            const isSelected = srv.id === selectedServiceId;
            return (
              <div
                key={srv.id}
                onClick={() => setSelectedServiceId(srv.id)}
                className={`bg-white rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 border cursor-pointer relative flex flex-col justify-between group ${
                  isSelected ? 'border-sky-500 ring-2 ring-sky-500/20 shadow-sky-100' : 'border-slate-200/80 hover:border-sky-300'
                }`}
              >
                {/* Top Badge Price */}
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className={`p-3.5 rounded-2xl transition-colors ${
                    isSelected ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white'
                  }`}>
                    <Wrench size={26} />
                  </div>
                  <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full">
                    Chỉ từ {srv.priceFrom}
                  </span>
                </div>

                <div className="space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {srv.desc}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {srv.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                        <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-xs text-slate-500">
                    <span className="block font-semibold text-slate-700">{srv.popularTime}</span>
                    <span className="text-sky-700 font-bold">{srv.warrantyPeriod}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(srv.title);
                    }}
                    className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
                  >
                    Đặt Dịch Vụ
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Price Table Section */}
        <div id="pricelist" className="mt-16 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-sky-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-sky-700 text-xs font-bold uppercase tracking-wider">
                <DollarSign size={16} />
                <span>Minh Bạch Giá Cả</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                BẢNG GIÁ DỊCH VỤ THAM KHẢO ({activeService.title.toUpperCase()})
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Lưu ý: Giá thực tế có thể thay đổi tùy thuộc vào công suất máy, vị trí lắp đặt và tình trạng thiết bị. Thợ sẽ báo giá chi tiết trước khi làm.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERVICES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedServiceId(s.id)}
                  className={`text-xs font-bold px-3 py-2 rounded-xl transition-all ${
                    s.id === selectedServiceId
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50'
                  }`}
                >
                  {s.title.split(' ')[0]} {s.title.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Price Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-sky-50/80 text-sky-900 border-b border-sky-100">
                  <th className="py-3.5 px-4 font-bold rounded-l-xl">Hạng Mục Công Việc</th>
                  <th className="py-3.5 px-4 font-bold">Đơn Vị</th>
                  <th className="py-3.5 px-4 font-bold rounded-r-xl">Đơn Giá Niêm Yết (VND)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeService.priceList.map((item, index) => (
                  <tr key={index} className="hover:bg-sky-50/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {item.name}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-600">
                      {item.unit}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-sky-700">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-sky-50/50 p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <ShieldCheck size={18} className="text-emerald-600" />
              <span>Cam kết không phát sinh chi phí ngoài báo giá ban đầu. Bảo hành dài hạn!</span>
            </div>
            <button
              onClick={() => onSelectService(activeService.title)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all"
            >
              Đặt Thợ Kiểm Tra Tận Nhà
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
