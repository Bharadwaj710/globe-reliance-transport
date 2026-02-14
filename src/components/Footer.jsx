import React from 'react';
import { Facebook, Twitter, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white pt-12 md:pt-16 pb-8 border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-10 space-y-6 lg:space-y-0 text-center lg:text-left">
           
           <div className="flex items-center space-x-2">
             <MapPin className="w-5 h-5 md:w-6 md:h-6 text-brand-orange" />
             <span className="font-bold text-base md:text-lg uppercase tracking-tight">Dubai, UAE</span>
           </div>

           <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                 <Globe className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                 <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                 <Twitter className="w-5 h-5 text-white" />
              </a>
           </div>

           <a href="#" className="font-bold text-base md:text-lg hover:text-brand-orange transition-colors uppercase tracking-tight">
             www.websitehere.com
           </a>
        </div>

        {/* Logos Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-blue-400/30 pt-8 mb-8">
           <div className="flex items-center justify-center md:justify-start space-x-4">
              <div className="bg-white p-2 rounded min-w-[40px] h-[40px] md:min-w-[50px] md:h-[50px] flex items-center justify-center">
                 <span className="text-brand-blue font-bold text-xl md:text-2xl">G</span>
              </div>
              <div className="text-left">
                 <h4 className="font-bold text-base md:text-lg leading-tight uppercase">The Global Talent Resource</h4>
                 <p className="text-blue-200 text-xs md:text-sm">theglobaltalentresource.com</p>
              </div>
           </div>

           <div className="flex items-center justify-center md:justify-start space-x-4">
              <div className="bg-white p-2 rounded min-w-[40px] h-[40px] md:min-w-[50px] md:h-[50px] flex items-center justify-center">
                 <span className="text-brand-blue font-bold text-xl md:text-2xl">G</span>
              </div>
              <div className="text-left">
                 <h4 className="font-bold text-base md:text-lg leading-tight uppercase">Global Tech Reach</h4>
                 <p className="text-blue-200 text-xs md:text-sm">globaltechreach.com</p>
              </div>
           </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-400/30 pt-8 text-center text-blue-200 text-[10px] md:text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Globe Reliance. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
