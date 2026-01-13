
import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pb-24">
      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Let's Discuss Your Investment</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Our specialized consultants are ready to answer your questions and provide a customized roadmap for your business.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-12">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8">Direct Contact</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Phone</h4>
                      <p className="text-slate-500">+94 11 234 5678</p>
                      <p className="text-slate-500">+94 77 123 4567 (WhatsApp)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Email</h4>
                      <p className="text-slate-500">info@digatha.com</p>
                      <p className="text-slate-500">consultancy@digatha.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Office Address</h4>
                      <p className="text-slate-500">No. 123, Level 5, Elite Tower,<br />Galle Road, Colombo 03,<br />Sri Lanka.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 rounded-[2rem]">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-blue-600" /> Working Hours
                </h4>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex justify-between"><span>Mon - Fri</span><span>08:30 AM - 05:30 PM</span></div>
                  <div className="flex justify-between"><span>Sat</span><span>09:00 AM - 01:00 PM</span></div>
                  <div className="flex justify-between"><span>Sun</span><span>Closed</span></div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-8 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-50">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
                <MessageSquare className="text-blue-600" /> Send an Inquiry
              </h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Country of Residence</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="United Kingdom" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Interest Area</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-white">
                    <option>Investment Consultancy</option>
                    <option>Investor Visa</option>
                    <option>Property Management</option>
                    <option>Business Setup</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Tell us about your project or inquiry..."></textarea>
                </div>
                <div className="md:col-span-2 pt-4">
                  <button type="submit" className="w-full md:w-auto px-10 py-4 gradient-blue text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 group transition-all">
                    Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="container mx-auto px-4 md:px-8">
        <div className="h-[450px] bg-slate-200 rounded-[3rem] overflow-hidden relative border border-slate-100 shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center text-slate-400 flex-col">
            <MapPin size={48} className="mb-4" />
            <p className="font-bold">Google Maps Embed Location</p>
            <p className="text-sm">Colombo 03, Sri Lanka</p>
          </div>
          {/* Real iframe would go here */}
          <div className="w-full h-full grayscale opacity-50 bg-[url('https://picsum.photos/1200/600')] bg-cover"></div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
