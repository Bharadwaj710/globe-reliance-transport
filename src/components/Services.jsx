import React from 'react';
import airportImg from '../assets/services/airport-transfer.png';
import corporateImg from '../assets/services/corporate-service.png';
import hotelImg from '../assets/services/hotel-staff-transport.png';
import tourImg from '../assets/services/city-tour.png';

const Services = () => {
  const services = [
    {
      title: 'Airport Transfers',
      description: 'Top airport transfer service in UAE, Globe Reliance offers affordable, luxurious rides to and from all major airports.',
      image: airportImg,
    },
    {
      title: 'Corporate Services',
      description: 'Globe Reliance understands the critical role reliable and professional transportation plays in the corporate world.',
      image: corporateImg,
    },
    {
      title: 'Hotel Staff Transport',
      description: 'Globe Reliance offers Pickup and Drop-Back facility for hotel staff on all routes throughout city.',
      image: hotelImg,
    },
    {
      title: 'City Tour/Group Transfers',
      description: 'Globe Reliance offers Special discounts for city and group tours. Passes are also available.',
      image: tourImg,
    },
  ];

  return (
    <div id="services" className="py-14 md:py-20 lg:py-24 bg-transparent text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-poppins text-gray-900 mb-4 tracking-tight uppercase">Our Services</h2>
          <p className="text-gray-500 max-w-4xl mx-auto text-sm md:text-base font-normal leading-relaxed">
            Experience luxury chauffeur journeys where elegance, comfort, and service come together seamlessly.
          </p>
          <div className="w-32 h-px bg-gray-200 mx-auto mt-6 md:mt-8"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white lg:bg-transparent p-5 lg:p-0 rounded-2xl lg:rounded-none border lg:border-0 border-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-2 group cursor-default h-full flex flex-col"
            >
              <div className="overflow-hidden rounded-xl mb-6 shadow-sm lg:shadow-md h-56 flex-shrink-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-medium font-poppins text-gray-900 mb-3 tracking-tight group-hover:text-brand-blue transition-colors uppercase">
                {service.title}
              </h3>
              <div className="flex-grow">
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3 h-[60px] md:h-[72px]">
                  {service.description}
                </p>
              </div>
              <button 
                className="text-gray-900 font-medium text-sm tracking-wide border-b-2 border-transparent hover:border-brand-blue transition-all self-start uppercase"
                onClick={(e) => e.preventDefault()}
              >
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
