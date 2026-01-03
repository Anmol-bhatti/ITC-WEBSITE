import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const biometrics = [

]

const Biometrics = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Biometric Systems</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        Secure human identification technologies for intelligent and connected IoT applications
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {biometrics.map((item) => (
                        <div key={item.id} className="group relative bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-4 border border-white/5 transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_50px_-10px_rgba(6,182,212,0.2)] hover:-translate-y-2">

                            {/* 1. Image Area & Floating Badges */}
                            <div className="relative h-48 rounded-[1.5rem] overflow-hidden mb-4 bg-slate-800">

                                {/* Rating Chip */}
                                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-yellow-400 text-xs px-3 py-1.5 rounded-full z-20 flex items-center gap-1">
                                    <FaStar /> {item.rating}.0
                                </div>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                                />
                            </div>

                            {/* 2. Content */}
                            <div className="px-2">
                                <h3 className="text-base font-bold text-white leading-tight mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors">
                                    {item.name}
                                </h3>

                                {/* Tech Features (New addition for premium look) */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {item.features.map((feature, idx) => (
                                        <span key={idx} className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-800/50 px-2 py-1 rounded-md font-mono uppercase border border-white/5">
                                            {typeof feature === 'string' ? feature : <span className="text-cyan-500">{feature}</span>}
                                        </span>
                                    ))}
                                </div>

                                {/* Price Row */}
                                <div className="flex items-end gap-3 mb-4">
                                    <span className="text-2xl font-black text-white tracking-tight">
                                        {item.salePrice}
                                    </span>
                                    <span className="text-sm text-slate-500 line-through font-mono mb-1">
                                        {item.regPrice}
                                    </span>
                                </div>
                            </div>

                            {/* 3. Add to Cart Button (Full Width Glow) */}
                            <button className="w-full bg-slate-800 hover:bg-cyan-500 text-cyan-400 hover:text-white py-3 rounded-xl flex items-center justify-center gap-2 font-bold transition-all duration-300 group/btn overflow-hidden relative border border-cyan-500/20 hover:border-transparent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                                <span className="relative z-10 flex items-center gap-2">
                                    <FaShoppingCart /> Add to Cart
                                </span>
                            </button>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Biometrics