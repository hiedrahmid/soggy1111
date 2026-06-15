import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureDishes from './components/SignatureDishes';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import LocationContact from './components/LocationContact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import OrderModal from './components/OrderModal';
import { Dish } from './types';

export default function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // When a guest clicks "order" on a specific card
  const handleOpenOrderModal = (dish: Dish) => {
    setSelectedDish(dish);
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
  };

  return (
    <div id="app-root" className="min-h-screen bg-white text-gray-800 antialiased font-sans selection:bg-gold-500 selection:text-[#3B2417]">
      {/* 1. Header Navigation */}
      <Navbar />

      <main>
        {/* 2. Spectacular Hero Segment */}
        <Hero />

        {/* 3. Storytelling About Module */}
        <About />

        {/* 4. Filterable Dishes Grid */}
        <SignatureDishes onOrderClick={handleOpenOrderModal} />

        {/* 5. Pillars of Excellence Features */}
        <WhyChooseUs />

        {/* 6. Satisfied Customer Testimonial Panel */}
        <Testimonials />

        {/* 7. Fine Dining Visual Gallery */}
        <Gallery />

        {/* 8. Detailed Google Maps directions & info grid */}
        <LocationContact />

        {/* 9. Compelling Instant Calls Conversion block */}
        <FinalCTA />
      </main>

      {/* 10. Foot branding block */}
      <Footer />

      {/* 11. Custom Floating CTA Shortcut */}
      <FloatingWhatsApp />

      {/* 12. Interactive Order Popup */}
      <OrderModal
        dish={selectedDish}
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrderModal}
      />
    </div>
  );
}
