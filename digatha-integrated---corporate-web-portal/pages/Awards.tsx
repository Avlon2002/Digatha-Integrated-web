
import React from 'react';
import { Award, Trophy, Star, Medal } from 'lucide-react';

const Awards: React.FC = () => {
  const achievements = [
    {
      year: '2022',
      title: 'Business Woman of the Year',
      level: 'Platinum Award',
      organization: 'Women’s Chamber of Industry and Commerce',
      icon: <Star className="text-yellow-500" />,
      color: 'bg-amber-50'
    },
    {
      year: '2022',
      title: 'FDI Promotion Consultant of the Year',
      level: 'Gold Award',
      organization: 'Global Business Excellence Awards',
      icon: <Trophy className="text-blue-500" />,
      color: 'bg-blue-50'
    },
    {
      year: '2022',
      title: 'Top Ten Most Influential Consultancy',
      level: 'Gold Awards 2022',
      organization: 'National Excellence Summit',
      icon: <Award className="text-emerald-500" />,
      color: 'bg-emerald-50'
    }
  ];

  return (
    <div className="pb-24">
      <section className="py-24 gradient-blue text-white text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Awards & Achievements</h1>
          <p className="text-xl text-blue-100 opacity-80 max-w-2xl mx-auto">
            Recognized by industry leaders for our commitment to excellence and national contribution.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {achievements.map((item, i) => (
              <div key={i} className={`${item.color} rounded-[3rem] p-12 border border-slate-100 text-center flex flex-col items-center group hover:-translate-y-2 transition-transform duration-300`}>
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 transition-transform">
                  {/* Added explicit type cast to React.ReactElement<{ size?: number }> to fix the 'size' property type error */}
                  {React.cloneElement(item.icon as React.ReactElement<{ size?: number }>, { size: 40 })}
                </div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">{item.year}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <div className="text-blue-600 font-bold mb-6 italic">{item.level}</div>
                <p className="text-slate-600 text-sm">{item.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition statement */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-3xl">
           <Medal className="mx-auto text-blue-600 mb-8" size={60} />
           <h2 className="text-3xl font-serif font-bold mb-8 italic">"These accolades are a testament to our unwavering focus on delivering world-class consultancy standards in the Sri Lankan market."</h2>
           <div className="w-16 h-1 bg-blue-600 mx-auto mb-6"></div>
           <p className="font-bold text-slate-900">Leadership Team</p>
           <p className="text-slate-500">Digatha Integrated (Pvt) Ltd</p>
        </div>
      </section>
    </div>
  );
};

export default Awards;
