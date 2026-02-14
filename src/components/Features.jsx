import React from 'react';
import featDeals from '../assets/feat-deals.png';
import featPromise from '../assets/feat-promise.png';
import featQuality from '../assets/feat-quality.png';

const Features = () => {
  const features = [
    {
      title: 'Great Deals',
      description: 'In the UAE, we provide some of the most cost-effective transport options, with scheduled daily services to and from key locations. We also offer a wide range of fare packages and discounts, including special rates for city tours and group bookings.',
      image: featDeals,
    },
    {
      title: 'Deliver on Promise',
      description: 'We know your time is important, so our priority is to ensure every journey is smooth, comfortable, and on schedule. Our transport services are supported by a dedicated team of experienced professionals who work hard to deliver consistently reliable service.',
      image: featPromise,
    },
    {
      title: 'Quality Focus',
      description: 'At the heart of our operations, we deliver safe, reliable, and efficient transport solutions across the UAE. Our commitment to excellence is backed by a skilled, professional team always ready to exceed customer expectations.',
      image: featQuality,
    },
  ];

  return (
    <div className="py-14 md:py-20 lg:py-24 bg-transparent font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-montserrat text-gray-900 mb-4 tracking-tight uppercase">Why Choose Us</h2>
          <div className="w-20 h-1.5 bg-brand-orange mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 xl:gap-12">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 md:p-10 text-center border border-gray-100 flex flex-col items-center transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl lg:hover:shadow-2xl hover:border-blue-100 group cursor-default"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-6 md:mb-8 transition-transform duration-300 group-hover:scale-105 flex-shrink-0">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-montserrat text-gray-900 mb-3 md:mb-4 tracking-tight uppercase">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base font-normal">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
