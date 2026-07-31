import React, { useState } from 'react';
import { Search, Filter, Eye, Zap, ShieldCheck, Tag, Check, ArrowRight, Snowflake, ShoppingCart } from 'lucide-react';
import { PRODUCTS, Product } from '../data/productsData';

interface ProductsSectionProps {
  onViewProductDetail: (product: Product) => void;
  onOrderProduct: (productName: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onViewProductDetail,
  onOrderProduct
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [conditionFilter, setConditionFilter] = useState<string>('all');

  // Filter products
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCondition = conditionFilter === 'all' || 
                             (conditionFilter === 'moi' && p.condition.includes('Mới')) ||
                             (conditionFilter === 'luot' && p.condition.includes('Lướt'));

    return matchesCategory && matchesSearch && matchesCondition;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <section id="products" className="py-16 lg:py-24 bg-white relative border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Snowflake size={14} className="text-sky-600" />
            <span>Sản Phẩm & Thiết Bị Điện Lạnh Giá Tốt</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            DANH MỤC SẢN PHẨM MỚI & LƯỚT CHÍNH HÃNG
          </h2>
          <p className="text-slate-600 text-base">
            Chuyên mua bán máy lạnh, tủ lạnh, máy giặt, tủ đông chính hãng Daikin, Panasonic, LG, Toshiba... Bao công lắp đặt & bảo hành tại nhà.
          </p>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-sky-50/70 p-4 sm:p-6 rounded-3xl border border-sky-100 shadow-sm space-y-4 mb-10">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {[
                { id: 'all', label: 'Tất Cả Sản Phẩm' },
                { id: 'may-lanh', label: 'Máy Lạnh / Máy Điều Hòa' },
                { id: 'tu-lanh', label: 'Tủ Lạnh' },
                { id: 'may-giat', label: 'Máy Giặt' },
                { id: 'tu-dong', label: 'Tủ Đông & Tủ Mát' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-sky-600 text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-sky-100 border border-slate-200/80'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Condition Toggle & Search */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo tên, hãng Daikin, LG..."
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
                />
              </div>

              <select
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
              >
                <option value="all">Tất cả tình trạng</option>
                <option value="moi">Hàng Mới 100%</option>
                <option value="luot">Hàng Lướt 99% Giá Rẻ</option>
              </select>
            </div>

          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200 p-8">
            <Snowflake className="mx-auto text-slate-300 mb-3" size={48} />
            <h3 className="text-lg font-bold text-slate-700">Không tìm thấy sản phẩm phù hợp</h3>
            <p className="text-xs text-slate-500 mt-1">
              Thử tìm kiếm với từ khóa khác hoặc liên hệ hotline <strong className="text-sky-700">0987.654.321</strong> để tư vấn mẫu chưa niêm yết.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Product Image & Badges */}
                <div className="relative overflow-hidden bg-slate-100 aspect-video sm:aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-sky-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {product.brand}
                    </span>
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {product.condition}
                    </span>
                  </div>

                  {product.inverter && (
                    <div className="absolute bottom-3 right-3 bg-amber-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                      <Zap size={12} fill="currentColor" />
                      <span>Inverter</span>
                    </div>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-sky-700 uppercase tracking-wider">
                      {product.categoryLabel} {product.capacity ? `• ${product.capacity}` : ''}
                    </div>

                    <h3 
                      onClick={() => onViewProductDetail(product)}
                      className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-2 cursor-pointer leading-snug"
                    >
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {product.shortDesc}
                    </p>
                  </div>

                  {/* Highlights Bullets Preview */}
                  <div className="space-y-1.5 pt-1">
                    {product.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium truncate">
                        <Check size={14} className="text-emerald-500 shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price Box */}
                  <div className="pt-3 border-t border-slate-100 space-y-1">
                    <div className="text-[11px] text-slate-400 font-medium">Giá khuyến mãi:</div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xl sm:text-2xl font-black text-sky-700">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons: VIEW SPECS & DETAILS (Required) + ORDER */}
                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onViewProductDetail(product)}
                      className="w-full bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors border border-sky-200 flex items-center justify-center gap-1.5"
                    >
                      <Eye size={15} />
                      <span>Xem Thông Số</span>
                    </button>

                    <button
                      onClick={() => onOrderProduct(product.name)}
                      className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart size={15} />
                      <span>Đặt Mua</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
