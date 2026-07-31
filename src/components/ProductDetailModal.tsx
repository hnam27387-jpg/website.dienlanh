import React from 'react';
import { X, Check, ShieldCheck, Tag, Phone, MessageSquare, Wrench, Gift, Info, Snowflake, Zap } from 'lucide-react';
import { Product } from '../data/productsData';
import { STORE_INFO } from '../data/servicesData';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOrderProduct: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOrderProduct
}) => {
  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const discountAmount = product.originalPrice - product.price;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-sky-100 my-8 relative flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header */}
        <div className="bg-gradient-to-r from-sky-700 to-blue-800 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Snowflake className="text-sky-300 animate-spin-slow" size={22} />
            <div>
              <h3 className="font-extrabold text-base sm:text-lg leading-tight">
                CHI TIẾT SẢN PHẨM & THÔNG SỐ KỸ THUẬT
              </h3>
              <p className="text-xs text-sky-200">
                Cam kết máy chính hãng 100% - Bảo hành tận nhà bởi Điện Lạnh Hữu Tín
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Đóng modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Main Product Info & Images */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Product Image Box */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="bg-sky-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                    {product.brand}
                  </span>
                  <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                    {product.condition}
                  </span>
                </div>

                {product.inverter && (
                  <div className="absolute bottom-3 right-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Zap size={14} fill="currentColor" />
                    <span>Inverter Tiết Kiệm Điện</span>
                  </div>
                )}
              </div>

              {/* Warranty & Guarantee Card */}
              <div className="bg-sky-50/80 p-4 rounded-2xl border border-sky-100 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-sky-900">
                  <ShieldCheck className="text-emerald-600 shrink-0" size={18} />
                  <span>Chế độ bảo hành: {product.warranty}</span>
                </div>
                <p className="text-slate-600 pl-6">
                  Đổi mới trong 30 ngày nếu phát sinh lỗi kỹ thuật từ nhà sản xuất. Hỗ trợ bảo trì trọn đời máy.
                </p>
              </div>
            </div>

            {/* Product Title, Price & Highlights */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase text-sky-600 tracking-wider">
                  Mã SP: {product.id.toUpperCase()}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 leading-snug mt-1">
                  {product.name}
                </h2>
              </div>

              {/* Price Box */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1">
                <div className="text-xs text-slate-500 font-medium">Giá Ưu Đãi Tại Điện Lạnh Hữu Tín:</div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-black text-sky-700">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-base text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    Tiết kiệm {formatPrice(discountAmount)}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-700 font-semibold pt-1">
                  ✓ Đã bao gồm thuế & kiểm định chất lượng nghiêm ngặt
                </p>
              </div>

              {/* Short Description */}
              <p className="text-slate-700 text-sm leading-relaxed">
                {product.shortDesc}
              </p>

              {/* Key Highlights Bullets */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-slate-900 tracking-wider">
                  Đặc điểm nổi bật:
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {product.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-800">
                      <Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gift Promo Info */}
              {product.giftInfo && (
                <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl flex items-start gap-3">
                  <Gift className="text-amber-600 shrink-0 mt-0.5" size={20} />
                  <div>
                    <div className="text-xs font-bold text-amber-900">Quà Tặng Khuyến Mãi Đăng Ký Ngay:</div>
                    <div className="text-xs text-amber-800 font-semibold">{product.giftInfo}</div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Technical Specifications Table Section */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <Info className="text-sky-600" size={22} />
              <h3 className="text-lg font-extrabold text-slate-900">
                THÔNG SỐ KỸ THUẬT CHI TIẾT
              </h3>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-slate-200">
                  {product.specs.map((spec, index) => (
                    <tr 
                      key={index}
                      className={index % 2 === 0 ? 'bg-slate-50/80' : 'bg-white'}
                    >
                      <td className="py-3 px-4 font-bold text-slate-700 w-1/3 sm:w-2/5 border-r border-slate-200">
                        {spec.label}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Modal Footer CTA Buttons */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600">
            <span>Cần tư vấn chọn máy phù hợp? </span>
            <a href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`} className="font-bold text-sky-700 hover:underline">
              Gọi {STORE_INFO.hotline}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://zalo.me/${STORE_INFO.zalo}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow text-center flex items-center justify-center gap-2"
            >
              <MessageSquare size={16} />
              <span>Tư Vấn Zalo</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOrderProduct(product.name);
              }}
              className="flex-1 sm:flex-initial bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg text-center flex items-center justify-center gap-2"
            >
              <Wrench size={16} />
              <span>Đặt Mua / Lắp Tận Nhà</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
