import React, { useState, useEffect, useRef } from 'react';
import { Star, Clock, Bus } from 'lucide-react';

const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return <span ref={countRef}>{count}{suffix}</span>;
};

const StatsStrip = () => {
  return (
    <div className="bg-transparent border-b border-gray-100 py-14 md:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Testimonials */}
          <div className="bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none border border-gray-100 md:border-0 md:border-r flex flex-col items-center md:items-start transition-all cursor-default">
            <div className="flex items-center mb-3">
              <Star className="w-5 h-5 md:w-6 md:h-6 text-brand-blue fill-current mr-2" />
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 font-montserrat uppercase tracking-tight">Testimonials</h3>
            </div>
            <div className="flex text-brand-orange transition-transform duration-300">
              <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
              <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
              <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
              <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
              <Star className="w-4 h-4 md:w-5 md:h-5 fill-current" />
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none border border-gray-100 md:border-0 md:border-r flex flex-col items-center md:items-start md:pl-8 lg:pl-12 group transition-all cursor-default">
            <div className="flex items-center mb-2 transition-transform duration-300 group-hover:scale-110">
              <Clock className="w-6 h-6 md:w-7 md:h-7 text-brand-blue mr-3 transition-colors group-hover:text-brand-orange" />
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 font-montserrat uppercase tracking-tight">
                <CountUp end={10} suffix="+" /> YRS
              </h3>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs md:text-sm leading-tight">
              Experience
            </p>
          </div>

          {/* Fleet */}
          <div className="bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none border border-gray-100 md:border-0 flex flex-col items-center md:items-start md:pl-8 lg:pl-12 group transition-all cursor-default text-center md:text-left">
            <div className="flex items-center mb-2 transition-transform duration-300 group-hover:scale-110">
              <Bus className="w-6 h-6 md:w-7 md:h-7 text-brand-blue mr-3 transition-colors group-hover:text-brand-orange" />
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 font-montserrat uppercase tracking-tight">
                <CountUp end={100} suffix="+" /> FLEET
              </h3>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs md:text-sm leading-tight">
              Buses in Fleet
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StatsStrip;
