import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Calendar, Clock, MapPin, User, Wrench, ShieldCheck, MessageSquare } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultServiceOrProduct?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultServiceOrProduct = ''
}) => {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [serviceType, setServiceType] = useState(defaultServiceOrProduct || 'Sửa chữa máy lạnh');
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname || !phone) {
      alert('Vui lòng điền họ tên và số điện thoại liên hệ!');
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullname('');
    setPhone('');
    setAddress('');
    setNote('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden border border-sky-100 relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-700 to-blue-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Wrench className="text-sky-300" size={24} />
            <div>
              <h3 className="font-extrabold text-lg leading-tight">
                ĐẶT LỊCH THỢ ĐẾN TẬN NHÀ (24/7)
              </h3>
              <p className="text-xs text-sky-200">
                Phục vụ nhanh sau 15 - 30 phút • Kiểm tra báo giá miễn phí
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body or Success State */}
        {submitted ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={38} />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-slate-900">
                GỬI YÊU CẦU THÀNH CÔNG!
              </h4>
              <p className="text-slate-600 text-sm">
                Cảm ơn anh/chị <strong className="text-slate-900">{fullname}</strong>. Kỹ thuật viên Điện Lạnh Hữu Tín sẽ liên hệ qua SĐT <strong className="text-sky-700">{phone}</strong> trong vòng <span className="font-bold text-emerald-600">5 phút</span> để xác nhận lịch đặt.
              </p>
            </div>

            <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 text-xs text-slate-700 text-left space-y-1.5">
              <div><strong>Dịch vụ / Sản phẩm:</strong> {serviceType}</div>
              <div><strong>Địa chỉ:</strong> {address || 'Kỹ thuật sẽ gọi lấy thông tin chi tiết'}</div>
              <div><strong>Hotline hỗ trợ gấp:</strong> <a href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`} className="text-sky-700 font-bold">{STORE_INFO.hotline}</a></div>
            </div>

            <button
              onClick={handleReset}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-8 py-3 rounded-xl transition-all shadow"
            >
              Đóng & Hoàn Tất
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            
            {/* Service / Product Select */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Loại Dịch Vụ / Sản Phẩm Cần Hỗ Trợ *
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
              >
                <option value="Vệ Sinh Máy Lạnh">Vệ Sinh Máy Lạnh (150k)</option>
                <option value="Sửa Chữa Máy Lạnh Tận Nhà">Sửa Chữa Máy Lạnh Tận Nhà</option>
                <option value="Bơm Ga Máy Lạnh">Bơm Ga Máy Lạnh bổ sung</option>
                <option value="Sửa Chữa Tủ Lạnh">Sửa Chữa Tủ Lạnh / Tủ Đông</option>
                <option value="Sửa Chữa Máy Giặt">Sửa Chữa & Vệ Sinh Máy Giặt</option>
                <option value="Tháo Lắp & Di Dời Máy Lạnh">Tháo Lắp & Di Dời Máy Lạnh</option>
                <option value="Tư Vấn Đặt Mua Máy Lạnh Mới / Lướt">Tư Vấn Đặt Mua Máy Lạnh Mới / Lướt</option>
                <option value="Dịch Vụ Khác">Yêu Cầu Khác</option>
              </select>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Họ và Tên Khách Hàng *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    required
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Số Điện Thoại (Zalo) *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 xxx xxx"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Địa Chỉ Phục Vụ Tận Nhà
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, đường, Phường, Quận (TP.HCM)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
                />
              </div>
            </div>

            {/* Preferred Date / Note */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Ghi Chú Yêu Cầu Hoặc Thời Gian Mong Muốn
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: Cần thợ đến lúc 14h chiều nay, máy lạnh bị chảy nước dàn lạnh..."
                rows={2}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm resize-none"
              ></textarea>
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="text-emerald-600" size={16} />
                <span>Không mất phí nếu không làm!</span>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-extrabold text-sm px-7 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                Gửi Yêu Cầu Đặt Lịch
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
