import React from 'react'
import { FaShoppingCart, FaStar, FaBolt, FaWifi, FaBatteryFull } from 'react-icons/fa'
import { MdSensors } from 'react-icons/md'

const bestSellers = [
  {
    id: 1,
    name: "Walkie Talkie 2-Way Radio",
    desc: "16 Channel Rechargeable Handheld Transceiver with Flashlight & Low Battery Alarm",
    salePrice: "₹1,999",
    regPrice: "₹3,500",
    discount: "43% OFF",
    image: "https://images.unsplash.com/photo-1620401526435-0816821d3f95?q=80&w=600&auto=format&fit=crop",
    rating: 5,
    features: [<FaBatteryFull />, "Long Range", "Rechargeable"]
  },
  {
    id: 2,
    name: "Waterproof Outdoor Power Socket",
    desc: "6/16Amp Switch Socket with Lockable Cover & Dual Outlets, Wi-Fi Socket",
    salePrice: "₹1,269",
    regPrice: "₹2,600",
    discount: "52% OFF",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=600&auto=format&fit=crop",
    rating: 4,
    features: [<FaWifi />, "IP66 Rated", "Smart Control"]
  },
  {
    id: 3,
    name: "Over/Under Voltage Protection",
    desc: "Single Phase Din-Rail Mounted with Auto Reconnect & LED Display (220V 63A)",
    salePrice: "₹1,349",
    regPrice: "₹3,500",
    discount: "62% OFF",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=600&auto=format&fit=crop",
    rating: 5,
    features: [<FaBolt />, "Auto Reconnect", "LED Display"]
  },
  {
    id: 4,
    name: "Submersible Water Pump",
    desc: "Pure Copper Winding Motor, High Lift up to 3.5m with Thermal Protection",
    salePrice: "₹1,499",
    regPrice: "₹1,800",
    discount: "17% OFF",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    rating: 4,
    features: [<MdSensors />, "Pure Copper", "Thermal Protect"]
  }
]

const BestSellers = () => {
  return (
    <section className="bg-slate-950 py-24 relative overflow-hidden font-sans">
      
      {/* Hexagon Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section Header - Kept the same for consistency */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-mono text-[10px] font-bold tracking-widest uppercase mb-3 animate-pulse">
            <FaBolt /> Flash Deals
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-500">Sellers</span>
          </h2>
        </div>

        {/* New Card Style Grid */}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item) => (
            <div key={item.id} className="group relative bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-4 border border-white/5 transition-all duration-500 hover:border-cyan-500/30 hover:shadow-[0_0_50px_-10px_rgba(6,182,212,0.2)] hover:-translate-y-2">
              
              {/* 1. Image Area & Floating Badges */}
              <div className="relative h-48 rounded-[1.5rem] overflow-hidden mb-4 bg-slate-800">
                {/* Discount Chip */}
                <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full z-20 shadow-lg font-mono tracking-wider">
                  {item.discount}
                </div>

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

export default BestSellers