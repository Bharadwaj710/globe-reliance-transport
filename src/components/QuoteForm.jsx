import React, { useState } from 'react';
import { Send, User, Phone, Mail, MessageSquare, Building, FileText } from 'lucide-react';

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = 'Required';
    if (!formData.email) {
      tempErrors.email = 'Required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email';
    }
    if (!formData.phone) tempErrors.phone = 'Required';
    if (!formData.subject) tempErrors.subject = 'Required';
    if (!formData.message) tempErrors.message = 'Required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form Submitted:', formData);
      alert('Thank you! We will get back to you within minutes.');
      setFormData({ name: '', companyName: '', phone: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div id="quote" className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden h-full flex flex-col font-montserrat">
      <div className="px-8 py-10 sm:px-12 flex-grow">
        <div className="mb-10 text-center lg:text-left">
          <h2 className="text-3xl font-bold font-poppins text-gray-900 mb-2">
            Get a Quick Quote
          </h2>
          <p className="text-gray-500 text-sm">
            Tell us your requirements and we’ll get back within minutes.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {/* Your Name */}
            <div className="relative group">
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <User className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium"
                />
              </div>
              {errors.name && <span className="absolute -bottom-5 left-0 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.name}</span>}
            </div>

            {/* Company Name */}
            <div className="relative group">
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <Building className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="relative group">
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <Phone className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium"
                />
              </div>
              {errors.phone && <span className="absolute -bottom-5 left-0 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.phone}</span>}
            </div>

            {/* Email */}
            <div className="relative group">
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <Mail className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium"
                />
              </div>
              {errors.email && <span className="absolute -bottom-5 left-0 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.email}</span>}
            </div>

            {/* Subject - Full width */}
            <div className="relative group md:col-span-2">
              <div className="flex items-center border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <FileText className="w-5 h-5 text-gray-400 mr-3" />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium"
                />
              </div>
              {errors.subject && <span className="absolute -bottom-5 left-0 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.subject}</span>}
            </div>

            {/* Message Area - Full width */}
            <div className="relative group md:col-span-2">
              <div className="flex items-start border-b border-gray-200 group-focus-within:border-brand-blue transition-colors pb-1">
                <MessageSquare className="w-5 h-5 text-gray-400 mr-3 mt-1" />
                <textarea
                  name="message"
                  rows="2"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message / Requirements"
                  className="w-full bg-transparent border-none focus:ring-0 p-0 text-gray-800 placeholder-gray-400 font-medium resize-none"
                ></textarea>
              </div>
              {errors.message && <span className="absolute -bottom-5 left-0 text-[10px] text-red-500 font-bold uppercase tracking-wider">{errors.message}</span>}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto px-12 py-4 rounded-full text-white font-bold text-lg bg-gradient-to-r from-brand-orange to-orange-400 hover:shadow-lg hover:from-orange-600 hover:to-orange-500 transition-all transform hover:-translate-y-1 flex items-center justify-center mx-auto lg:mx-0 shadow-orange-200"
            >
              Get a Quick Quote
              <Send className="w-5 h-5 ml-3" />
            </button>
            <p className="mt-4 text-center lg:text-left text-[11px] text-gray-400 font-medium">
              We respect your privacy. No spam.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuoteForm;
