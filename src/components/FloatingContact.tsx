import React from 'react';
import { Phone, MessageSquare, Wrench } from 'lucide-react';
import { STORE_INFO } from '../data/servicesData';

interface FloatingContactProps {
  onOpenBooking: () => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Quick Booking Button */}
      <button
        onClick={onOpenBooking}
        className="bg-sky-600 hover:bg-sky-700 text-white p-3.5 sm:px-4 sm:py-3 rounded-full sm:rounded-2xl shadow-xl border-2 border-white flex items-center gap-2 group transition-all transform hover:scale-105"
        title="Đặt lịch thợ"
      >
        <Wrench size={20} className="animate-bounce" />
        <span className="hidden sm:inline font-extrabold text-xs">Đặt Lịch Thợ</span>
      </button>

      {/* Zalo Chat Button */}
      <a
        href={`https://zalo.me/${STORE_INFO.zalo}`}
        target="_blank"
        rel="noreferrer"
        className="bg-blue-600 hover:bg-blue-700 text-white p-3.5 sm:px-4 sm:py-3 rounded-full sm:rounded-2xl shadow-xl border-2 border-white flex items-center gap-2 transition-all transform hover:scale-105"
        title="Chat Zalo ngay"
      >
        <MessageSquare size={20} />
        <span className="hidden sm:inline font-extrabold text-xs">Chat Zalo</span>
      </a>

      {/* Call Hotline Button */}
      <a
        href={`tel:${STORE_INFO.hotline.replace(/\./g, '')}`}
        className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:px-4 sm:py-3 rounded-full sm:rounded-2xl shadow-xl border-2 border-white flex items-center gap-2 transition-all transform hover:scale-105 animate-pulse"
        title="Gọi điện ngay"
      >
        <Phone size={20} />
        <span className="hidden sm:inline font-extrabold text-xs">
          Gọi: {STORE_INFO.hotline}
        </span>
      </a>
    </div>
  );
};
