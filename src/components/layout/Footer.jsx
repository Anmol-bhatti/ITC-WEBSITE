import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaPinterestP, FaWhatsapp } from 'react-icons/fa6'
import { BsTwitter } from "react-icons/bs";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10 relative overflow-hidden font-sans">
      
      {/* Optional: Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-10 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">

          {/* 1. Brand / Intro */}
          <div className="space-y-4">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold tracking-tighter inline-block">
              <span className="text-white">IOT</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                SmartDevices
              </span>
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering the future with high-quality electronic components and IoT solutions. 
              Building the bridge between hardware and intelligence.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <FaFacebookF size={14} />, href: "#" },
                { icon: <BsTwitter size={14} />, href: "#" },
                { icon: <FaPinterestP size={14} />, href: "#" },
                { icon: <FaWhatsapp size={14} />, href: "#" },
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="w-8 h-8 flex items-center justify-center rounded bg-slate-900 border border-white/10 hover:border-cyan-500 hover:bg-cyan-500 hover:text-white transition-all duration-300 group"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 2. Shop Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-cyan-500 rounded-full"></span>
              Shop
            </h3>
            <ul className="space-y-3 text-sm">
              {['Shop By Product', 'Electronic Components', 'Development Boards', 'On Demand Services'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-slate-400 hover:text-cyan-400 transition-all duration-300 hover:pl-2 flex items-center gap-2">
                    <span className="opacity-0 hover:opacity-100 transition-opacity">›</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Resources Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              {['Academy', 'Documentation', 'Blog & News', 'Technical Support'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-slate-400 hover:text-purple-400 transition-all duration-300 hover:pl-2 flex items-center gap-2">
                    <span className="opacity-0 hover:opacity-100 transition-opacity">›</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-slate-500 rounded-full"></span>
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <HiMail className="text-cyan-400 mt-1" size={18} />
                <span className="text-slate-400">info@iotsmartdevices.com</span>
              </li>
              <li className="flex items-start gap-3">
                <HiPhone className="text-cyan-400 mt-1" size={18} />
                <span className="text-slate-400">+1 (234) 567-890</span>
              </li>
              <li className="flex items-start gap-3">
                <HiLocationMarker className="text-cyan-400 mt-1" size={18} />
                <span className="text-slate-400">
                  123 Tech Park, Innovation St,<br />
                  Silicon Valley, CA
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} IOT SmartDevices. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <span className="text-xs text-slate-500 hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="text-xs text-slate-500 hover:text-white cursor-pointer">Terms of Service</span>
            
            {/* System Status Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase">All Systems Normal</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}