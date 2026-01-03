import React from 'react';
import { Link } from 'react-router-dom';
import { BsLightbulb, BsSpeaker, BsRouter } from 'react-icons/bs';
import { BiCctv, BiPlug } from 'react-icons/bi';
import { MdSensors } from 'react-icons/md';

// --- DATA: Product Categories ---
const categories = [
  {
    id: 1,
    title: "Smart Lighting",
    desc: "Bulbs, strips, and ambient control.",
    icon: <BsLightbulb size={32} />,
    path: "/shop/lighting",
    color: "from-yellow-400 to-orange-500" // Custom gradient for icon
  },
  {
    id: 2,
    title: "Security & Cameras",
    desc: "Keep an eye on what matters most.",
    icon: <BiCctv size={32} />,
    path: "/shop/security",
    color: "from-red-400 to-pink-500"
  },
  {
    id: 3,
    title: "Sensors & Hubs",
    desc: "The brain and nerves of your smart home.",
    icon: <MdSensors size={32} />,
    path: "/shop/sensors",
    color: "from-cyan-400 to-blue-500"
  },
  {
    id: 4,
    title: "Plugs & Energy",
    desc: "Monitor usage and automate power.",
    icon: <BiPlug size={32} />,
    path: "/shop/energy",
    color: "from-green-400 to-emerald-500"
  },
  {
    id: 5,
    title: "Voice Assistants",
    desc: "Hands-free control for everything.",
    icon: <BsSpeaker size={32} />,
    path: "/shop/speakers",
    color: "from-purple-400 to-indigo-500"
  },
  {
    id: 6,
    title: "Networking",
    desc: "Mesh Wi-Fi and Zigbee gateways.",
    icon: <BsRouter size={32} />,
    path: "/shop/networking",
    color: "from-slate-200 to-slate-400"
  }
];

const ShopByCategory = () => {
  return (
    <section className="py-40 bg-slate-950 relative overflow-hidden">
      
      {/* Background Decor (Optional Glows) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Shop By <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Category</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Everything you need to build a fully automated ecosystem, organized for your convenience.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={cat.path}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:bg-slate-800/50 hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Hover Gradient Border Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="flex items-start justify-between mb-8">
                {/* Icon Box */}
                <div className={`p-4 rounded-xl bg-gradient-to-br ${cat.color} bg-opacity-10 text-white shadow-lg shadow-white/5 group-hover:scale-110 transition-transform duration-300`}>
                  {/* We clone the icon to add the text-white class explicitly if needed, but the wrapper handles it */}
                  <div className="text-slate-900 mix-blend-screen">
                     {cat.icon}
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-500 group-hover:border-cyan-500 group-hover:text-cyan-400 transition-colors">
                  <svg className="w-4 h-4 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
              </div>

              {/* Text Content */}
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            </Link>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-cyan-600 hover:border-cyan-600 transition-all duration-300 font-semibold group">
            View All Products
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ShopByCategory;