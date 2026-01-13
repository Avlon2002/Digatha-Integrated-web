
import React from 'react';
import { Target, Eye, ShieldCheck, Heart, Linkedin, Mail } from 'lucide-react';

const About: React.FC = () => {
  const leadershipTeam = [
    {
      name: 'Mrs. D. Medis',
      role: 'Founder & Chief Executive Officer (CEO)',
      quote: '“I didn’t build this company to participate in the market — I built it to lead it. As Founder & CEO, my focus is simple: execute with precision, create measurable impact, and deliver results without excuses.”',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
      description: 'Mrs. D. Medis founded Digatha Integrated with a clear mandate: to establish a results-driven platform for foreign investment, development, and strategic implementation in Sri Lanka. Her leadership philosophy is rooted in execution, accountability, and long-term value creation. Under her direction, Digatha has evolved into a multi-sector group supporting international investors, property developers, and institutional partners.'
    },
    {
      name: 'Mr. Duminda Gunawardana',
      role: 'Managing Director (MD) / Chief Investment Officer (CIO)',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600',
      description: 'Mr. Duminda Gunawardana brings over 22 years of combined experience across the Electronics, IT, MIS, and Computer Security sectors, including 12 years in senior managerial leadership. He plays a critical role in overseeing investment strategy, project structuring, and operational performance across Digatha’s portfolio. His ability to manage complex projects under pressure strengthens Digatha’s reputation for reliability.'
    },
    {
      name: 'Ms. Jennifer Munasinghe',
      role: 'Company Secretary / Head of International Relations & Partnerships',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
      description: 'Ms. Jennifer Munasinghe is a corporate administration professional with proven expertise in governance and strategic global partnerships. She oversees corporate secretarial functions and regulatory coordination, ensuring Digatha maintains strong compliance standards while expanding its global network of international investors and institutional partners.'
    },
    {
      name: 'Mr. Wigneswaran Thurairajaha',
      role: 'General Manager (GM) / Head of Tourism, Property Development & Real Estate',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
      description: 'Mr. Wigneswaran leads Digatha’s tourism and property development initiatives, overseeing projects across hospitality, residential, and commercial sectors. With strong operational knowledge of Sri Lanka’s tourism landscape, he ensures ventures are executed with strategic alignment, regulatory compliance, and long-term value in mind.'
    }
  ];

  return (
    <div className="pb-20">
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Your Trusted Partner for Investing in Sri Lanka</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Founded in 2014, Digatha Integrated (Pvt) Ltd is a dynamic business consultancy and investment facilitation company connecting international investors with high-potential opportunities in Sri Lanka.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" className="object-cover h-full w-full" alt="Architecture" />
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Team" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -top-10 -right-10 bg-emerald-600 text-white p-10 rounded-3xl shadow-xl hidden md:block max-w-xs">
                <p className="text-2xl font-serif font-bold mb-2">Supporting Investors Since 2014</p>
              </div>
            </div>
            <div>
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Background</h2>
              <h3 className="text-4xl font-serif font-bold text-slate-900 mb-8">A Decade of Enabling Investment in Sri Lanka</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Digatha Integrated began with a clear purpose – to simplify the complex regulatory and operational landscape for foreign investors entering Sri Lanka. Over the years, we have expanded our services to include investor visa facilitation, business implementation support, property management, and sector-specific ventures through our group companies.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We believe Sri Lanka offers exceptional potential for international investment when guided by the right local expertise. Our role extends beyond advisory – we work closely with our clients from project concept and feasibility through approvals, implementation, and operational launch.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-blue-900 font-bold text-xl mb-2">International Reach</h4>
                  <p className="text-sm text-slate-500">Extensive experience working with Sri Lankan regulatory authorities, industry stakeholders, and institutional partners.</p>
                </div>
                <div>
                  <h4 className="text-blue-900 font-bold text-xl mb-2">Strong Local Expertise</h4>
                  <p className="text-sm text-slate-500">Deep integration with all major Sri Lankan regulatory bodies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-8">
                <Target size={40} />
              </div>
              <h4 className="text-3xl font-serif font-bold text-slate-900 mb-6">Our Mission</h4>
              <p className="text-slate-600 text-lg leading-relaxed">
                To serve as a reliable bridge between international investors and local entrepreneurs by identifying investment opportunities, facilitating partnerships, and providing comprehensive support from approval to operation.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-8">
                <Eye size={40} />
              </div>
              <h4 className="text-3xl font-serif font-bold text-slate-900 mb-6">Our Vision</h4>
              <p className="text-slate-600 text-lg leading-relaxed">
                To foster sustainable economic growth in Sri Lanka by attracting foreign investment, strengthening local industries, and elevating the living standards of our communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Management Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Leadership</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Leadership & Management Team</h3>
            <p className="text-slate-600 text-lg">
              A multidisciplinary leadership team driving investment, compliance, and sustainable growth in Sri Lanka.
            </p>
          </div>

          <div className="space-y-16">
            {leadershipTeam.map((leader, index) => (
              <div 
                key={index} 
                className={`flex flex-col lg:flex-row items-center gap-12 p-8 md:p-12 rounded-[3rem] border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl transition-all duration-500 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:w-1/3 shrink-0">
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-blue-600/5 rounded-[2.5rem] -z-10 group-hover:bg-blue-600/10 transition-colors"></div>
                    <img 
                      src={leader.image} 
                      alt={leader.name} 
                      className="w-full h-[400px] object-cover rounded-[2rem] shadow-xl grayscale hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute bottom-6 right-6 flex gap-3">
                      <a href="#" className="p-3 bg-white/90 backdrop-blur rounded-xl text-blue-600 shadow-lg hover:bg-blue-600 hover:text-white transition-all">
                        <Linkedin size={20} />
                      </a>
                      <a href="#" className="p-3 bg-white/90 backdrop-blur rounded-xl text-blue-600 shadow-lg hover:bg-blue-600 hover:text-white transition-all">
                        <Mail size={20} />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-2/3 space-y-6">
                  <div>
                    <h4 className="text-3xl font-serif font-bold text-slate-900 mb-2">{leader.name}</h4>
                    <p className="text-blue-600 font-bold uppercase tracking-widest text-sm">{leader.role}</p>
                  </div>
                  
                  {leader.quote && (
                    <div className="relative pl-8 border-l-4 border-blue-600">
                      <p className="text-xl text-slate-800 font-serif italic leading-relaxed">
                        {leader.quote}
                      </p>
                    </div>
                  )}
                  
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {leader.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-6">Core Values & Approach</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <ShieldCheck />, title: 'Integrity', text: 'We operate with transparency, accountability, and ethical responsibility in every engagement.' },
              { icon: <Heart />, title: 'Partnership', text: 'We build long-term relationships based on trust, mutual respect, and shared success.' },
              { icon: <Target />, title: 'Precision', text: 'We apply careful analysis, structured planning, and attention to detail across feasibility studies, approvals, and project implementation.' }
            ].map((v, i) => (
              <div key={i} className="p-8 bg-white border border-slate-100 rounded-3xl hover:shadow-lg transition-all">
                <div className="text-blue-600 mb-4">{v.icon}</div>
                <h5 className="text-xl font-bold mb-3">{v.title}</h5>
                <p className="text-slate-500">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
