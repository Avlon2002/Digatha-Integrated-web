
import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

const Team: React.FC = () => {
  const leadership = [
    { name: 'Dr. Anura Perera', role: 'Chairperson / CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400', bio: 'With over 25 years in international finance, Dr. Anura leads the strategic vision of Digatha Group.' },
    { name: 'Ms. Neluka Dias', role: 'Chief Consultant', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400', bio: 'Recipient of Business Woman of the Year 2022, Neluka is an expert in FDI promotion and regulatory compliance.' },
  ];

  const consultants = [
    { name: 'Sahan Wickramage', role: 'Senior Investment Consultant' },
    { name: 'Priya Fernando', role: 'Lead Visa Strategist' },
    { name: 'Kasun Rathnayake', role: 'Operations Manager' },
    { name: 'Elena Petrova', role: 'International Relations (EU)' },
  ];

  return (
    <div className="pb-24">
      <section className="py-24 text-center bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">Our Leadership</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">Meet the visionaries behind Digatha's decade of success.</p>
        </div>
      </section>

      {/* Primary Leaders */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {leadership.map((member, i) => (
              <div key={i} className="flex flex-col lg:flex-row items-center gap-8 bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                <img src={member.image} className="w-48 h-48 rounded-[2rem] object-cover shadow-lg" alt={member.name} />
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{member.bio}</p>
                  <div className="flex justify-center lg:justify-start space-x-4">
                    <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Linkedin size={18} /></a>
                    <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Mail size={18} /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">Expert Consultants & Representatives</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {consultants.map((c, i) => (
              <div key={i} className="bg-slate-50 p-8 rounded-3xl text-center border border-transparent hover:border-blue-200 transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center text-blue-600">
                  <span className="text-xl font-bold">{c.name.charAt(0)}</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-1">{c.name}</h4>
                <p className="text-slate-500 text-sm">{c.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
