import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { BookingModal } from './components/BookingModal';
import { CustomerReviews } from './components/CustomerReviews';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { Product } from './data/productsData';

export default function App() {
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [defaultServiceOrProduct, setDefaultServiceOrProduct] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  // Handle opening booking with specific service or product pre-filled
  const handleOpenBooking = (serviceName?: string) => {
    setDefaultServiceOrProduct(serviceName || '');
    setBookingModalOpen(true);
  };

  const handleExploreProducts = () => {
    const productsEl = document.getElementById('products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll listener for active section highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'products', 'pricelist', 'reviews', 'footer'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* Sticky Header / Navbar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        activeSection={activeSection}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onExploreProducts={handleExploreProducts}
        />

        {/* Services Showcase & Price Table */}
        <ServicesSection
          onSelectService={handleOpenBooking}
        />

        {/* Products Showcase with "Xem Chi Tiết & Thông Số Kỹ Thuật" */}
        <ProductsSection
          onViewProductDetail={(product) => setSelectedProductForModal(product)}
          onOrderProduct={(productName) => handleOpenBooking(`Đơn hàng: ${productName}`)}
        />

        {/* Process, Trust Commitments & Customer Feedback */}
        <CustomerReviews />
      </main>

      {/* Footer with Store Information & Address */}
      <Footer
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Call & Zalo Quick Contact Buttons */}
      <FloatingContact
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Product Specification & Details Modal */}
      <ProductDetailModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
        onOrderProduct={(productName) => handleOpenBooking(`Đặt mua: ${productName}`)}
      />

      {/* Technician / Service Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        defaultServiceOrProduct={defaultServiceOrProduct}
      />
    </div>
  );
}
