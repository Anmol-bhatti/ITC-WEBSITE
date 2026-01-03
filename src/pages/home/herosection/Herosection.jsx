import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900 font-sans">
      
      {/* 1. Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://yourimageshare.com/ib/tQSGFIynML.jpg')" 
        }}
      >
        {/* 2. Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/20 sm:to-transparent"></div>
      </div>

      {/* 3. Main Content Area */}
      {/* UPDATE: Added 'pt-24 md:pt-32' to push content down below the fixed navbar */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center pt-24 md:pt-32">
        <div className="max-w-2xl">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="text-cyan-400 text-sm font-medium tracking-wide">SMART IOT ECOSYSTEM</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Intelligent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Connectivity
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-lg">
            Seamlessly integrate smart sensors, automation, and analytics. 
            Control your environment with our next-generation futuristic dashboard.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full font-bold transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]">
              Get Started
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-sm rounded-full font-semibold transition-all">
              View Live Demo
            </button>
          </div>

          {/* Tech Specs / Footer of Hero */}
          <div className="mt-12 flex items-center gap-6 text-slate-400 text-sm font-mono border-t border-white/10 pt-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
              <span>Ultra-Low Latency</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
              <span>Secure 5G Network</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;