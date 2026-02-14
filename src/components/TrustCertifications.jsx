import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import rtaLogo from '../assets/Trust/Rta-Approved.png';
import socLogo from '../assets/Trust/L.L.C.S.O.C.png';
import insuredLogo from '../assets/Trust/Fully-insured.png';
import safetyLogo from '../assets/Trust/Saftey-certified.png';

const TrustCertifications = () => {
  const certifications = [
    { name: 'RTA Approved', image: rtaLogo },
    { name: 'L.L.C S.O.C', image: socLogo },
    { name: 'Fully Insured', image: insuredLogo },
    { name: 'Safety Certified', image: safetyLogo },
  ];

  return (
    <div className="py-14 md:py-20 lg:py-24 bg-transparent mt-6 md:mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start">
          
          {/* Left Side: Our Trust */}
          <div className="space-y-6 md:space-y-8 order-1">
            <div className="inline-block px-4 py-1 bg-blue-50 text-brand-blue rounded-full text-xs md:text-sm font-bold uppercase tracking-widest mb-2 font-montserrat mx-auto lg:mx-0">
              Our Trust
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-montserrat text-gray-900 tracking-tight leading-tight text-center lg:text-left uppercase">
              Driven by Excellence <br className="hidden md:block" />Punctuality & Safety
            </h2>

            {/* Testimonial Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-1 group cursor-default shadow-sm lg:shadow-md">
               <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                 <div className="flex-shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" 
                      alt="Ahmed R." 
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover shadow-inner ring-4 ring-blue-50 transition-transform group-hover:scale-110"
                      loading="lazy"
                    />
                 </div>
                 <div>
                    <p className="text-gray-700 text-sm md:text-lg font-medium leading-relaxed mb-4 md:mb-6 italic">
                      "Globe Reliance provides exceptional corporate transport. Their punctuality and well-maintained fleet have made them our preferred partner in Dubai."
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-3">
                       <span className="font-bold text-gray-900 font-montserrat uppercase tracking-tight text-sm md:text-base">Ahmed R.</span>
                       <span className="text-gray-400 font-bold">|</span>
                       <span className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-wider">Corporate Client</span>
                    </div>
                 </div>
               </div>
            </div>

            {/* 10+ Years Card */}
            <div className="bg-brand-navy rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center text-center md:text-left transition-all duration-500 lg:shadow-xl group cursor-default">
               <div className="mb-4 md:mb-0 md:mr-6 bg-white/10 p-4 md:p-5 rounded-2xl transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-white" />
               </div>
               <div>
                  <h3 className="text-xl md:text-2xl font-bold font-montserrat text-white tracking-tight uppercase">10+ Years of Success</h3>
                  <p className="text-blue-100/70 text-sm md:text-base mt-1">
                    Trusted partner since 2014, delivering safe and reliable transportation across the UAE.
                  </p>
               </div>
            </div>
          </div>

          {/* Right Side: Certifications */}
          <div className="lg:pt-4 order-2">
            <div className="mb-8 md:mb-10 text-center lg:text-left">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-montserrat text-gray-800 uppercase">Accreditations</h2>
              <div className="w-20 h-1.5 bg-brand-orange mt-4 mx-auto lg:mx-0 rounded-full"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-2 lg:hover:shadow-2xl hover:border-blue-100 group cursor-default"
                >
                  <div className="h-16 w-24 md:h-24 md:w-32 flex items-center justify-center mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110">
                    <img 
                      src={cert.image} 
                      alt={cert.name} 
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <span className="font-bold text-gray-900 text-[10px] md:text-xs font-montserrat tracking-widest uppercase">{cert.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TrustCertifications;
