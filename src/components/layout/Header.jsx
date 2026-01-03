import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaWhatsapp, FaFacebookF, FaPinterestP } from 'react-icons/fa6'
import { BsTwitter } from 'react-icons/bs'
import { CiMail } from 'react-icons/ci'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

// NOTE: You don't need to import the component (blog) here. 
// You only need to link to the route string defined in your App.jsx.

export default function TopHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Centralized Navigation Data
  const navLinks = [
    { name: 'Shop By Product', path: '/shop' },
    { name: 'Academy', path: 'https://www.itcindia.org/iot/' }, // Note: External links usually use <a> tags, but if this is internal, keep Link
    { name: 'Blog', path: '/blog' }, // <--- CHANGED: Updated to '/blogs' to match your Blogs.jsx
    { name: 'On Demand Services', path: '/services' },
    { name : 'Contact US' , path:'/contact'}
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    // WRAPPER
    <div className={`fixed top-0 left-0 w-full z-50 font-sans text-slate-200 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 shadow-lg backdrop-blur-md' : 'bg-transparent'}`}>

      {/* 1. TOP SLIM BAR */}
      <div className={`bg-slate-950/50 border-b border-white/5 text-xs font-mono transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100 py-2'}`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a href="https://wa.me" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <FaWhatsapp size={14} />
              </a>
              <a href="https://facebook.com" className="text-slate-400 hover:text-cyan-400 transition-colors hidden sm:inline-flex">
                <FaFacebookF size={14} />
              </a>
              <a href="https://pinterest.com" className="text-slate-400 hover:text-cyan-400 transition-colors hidden sm:inline-flex">
                <FaPinterestP size={14} />
              </a>
              <a href="https://twitter.com" className="text-slate-400 hover:text-cyan-400 transition-colors hidden sm:inline-flex">
                <BsTwitter size={14} />
              </a>
              <div className="w-px h-3 bg-white/20 hidden sm:block"></div>
              <a href="mailto:info@iotsmart.com" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                <CiMail size={16} />
                <span className="hidden sm:inline">info@iotsmart.com</span>
              </a>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-4">
              <p className="hidden sm:block text-slate-500 tracking-wide">
                <span className="text-cyan-500/80">●</span> SYSTEM ONLINE
              </p>
              <Link to="/support" className="hover:text-cyan-400 transition-colors decoration-cyan-500/50 underline-offset-4 hover:underline">
                Support Station
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <nav className={`border-b border-white/5 transition-all duration-300 ${scrolled ? 'bg-transparent' : 'bg-slate-900/30 backdrop-blur-sm'}`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">

            {/* Brand / Logo */}
            <Link to="/" className="text-2xl font-bold tracking-tighter">
              <span className="text-white">IOT</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                SmartDevices
              </span>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    target={item.name === 'Academy' ? '_blank' : '_self'} // Optional: opens Academy in new tab if external
                    className="relative text-sm font-medium text-slate-300 hover:text-white transition-colors duration-300 group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link to="/login" className="px-5 py-2 text-sm font-bold text-white bg-white/5 border border-white/10 rounded-full hover:bg-cyan-500 hover:border-cyan-500 transition-all duration-300">
                Signup
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-slate-300 hover:text-cyan-400 transition-colors"
              >
                {menuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* 3. MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-950 ${menuOpen ? 'max-h-96 opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'}`}
        >
          <ul className="flex flex-col">
            {navLinks.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="block px-6 py-4 text-slate-300 hover:text-cyan-400 hover:bg-white/5 border-b border-white/5 font-medium transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  )
}