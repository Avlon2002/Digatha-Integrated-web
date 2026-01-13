
import React from 'react';
import { Briefcase, Landmark, UserCheck, TrendingUp, Building, ArrowRight, CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  const serviceSections = [
    {
      id: 'consultation',
      icon: <Briefcase className="text-blue-500" size={32} />,
      title: 'Project Consultation & Feasibility Studies',
      description: 'We help investors evaluate opportunities, understand risks, and make confident decisions before committing capital in Sri Lanka.',
      items: [
        'Market entry strategy and sector analysis',
        'Investment feasibility and project viability studies',
        'Financial projections and cost assessments',
        'Local industry insights and opportunity evaluation'
      ],
      image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'approvals',
      icon: <Landmark className="text-emerald-500" size={32} />,
      title: 'Government Approvals & Implementation',
      description: 'e guide investors through Sri Lanka’s regulatory framework to obtain required approvals and move projects from planning to execution.',
      items: [
        'BOI (Board of Investment) registrations and facilitation',
        'Urban Development Authority (UDA) approvals',
        'Environmental and planning clearance support',
        'Coordination with local authorities and institutions'
      ],
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'visa',
      icon: <UserCheck className="text-amber-500" size={32} />,
      title: 'Investor Visa Services (Visa House Lanka)',
      description: 'Through our dedicated visa division, Visa House Lanka, we assist investors and professionals in securing the appropriate residency and work permits in Sri Lanka.',
      items: [
        'Investor and business visa facilitation',
        'Resident Guest and long-term stay programs',
        'Employment visa and work permit support',
        'Dependent and family visa coordination'
      ],
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'growth',
      icon: <TrendingUp className="text-rose-500" size={32} />,
      title: 'Property Management & Asset Oversight',
      description: 'Professional management of residential, commercial, and industrial properties on behalf of local and foreign investors.',
      items: [
        'Property supervision and maintenance coordination',
        'Tenant management and lease administration',
        'Asset performance monitoring',
        'Local representation for overseas owners'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    },
     {
      id: 'property',
      icon: <TrendingUp className="text-rose-500" size={32} />,
      title: 'Business Setup & Growth Support',
      description: 'We support investors beyond approvals by assisting with company formation, operations, and long-term business growth in Sri Lanka.',
      items: [
        'Company incorporation and statutory registration',
        'Operational setup and local coordination',
        'Business development and partnership support',
        'Ongoing compliance and advisory services'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="pb-20">
      <section className="py-24 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <h1 className="text-5xl font-serif font-bold text-slate-900 mb-8">Our Services</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Digatha Integrated provides end-to-end support for foreign investors and entrepreneurs looking to establish and grow their presence in Sri Lanka. From feasibility studies and government approvals to visa processing, business setup, and ongoing support, we simplify every stage of your investment journey.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-32">
            {serviceSections.map((section, idx) => (
              <div key={section.id} className={`flex flex-col lg:flex-row items-center gap-16 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2 space-y-8">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                    {section.icon}
                  </div>
                  <h2 className="text-4xl font-serif font-bold text-slate-900">{section.title}</h2>
                  <p className="text-lg text-slate-600">{section.description}</p>
                  <ul className="space-y-4">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                        <span className="text-slate-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="flex items-center text-blue-600 font-bold group">
                    Request a Consultation <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                  </button>
                </div>
                <div className="lg:w-1/2">
                  <div className="relative group">
                    <div className="absolute -inset-4 bg-blue-100 rounded-[3rem] -z-10 transition-transform group-hover:scale-105"></div>
                    <img 
                      src={section.image} 
                      alt={section.title} 
                      className="rounded-[2.5rem] shadow-xl w-full h-[450px] object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
