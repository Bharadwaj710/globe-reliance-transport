import React from 'react';
import { Clock } from 'lucide-react';

const OperatingHours = () => {
  const hours = [
    { day: 'Sunday', time: '9:00 AM - 6:00 PM' },
    { day: 'Monday', time: '9:00 AM - 6:00 PM' },
    { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
    { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
    { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
    { day: 'Friday', time: 'Closed', closed: true },
    { day: 'Saturday', time: '9:00 AM - 6:00 PM' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden h-full flex flex-col font-montserrat">
      {/* Premium Header */}
      <div className="bg-brand-navy py-8 px-10 flex items-center shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
           <Clock className="w-32 h-32" />
        </div>
        <Clock className="w-8 h-8 mr-4 text-brand-orange relative z-10" />
        <h2 className="text-2xl font-bold font-poppins text-white relative z-10">
          Operating Hours
        </h2>
      </div>
      
      {/* Hours List */}
      <div className="p-8 sm:p-10 flex-grow">
        <div className="space-y-1">
          {hours.map((schedule, index) => (
            <div 
              key={index} 
              className={`flex justify-between items-center py-4 px-4 transition-all border-b border-gray-50 last:border-0 ${
                schedule.closed 
                ? 'bg-red-50/50 rounded-xl text-red-600' 
                : 'hover:bg-gray-50 rounded-xl group'
              }`}
            >
              <span className={`font-semibold tracking-wide ${schedule.closed ? 'text-red-700' : 'text-gray-700'}`}>
                {schedule.day}
              </span>
              <div className="flex items-center">
                {schedule.closed && <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>}
                <span className={`font-medium ${schedule.closed ? 'text-red-700 font-bold' : 'text-gray-500'}`}>
                  {schedule.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OperatingHours;
