
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Shield, TrendingUp, Users, Award, 
  Briefcase, Building2, FileCheck, Landmark,
  Globe, CheckCircle, ChevronRight
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Premium Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-20 pb-32 overflow-hidden bg-[#0a1128]">
        {/* Layered Visual Depth Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577908051799-73e48896942a?auto=format&fit=crop&q=80&w=2400" 
            alt="Colombo Corporate Hub" 
            className="w-full h-full object-cover brightness-[0.25]"
          />
          {/* Gradients & Light Orbs */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1128] via-[#0a1128]/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-transparent"></div>
          
          {/* Abstract Light Orbs */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full animate-slow-pulse"></div>
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-emerald-600/10 blur-[100px] rounded-full animate-slow-pulse" style={{ animationDelay: '2s' }}></div>
          
          {/* Abstract Grid Lines */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Typography & Content */}
            <div className="max-w-3xl animate-in fade-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full glass-effect border-white/10 text-blue-300 font-bold text-xs uppercase tracking-[0.2em] mb-8 shadow-2xl">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                <span>Foreign Investment & Business Advisory | Sri Lanka</span>
              </div>
              
              <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-[1.05] tracking-tight">
                Your  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Gateway</span> to Sri Lankan Investment
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed font-light max-w-2xl">
               Digatha Integrated provides end-to-end support for foreign investors – from project feasibility and government approvals to investor visas, business setup, and property management in Sri Lanka.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 mb-16">
                <Link 
                  to="/contact" 
                  className="group px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center hover:bg-blue-500 transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:-translate-y-1 active:scale-95"
                >
                  Book a Consultation
                  <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={22} />
                </Link>
                <Link 
                  to="/services" 
                  className="px-10 py-5 glass-effect text-white rounded-2xl font-bold text-center hover:bg-white/20 transition-all border border-white/10"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Trust Signals Row */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">10+</div>
                  <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Years of Experiance</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">Multi-Sector</div>
                  <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Investment Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">2014 – Established</div>
                  <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Global & Local Investors
Platinum Award Winner</div>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Elements & Floating Cards */}
            <div className="relative hidden lg:block h-[600px] animate-in fade-in slide-in-from-right duration-1000 delay-300">
              
              {/* Central Premium Image Frame */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[550px] rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl rotate-3">
                 <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" 
                    alt="Sri Lanka Business"
                  />
                  <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
              </div>

              {/* Floating Glassmorphism Cards */}
              
              {/* Card 1: Investor Visa */}
              <div className="absolute top-10 right-0 w-72 p-6 glass-effect rounded-3xl animate-float shadow-2xl z-20 hover:scale-105 transition-transform cursor-default group">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Landmark size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Investor Visa</h4>
                    <p className="text-[10px] text-blue-300 uppercase tracking-widest font-bold">Visa House Lanka</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">End-to-end investor and business visa services, including permanent residence and long-term residency options through Visa House Lanka.</p>
              </div>

              {/* Card 2: Govt Approvals */}
              <div className="absolute bottom-20 left-0 w-80 p-6 glass-effect rounded-3xl animate-float-delayed shadow-2xl z-20 hover:scale-105 transition-transform cursor-default group">
                <div className="flex items-center space-x-4 mb-3">
                  <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Govt. Approvals</h4>
                    <p className="text-[10px] text-emerald-300 uppercase tracking-widest font-bold">Regulatory Liaison</p>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">Facilitation of BOI, UDA and other government approvals to ensure smooth project implementation.</p>
              </div>

              {/* Card 3: Property Management */}
              <div className="absolute top-1/2 right-[-20px] w-64 p-5 glass-effect rounded-3xl animate-float shadow-2xl z-10 translate-y-20 hover:scale-105 transition-transform cursor-default group" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center space-x-4 mb-2">
                  <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                    <Building2 size={24} />
                  </div>
                  <h4 className="text-white font-bold text-sm">Asset Management</h4>
                </div>
                <div className="flex items-center text-[10px] text-emerald-400 font-bold mb-1">
                  <CheckCircle size={10} className="mr-1" /> $500M+ AUM
                </div>
                <p className="text-[11px] text-slate-300">Professional management of residential, commercial, industrial and hospitality properties.</p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-10 right-10 w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full blur-2xl opacity-40"></div>
              <div className="absolute top-0 left-20 w-16 h-16 border border-white/20 rounded-full animate-slow-pulse"></div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Bar / Logos Section */}
      <section className="bg-white py-12 relative z-10 border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-shrink-0">
              <span className="text-sm text-slate-400 font-bold uppercase tracking-[0.2em]">Working Closely With Key Government & Industry Bodies</span>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-60">
               {/* Replace with actual partner SVG icons for real use */}
               <div className="flex items-center space-x-2"><Globe size={24} /><span className="font-bold text-lg">BOI LANKA</span></div>
               <div className="flex items-center space-x-2"><Shield size={24} /><span className="font-bold text-lg">IMMIGRATION</span></div>
               <div className="flex items-center space-x-2"><Building2 size={24} /><span className="font-bold text-lg">UDA AUTHORIZED</span></div>
               <div className="flex items-center space-x-2"><Award size={24} /><span className="font-bold text-lg">CHAMBER COMMERCE</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Our Core Services</h2>
            <h3 className="text-4xl font-serif font-bold text-slate-900 mb-6">End-to-End Support for Investing in Sri Lanka</h3>
            <p className="text-slate-600"> From feasibility and approvals to visas, business setup, and property management, we provide complete solutions for foreign investors and entrepreneurs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Briefcase className="text-blue-600" />, title: 'Strategic Consultation', text: 'Project feasibility studies, market analysis, and investment evaluation to support informed decision-making in Sri Lanka.' },
              { icon: <FileCheck className="text-emerald-600" />, title: 'Government Approval', text: 'Assistance with BOI, UDA, and other government approvals to ensure smooth project implementation.' },
              { icon: <Landmark className="text-amber-600" />, title: 'Visa & Residency', text: 'One-stop investor and business visa services, including permanent residence and long-term visa options through Visa House Lanka.' },
              { icon: <Building2 className="text-indigo-600" />, title: 'Asset Management', text: 'Professional management of residential, commercial, industrial, and hospitality properties for local and foreign investors.' },
              { icon: <TrendingUp className="text-rose-600" />, title: 'Business Implementation', text: 'Creative solutions and operational setup for rapid local market penetration.' },
              { icon: <Users className="text-purple-600" />, title: 'Group Synergies', text: 'Leveraging our group companies to support agriculture, manufacturing, and community-based investment projects.' },
            ].map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {s.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{s.text}</p>
                <Link to="/services" className="text-blue-600 font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                  Explore Solution <ChevronRight className="ml-1" size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-blue-800/30 skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-3">Why Choose Digatha</h2>
              <h3 className="text-4xl font-serif font-bold mb-8 leading-snug"> Trusted Partner for Investors in Sri Lanka</h3>
              <div className="space-y-8">
                {[
                  { icon: <Shield />, title: 'Ethical Integrity', text: 'Over a decade of experience delivering transparent, ethical, and reliable consultancy services to investors and business partners.' },
                  { icon: <Users />, title: 'Local Integration', text: 'Strong working relationships with Sri Lankan regulatory authorities, industry professionals, and institutional stakeholders.' },
                  { icon: <Award />, title: 'Platinum Standards', text: 'Recognised for excellence in foreign direct investment promotion and business consultancy at national and industry award platforms.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-blue-100/70 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000" 
                alt="Business Strategy Session" 
                className="rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/5"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[2.5rem] shadow-2xl text-slate-900 hidden md:block max-w-xs border border-slate-100">
                <div className="text-blue-600 font-bold text-5xl mb-2">10+</div>
                <div className="font-bold text-lg mb-1">Years of Local Presence</div>
                <p className="text-xs text-slate-500 italic">"Guiding global investors through Sri Lanka’s regulatory and business landscape since 2014."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="gradient-blue rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-[0_50px_100px_rgba(30,58,138,0.2)]">
             <div className="absolute inset-0 bg-blue-600/20 mix-blend-overlay"></div>
             <div className="relative z-10 max-w-3xl mx-auto">
               <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">Start Your Investment Journey in Sri Lanka</h2>
               <p className="text-xl text-blue-100 mb-12 font-light">Join the ranks of international investors thriving in Sri Lanka. Our partners are ready to design your roadmap.</p>
               <div className="flex flex-col sm:flex-row gap-5 justify-center">
                 <Link to="/contact" className="px-12 py-5 bg-white text-blue-900 font-bold rounded-2xl hover:bg-blue-50 transition-all shadow-xl active:scale-95">
                   Request Consultant Call
                 </Link>
                 <Link to="/journey" className="px-12 py-5 bg-blue-700 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all border border-blue-500/30">
                   Discover Our Legacy
                 </Link>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
