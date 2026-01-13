
import React from 'react';
import { Building2, Key, Shield, UserCog, Gavel, Search, CheckCircle } from 'lucide-react';

const PropertyManagement: React.FC = () => {
  const propertyTypes = [
    { name: 'Residential Homes', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400' },
    { name: 'Luxury Apartments', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=400' },
    { name: 'Boutique Hotels', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400' },
    { name: 'Commercial Offices', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400' },
    { name: 'Industrial Sites', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400' },
    { name: 'Agricultural Lands', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400' },
  ];

 const coreServices = [
  { icon: <UserCog />, title: 'Tenant Coordination', text: 'Assistance with tenant placement, communication, and issue resolution.' },
  { icon: <Key />, title: 'Rent & Payment Monitoring', text: 'Support with rent tracking and payment coordination on behalf of owners.' },
  { icon: <Shield />, title: 'Maintenance Supervision', text: 'Coordination of repairs, servicing, and general upkeep through trusted local vendors.' },
  { icon: <Search />, title: 'Site Inspections & Reporting', text: 'Regular site visits with photographic updates and condition reports.' },
  { icon: <Gavel />, title: 'Regulatory & Local Compliance Support', text: 'Guidance on municipal requirements, rates, and property-related obligations.' },
  { icon: <Shield />, title: 'Asset Value Preservation', text: 'Preventative oversight to protect and enhance long-term asset value.' },
];


  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative py-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30" 
            alt="Real Estate" 
          />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center text-white">
          <h1 className="text-5xl font-serif font-bold mb-6">Property Management & Asset Oversight in Sri Lanka</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Digatha Integrated provides professional supervision and local representation for residential, commercial, and investment properties across Sri Lanka. We act as your trusted on-ground partner, ensuring your assets are protected, maintained, and efficiently managed.
          </p>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">What We Manage</h2>
            <p className="text-slate-500">We manage a wide range of property types on behalf of local and overseas owners.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {propertyTypes.map((type, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden h-64 shadow-lg">
                <img src={type.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={type.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                  <h4 className="text-white font-bold text-xl">{type.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                <div className="text-blue-600 mb-6 w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2">
                <h3 className="text-4xl font-serif font-bold text-slate-900 mb-8">Why Investors Trust Digatha with Their Properties</h3>
                <div className="space-y-6">
                  {[
                      'Local on-ground representation for overseas owners',
                      'Trusted network of contractors and service providers',
                      'Regular updates on property condition and occupancy',
                      'Assistance with tenant communication and coordination',
                      'Support with documentation and local processes',
                    ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                        <CheckCircle size={14} />
                      </div>
                      <span className="text-slate-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-12 px-10 py-4 gradient-blue text-white rounded-xl font-bold shadow-lg">
                  Request Property Consultation
                </button>
             </div>
             <div className="lg:w-1/2">
               <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=800" className="rounded-[3rem] shadow-2xl" alt="Service" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertyManagement;
