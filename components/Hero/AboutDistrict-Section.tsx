import React from 'react';
import { 
  MapPin, Users, Milestone, TrendingUp, BookOpen, Shirt, Calendar, CheckCircle
} from 'lucide-react';

export const AboutDistrictSection: React.FC = () => {
  const stats = [
    { icon: <Users className="w-6 h-6 text-blue-600" />, label: "Total Population", value: "1,761,152", desc: "Ranked 272nd in India" },
    { icon: <TrendingUp className="w-6 h-6 text-emerald-600" />, label: "Population Growth", value: "12.77%", desc: "Decadal (2001-2011)" },
    { icon: <Milestone className="w-6 h-6 text-purple-600" />, label: "Population Density", value: "717 / km²", desc: "Increased from 636 in 2001" },
    { icon: <BookOpen className="w-6 h-6 text-amber-600" />, label: "Literacy Rate", value: "73.27%", desc: "Overall District Average" },
  ];

  const districtGraphicUrl = "https://cdn.s3waas.gov.in/s30336dcbab05b9d5ad24f4333c7658a0e/uploads/2018/08/2018083186.jpg";

  return (
    <section className="w-full bg-white py-16 px-6 md:px-14 border-b border-gray-200 selection:bg-blue-600 selection:text-white antialiased">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header --- */}
        <div className="border-b border-gray-100 pb-6 mb-10">
          <nav className="text-xs text-gray-400 font-extrabold uppercase tracking-widest flex gap-1.5 mb-2">
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Home</span>
            <span>/</span>
            <span className="text-gray-600">About District</span>
          </nav>
          <h3 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            About Etah District
          </h3>
          <p className="text-sm md:text-base text-gray-500 font-medium mt-2">
            Official Geographic, Economic and Demographic Analytics of the Region.
          </p>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-50/60 rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h4 className="text-base font-black text-blue-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                Overview & History
              </h4>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                Etah town serves as the key administrative headquarters of the entire district. Positioned beautifully under the <strong>Aligarh Division</strong> of Uttar Pradesh, the region maintains an influential historical background. It features a diverse social landscape heavily populated by Yadav and Rajput communities.
              </p>
              
              <div className="bg-white border border-slate-200/60 rounded-xl p-5 flex gap-4 text-sm md:text-base text-gray-700 leading-relaxed shadow-sm">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                <div>
                  <strong className="text-gray-900 block mb-1 text-base">Geographical Mapping Core</strong>
                  <span>Situated at exact coordinates of <strong>27.63°N 78.67°E</strong> with an operational baseline elevation of 170 meters.</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50/60 rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h4 className="text-base font-black text-emerald-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-emerald-600 rounded-full" />
                Agrarian Infrastructure & Yield
              </h4>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                The absolute core economic driver relies on agriculture. Strategically positioned inside the highly fertile trans-basin boundaries of the <strong>Ganga and Yamuna (Doab Interfluve)</strong>, the locality features deep alluvial soil beds.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-1">
                {['Rice Cultivation', 'Wheat Grain', 'Barley Stocks', 'Rich Tobacco', 'Maize Crops'].map((tag) => (
                  <div key={tag} className="flex items-center gap-1.5 text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 px-3.5 py-1.5 rounded-md">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50/50 rounded-xl p-6 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                    <Shirt className="w-5 h-5" />
                  </div>
                  <h5 className="font-extrabold text-gray-900 text-sm uppercase tracking-tight mb-2">Traditional Attire</h5>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    Women look elegant in vibrant Saris and functional Salwar Kameez, while men favor traditional Dhotis or tailored Kurta-Pyjamas.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50/50 rounded-xl p-6 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center mb-4">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h5 className="font-extrabold text-gray-900 text-sm uppercase tracking-tight mb-2">Cultural Festivals Hub</h5>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    The historic <strong>Padav Maidan</strong> hosts legendary Ram-Lila spectacles through Sept-Oct, shifting into massive trade exhibitions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest block mb-3">
                Official Administrative Map
              </span>
              <div className="w-full h-52 rounded-xl overflow-hidden bg-slate-100 relative shadow-inner">
                <img 
                  src={districtGraphicUrl} 
                  alt="Etah District Map Visual Framework" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md">
              <span className="text-xs uppercase font-black tracking-widest text-slate-400 block mb-5 text-center border-b border-white/10 pb-3">
                Census Dashboard Framework
              </span>
              
              <div className="space-y-4">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:bg-white/10">
                    <div className="flex items-center gap-3">
                      {stat.icon}
                      <div>
                        <span className="text-sm font-bold text-slate-200 block leading-tight">{stat.label}</span>
                        <span className="text-xs font-medium text-slate-500 block mt-0.5">{stat.desc}</span>
                      </div>
                    </div>
                    <span className="text-sm font-black text-blue-400 bg-blue-950/40 px-3 py-1.5 rounded border border-blue-900/40">{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Sex Ratio Slider Container */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex justify-between items-center text-xs md:text-sm mb-2">
                  <span className="font-bold text-slate-400">Demographic Sex Ratio</span>
                  <span className="font-extrabold text-blue-400">863 ♀ / 1000 ♂</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-full rounded-full w-[86.3%]" />
                </div>
              </div>

              <div className="mt-5 p-4 bg-white/5 rounded-xl text-center border border-white/5">
                <span className="text-xs uppercase font-black tracking-widest text-slate-400 block">Administered Area Footprint</span>
                <span className="text-lg md:text-xl font-black text-white block mt-1">2,456 Sq. Kilometers</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutDistrictSection;
