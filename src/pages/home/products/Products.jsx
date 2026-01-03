import React from 'react'
import { FaMicrochip, FaWifi, FaIndustry, FaFingerprint } from 'react-icons/fa6'
import { MdSmartDisplay, MdSensors } from 'react-icons/md'
import { Link } from 'react-router-dom'

const categories = [
    { id: 1, name: "Smart Sensors", icon: <MdSensors />, count: "24 Items", path: '/sensors' },
    { id: 2, name: "Microcontrollers", icon: <FaMicrochip />, count: "18 Items", path: '/microcontrollers' },
    { id: 3, name: "Connectivity Modules", icon: <FaWifi />, count: "12 Items", path: '/connectivity' },
    { id: 4, name: "Industrial IoT", icon: <FaIndustry />, count: "8 Items", path: '/industrial' },
    { id: 5, name: "Smart Displays", icon: <MdSmartDisplay />, count: "15 Items", path: '/displays' },
    { id: 6, name: "Biometrics", icon: <FaFingerprint />, count: "7 Items", path: '/biometrics' },
]

const Products = () => {
    return (
        <section className="bg-slate-950 py-20 relative overflow-hidden">

            {/* Ambient Background Glow (Optional) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Title */}
                <div className="text-center mb-16">
                    <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold tracking-widest uppercase mb-3 animate-pulse">
                        ● On Sale
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-white">
                        Products By <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Category</span>
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            to={cat.path}
                            className="group bg-slate-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-300 cursor-pointer hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(6,182,212,0.2)]"
                        >
                            {/* Icon Circle */}
                            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-2xl text-slate-400 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                                {cat.icon}
                            </div>

                            {/* Text Info */}
                            <div className="text-center">
                                <h3 className="text-white font-semibold text-sm md:text-base group-hover:text-cyan-400 transition-colors">
                                    {cat.name}
                                </h3>
                                <p className="text-xs text-slate-500 mt-1 font-mono">
                                    {cat.count}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Products