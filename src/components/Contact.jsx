import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    comments: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Form Submitted:', formData);
    alert('Thank you for contacting us!');
    setFormData({ name: '', email: '', comments: '' });
  };

  return (
    <div id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-montserrat text-gray-800 uppercase">Contact Us</h2>
          <div className="w-32 h-1.5 bg-brand-orange mx-auto mb-6 rounded-full"></div>
          <p className="text-lg font-medium font-montserrat text-gray-800 uppercase">
            Get in touch with us for any inquiries or assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details & Map */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-md">
              <h3 className="text-2xl font-bold font-montserrat text-gray-800 mb-8 uppercase tracking-tight">Get In Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-xl mr-5 shadow-inner">
                    <MapPin className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 font-montserrat uppercase text-xs tracking-widest mb-1">Address</h4>
                    <p className="text-gray-600 font-medium">
                      123 Business Bay, Downtown Dubai,<br />
                      Dubai, United Arab Emirates
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-xl mr-5 shadow-inner">
                    <Phone className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 font-montserrat uppercase text-xs tracking-widest mb-1">Phone / Mobile</h4>
                    <div className="space-y-1">
                      <a href="tel:+97141234567" className="block text-gray-600 font-bold hover:text-brand-blue transition-colors" title="Call them">+971 4 123 4567</a>
                      <a href="tel:+971509876543" className="block text-gray-600 font-bold hover:text-brand-blue transition-colors" title="Call them">+971 50 987 6543</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-blue-50 p-4 rounded-xl mr-5 shadow-inner">
                    <Mail className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 font-montserrat uppercase text-xs tracking-widest mb-1">Email</h4>
                    <a href="mailto:info@globereliance.com" className="text-gray-600 font-bold hover:text-brand-blue transition-colors" title="Mail them">info@globereliance.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="h-64 bg-gray-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative">
               <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-50 absolute inset-0"
               />
               <div className="z-10 bg-white/80 px-4 py-2 rounded-md font-semibold text-gray-800">
                 Google Map Placeholder
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue transition-colors"
                  placeholder="you@email.com"
                />
              </div>

              <div>
                <label htmlFor="contact-comments" className="block text-sm font-medium text-gray-700">Comments</label>
                <textarea
                  name="comments"
                  id="contact-comments"
                  rows="4"
                  value={formData.comments}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue transition-colors"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brand-blue hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-all"
              >
                Send Message
                <Send className="w-5 h-5 ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
