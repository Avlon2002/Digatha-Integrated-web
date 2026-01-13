
import React from 'react';
import { Globe, Shield, Leaf, Sprout } from 'lucide-react';

const Companies: React.FC = () => {
  const group = [
    {
      name: 'Digatha Integrated (Pvt) Ltd',
      role: 'Flagship Consultancy',
      icon: <Globe size={48} />,
      color: 'bg-blue-600',
      description: 'The central hub for foreign investment, business setup, and strategic consultancy in Sri Lanka.'
    },
    {
      name: 'Visa House Lanka (Pvt) Ltd',
      role: 'Immigration Services',
      icon: <Shield size={48} />,
      color: 'bg-emerald-600',
      description: 'Specialized visa processing, residency solutions, and legal immigration pathways for global investors.'
    },
    {
      name: 'Digatha Coco (Pvt) Ltd',
      role: 'Agro-Export & Agriculture',
      icon: <Leaf size={48} />,
      color: 'bg-amber-600',
      description: 'Sustainable coconut plantation management and high-quality agro-product exports.'
    },
    {
      name: 'Digatha Grashood (Pvt) Ltd',
      role: 'Grassroot Development',
      icon: <Sprout size={48} />,
      color: 'bg-indigo-600',
      description: 'Focussed on rural economic integration and sustainable development projects within local communities.'
    }
  ];

  return (
    <div className="pb-24">
      <section className="py-24 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">Our Group Companies</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            A diversified portfolio of companies working in synergy to provide complete solutions across multiple industries.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {group.map((company, i) => (
            <div key={i} className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col items-center text-center">
              <div className={`w-24 h-24 ${company.color} text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:rotate-6`}>
                {company.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{company.name}</h3>
              <p className={`font-bold text-sm tracking-widest uppercase mb-6 ${company.color.replace('bg-', 'text-')}`}>
                {company.role}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {company.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Companies;
