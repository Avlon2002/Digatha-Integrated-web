
import React from 'react';

const Journey: React.FC = () => {
  const milestones = [
    { year: '2014', title: 'The Genesis', desc: 'Digatha Integrated was established in Colombo with a vision to serve the first wave of post-war foreign investors.' },
    { year: '2016', title: 'Expansion of Services', desc: 'Introduced dedicated Government Liaison services and became an authorized BOI consultancy partner.' },
    { year: '2018', title: 'Visa House Lanka', desc: 'Launched Visa House Lanka (Pvt) Ltd to address the growing need for specialized investor residency services.' },
    { year: '2020', title: 'Resilience & Growth', desc: 'Diversified into Property Management and Agriculture (Digatha Coco) during a challenging global period.' },
    { year: '2022', title: 'Award Winning Year', desc: 'Recognized with multiple Platinum and Gold awards for Excellence in FDI promotion and Women Entrepreneurship.' },
    { year: 'Present', title: 'Global Vision 2030', desc: 'Establishing representative offices in UAE and UK to better serve our growing international clientele.' },
  ];

  return (
    <div className="pb-24">
      {/* Header Section */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>
        <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Journey</h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto font-light">
            A decade of trust, consistency, and professional excellence in the Sri Lankan corporate landscape.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="relative">
            {/* The Vertical Track (Line) */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2"></div>

            <div className="space-y-16">
              {milestones.map((m, i) => {
                const isEven = i % 2 === 0;
                return (
                  <div key={i} className={`relative flex items-center justify-between w-full ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                    {/* Visual Connector Dot */}
                    <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-lg -translate-x-1/2 z-10"></div>
                    
                    {/* Content Card Side */}
                    <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group relative">
                        {/* Mobile & Tablet Arrow (Pointing to Left line) */}
                        <div className="md:hidden absolute top-6 -left-2 w-4 h-4 bg-white border-t border-l border-slate-100 rotate-[-45deg]"></div>
                        
                        {/* Desktop Arrow (Alternating sides) */}
                        <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-t border-l border-slate-100 ${isEven ? '-left-2 rotate-[-45deg]' : '-right-2 rotate-[135deg]'}`}></div>

                        <div className={`inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-4 ${isEven ? '' : 'md:ml-auto'}`}>
                          {m.year}
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">{m.title}</h3>
                        <p className="text-slate-600 leading-relaxed font-light">
                          {m.desc}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for the other side on Desktop */}
                    <div className="hidden md:block w-[45%]"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Be Part of Our Future</h2>
            <p className="text-slate-600 mb-10">We continue to evolve and adapt, ensuring our clients receive the highest standard of international business consultancy.</p>
            <button className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95">
              Contact Us Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Journey;
