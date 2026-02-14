import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm font-sans">
      {/* Top Row: Logo & Phone */}
      <div className="bg-white py-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Globe Reliance Logo" className="h-14 md:h-16 w-auto" />
            <span className="text-lg md:text-2xl font-bold text-brand-blue font-montserrat tracking-tight uppercase">
              Globe Reliance Passengers Transport
            </span>
          </div>
          <div className="hidden md:flex items-center">
            <span className="text-brand-blue font-bold text-base mr-3 font-montserrat uppercase tracking-wider">CALL US:</span>
            <a 
              href="tel:+971566802426" 
              className="text-brand-blue font-black text-2xl font-montserrat tracking-tight hover:text-brand-orange transition-colors"
              title="Call us now"
            >
              +971 56 680 2426
            </a>
          </div>
           {/* Mobile menu button */}
           <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-blue hover:text-brand-orange focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Navigation & CTA */}
      <div className="bg-brand-blue text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex justify-between items-center">
          <div className="text-xs font-bold tracking-[0.2em] text-white uppercase font-montserrat">
            PROVIDE YOU WITH BEST PRICES ON THE RENTALS
          </div>
          
          <div className="flex items-center">
            <div className="flex items-center space-x-10 mr-12 text-blue-50/90">
              <a href="#home" className="hover:text-brand-orange font-bold transition-colors text-xs uppercase tracking-widest font-montserrat">Home</a>
              <a href="#services" className="hover:text-brand-orange font-bold transition-colors text-xs uppercase tracking-widest font-montserrat">Services</a>
              <a href="#fleet" className="hover:text-brand-orange font-bold transition-colors text-xs uppercase tracking-widest font-montserrat">Fleet</a>
              <a href="#about" className="hover:text-brand-orange font-bold transition-colors text-xs uppercase tracking-widest font-montserrat">About</a>
              <a href="#contact" className="hover:text-brand-orange font-bold transition-colors text-xs uppercase tracking-widest font-montserrat">Contact</a>
            </div>

            <button className="bg-brand-orange text-white px-8 py-4 font-black uppercase text-sm hover:bg-white hover:text-brand-orange transition-all tracking-wider shadow-lg">
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-blue text-white">
          <div className="px-4 py-4 space-y-2">
            <a href="#home" className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#services" className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#fleet" className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md" onClick={() => setIsOpen(false)}>Fleet</a>
            <a href="#about" className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md" onClick={() => setIsOpen(false)}>About</a>
            <a href="#contact" className="block px-3 py-2 text-base font-medium hover:bg-white/10 rounded-md" onClick={() => setIsOpen(false)}>Contact</a>
            <div className="pt-4 border-t border-white/20">
               <button className="w-full bg-brand-orange text-white px-6 py-3 rounded-md font-bold hover:bg-opacity-90 transition-all">
                Book Now
              </button>
            </div>
             <div className="pt-4 text-center font-bold">
              CALL US: +971 56 680 2426
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
