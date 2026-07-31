import React from 'react';
import { Star, ShieldCheck, Clock, Award, ThumbsUp, UserCheck, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

export const CustomerReviews: React.FC = () => {
  const reviews = [
    {
      id: 1,
      name: 'Anh Trần Quốc Bảo',
      address: 'Chung cư Sunrise City, Quận 7',
      comment: 'Thợ bên Điện Lạnh Hữu Tín qua rất nhanh, tầm 20 phút là tới. Vệ sinh 3 máy lạnh nhà mình cực kỳ sạch sẽ, che chắn cẩn thận không chảy nước bẩn ra sàn. Giá lại rất dễ chịu.',
      rating: 5,
      service: 'Vệ sinh 3 máy lạnh treo tường'
    },
    {
      id: 2,
      name: 'Chị Nguyễn Mai Phương',
      address: 'Đường Phan Xích Long, Phú Nhuận',
      comment: 'Tủ lạnh Side by Side nhà mình bị ngưng lạnh ngắt giữa đêm. Gọi hotline Hữu Tín thợ tư vấn nhiệt tình, sáng sớm qua kiểm tra hư bo mạch báo giá rõ ràng rồi mới sửa. Máy chạy ngon lành lại rồi.',
      rating: 5,
      service: 'Sửa tủ lạnh Samsung Inverter'
    },
    {
      id: 3,
      name: 'Chú Lê Văn Hùng',
      address: 'Đường Cộng Hòa, Tân Bình',
      comment: 'Mình vừa mua con máy lạnh lướt Daikin 1.5 HP ở Hữu Tín dùng được 6 tháng rồi, chạy siêu êm mát lạnh sâu như máy mới mà tiết kiệm được gần một nửa tiền. Rất hài lòng với dịch vụ bảo hành.',
      rating: 5,
      service: 'Mua máy lạnh lướt Daikin'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Tiếp Nhận Thông Tin',
      desc: 'Khách hàng gọi hotline hoặc đăng ký online, tổng đài viên tư vấn và xếp lịch hẹn thợ tức thì.'
    },
    {
      num: '02',
      title: 'Kiểm Tra & Báo Giá',
      desc: 'Kỹ thuật viên đến tận nơi kiểm tra thiết bị, bắt đúng bệnh và báo giá niêm yết trước khi làm.'
    },
    {
      num: '03',
      title: 'Thi Công Sửa Chữa',
      desc: 'Sau khi khách hàng đồng ý, tiến hành sửa chữa, thay thế linh kiện chính hãng chuẩn kỹ thuật.'
    },
    {
      num: '04',
      title: 'Bàn Giao & Bảo Hành',
      desc: 'Cho máy chạy thử nghiệm thu, dán tem bảo hành, viết phiếu thu và hướng dẫn sử dụng bền lâu.'
    }
  ];

  return (
    <section id="reviews" className="py-16 lg:py-24 bg-gradient-to-b from-white via-sky-50/40 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Working Process Section */}
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Clock size={14} className="text-sky-600" />
              <span>Quy Trình Chuyên Nghiệp</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              4 BƯỚC PHỤC VỤ CHUẨN ĐIỆN LẠNH HỮU TÍN
            </h2>
            <p className="text-slate-600 text-base">
              Nhanh chóng - Minh bạch - Đáng tin cậy. Bảo vệ tối đa quyền lợi khách hàng.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-6 shadow-md border border-sky-100 relative group hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl font-black text-sky-200 group-hover:text-sky-600 transition-colors mb-3">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Hữu Tín Grid */}
        <div className="bg-gradient-to-br from-sky-900 via-blue-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="bg-sky-500/30 text-sky-300 border border-sky-400/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Tại sao chọn chúng tôi?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                LÝ DO HƠN 5.000+ GIA ĐÌNH TIN DÙNG ĐIỆN LẠNH HỮU TÍN
              </h2>
              <p className="text-sky-100 text-sm leading-relaxed">
                Chúng tôi hiểu rằng thiết bị điện lạnh bị hỏng hóc gây ảnh hưởng lớn đến sinh hoạt gia đình. Điện Lạnh Hữu Tín luôn nỗ lực mang tới trải nghiệm phục vụ nhanh chóng và an tâm nhất.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STORE_INFO.commitments.map((c, i) => (
                <div key={i} className="bg-white/10 backdrop-blur p-5 rounded-2xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-sky-300 font-bold text-base">
                    <CheckCircle2 className="text-emerald-400 shrink-0" size={20} />
                    <span>{c.title}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Reviews Slider / Cards */}
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-sky-100 text-sky-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <ThumbsUp size={14} className="text-sky-600" />
              <span>Phản Hồi Từ Khách Hàng</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              KHÁCH HÀNG NÓI GÌ VỀ ĐIỆN LẠNH HỮU TÍN
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200/80 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all"
              >
                <div className="space-y-3">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                    <span className="text-[11px] text-slate-500 block">{rev.address}</span>
                  </div>
                  <span className="bg-sky-50 text-sky-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-sky-100">
                    {rev.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
