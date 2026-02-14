import React from 'react';
import { Calendar, Users, ChevronRight, User } from 'lucide-react';
import heroBg from '../assets/hero-bg.png'; // User provided image

const Hero = () => {
  return (
    <div className="relative bg-gray-900 min-h-screen lg:h-screen lg:min-h-[700px] flex items-start pt-20 md:pt-28 overflow-hidden font-montserrat">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover object-center"
          src={heroBg}
          alt="Dubai Bus Background"
          loading="lazy"
        />
        {/* Gradient Overlay - Left side focus for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/40 to-transparent"></div>
      </div>

      {/* Main Content Area - Left Aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Text + Widget */}
          <div className="flex flex-col justify-center">
            
            {/* Headline */}
            <h1 className="
  text-white 
  text-4xl 
  md:text-5xl 
  lg:text-6xl 
  xl:text-7xl
  font-semibold 
  leading-[1.05]
  tracking-tight
">
  Globe Reliance:
  <br />
  <span className="text-orange-400 whitespace-nowrap">Reliable Bus Rental</span>
  <br />
  in Dubai
</h1>

            
            {/* Subtext & Badges */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-white mb-8 font-medium">
              <p className="text-xl drop-shadow-md">
                Trusted by <span className="font-bold">500+ Clients</span>
              </p>
              <div className="flex items-center gap-3 mt-1 sm:mt-0">
                 <div className="flex items-center text-white text-base drop-shadow-md">
                   <span className="mr-1 text-sm">▶</span> 24/7 Service
                 </div>
                 <div className="bg-red-600 text-white px-2 py-0.5 transform -skew-x-12 font-bold text-xs shadow-md">
                   <span className="skew-x-12 block">RTA</span>
                 </div>
              </div>
            </div>

            {/* Compact Widget - Left Aligned */}
            <div className="max-w-md w-full backdrop-blur-md lg:backdrop-blur-xl bg-white/10 rounded-xl border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden">
                <div className="p-5">
                  <h2 className="text-xl font-bold text-white mb-4 drop-shadow-md flex items-center">
                    <span className="bg-brand-orange w-1 h-5 mr-3 rounded-full"></span>
                    Get Instant Quote
                  </h2>

                  <div className="flex flex-col gap-3">
                    
                    {/* Pickup Location */}
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                         <User className="h-4 w-4 text-white" />
                      </div>
                      <input
                        type="text"
                        className="block w-full pl-9 pr-3 py-2.5 rounded-md bg-white/20 border border-white/10 text-white placeholder-gray-100 focus:outline-none focus:bg-white/30 focus:border-white/50 transition-all text-sm font-medium backdrop-blur-sm placeholder:text-gray-200"
                        placeholder="Select Pickup Location"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Date */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <Calendar className="h-4 w-4 text-white" />
                        </div>
                        <input
                          type="text"
                          className="block w-full pl-9 pr-3 py-2.5 rounded-md bg-white/20 border border-white/10 text-white placeholder-gray-100 focus:outline-none focus:bg-white/30 focus:border-white/50 transition-all text-sm font-medium backdrop-blur-sm placeholder:text-gray-200"
                          placeholder="Date"
                        />
                      </div>

                      {/* Passengers */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                           <Users className="h-4 w-4 text-white" />
                        </div>
                        <select
                          className="block w-full pl-9 pr-6 py-2.5 rounded-md bg-white/20 border border-white/10 text-white focus:outline-none focus:bg-white/30 focus:border-white/50 transition-all text-sm font-medium backdrop-blur-sm appearance-none"
                        >
                          <option className="text-gray-900">1 Pax</option>
                          <option className="text-gray-900">2-5 Pax</option>
                          <option className="text-gray-900">6-15 Pax</option>
                          <option className="text-gray-900">16+ Pax</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                          <span className="text-gray-200 text-xs">▼</span>
                        </div>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-1">
                      <button className="flex-1 bg-brand-orange text-white py-2.5 rounded-md font-bold text-base hover:bg-orange-600 transition-all shadow-md border border-white/20 hover:scale-[1.02]">
                        Get Quote
                      </button>
                      <button className="flex-1 bg-brand-blue text-white py-2.5 rounded-md font-bold text-base hover:bg-blue-800 transition-all shadow-md border border-white/20 hover:scale-[1.02]">
                        View Fleet
                      </button>
                    </div>

                  </div>
                </div>
            </div>

          </div>

          {/* Right Column: Spacing for Bus */}
          <div className="hidden lg:block">
            {/* Area reserved for bus image visibility */}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
