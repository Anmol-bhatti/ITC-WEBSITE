import React from 'react';
import { Link } from 'react-router-dom';

// --- PART 1: THE CONTENT DATA ---
const featuredPost = {
  id: 1,
  title: "Zigbee vs. Z-Wave vs. Wi-Fi: Which Protocol is Right for Your Smart Home?",
  category: "Technical Guides",
  date: "Dec 10, 2025",
  summary: "Confused by the connectivity acronyms? We break down power consumption, range, and mesh network capabilities to help you choose the stable ecosystem for your needs.",
  image: "https://yourimageshare.com/ib/WfNCsiTrGf.png", 
  readTime: "5 Min Read"
};

const recentPosts = [
  {
    id: 2,
    title: "The Ultimate Starter Kit: 5 Devices to Automate Your Life Under $100",
    category: "Getting Started",
    date: "Dec 08, 2025",
    summary: "You don't need a fortune to get smart. Discover the essential smart plugs, bulbs, and sensors.",
    readTime: "4 Min Read"
  },
  {
    id: 3,
    title: "Is Your Smart Home Secure? 7 Steps to Lock Down Your IoT Network",
    category: "Security & Privacy",
    date: "Dec 05, 2025",
    summary: "From changing default passwords to setting up a guest network, learn the critical security best practices.",
    readTime: "6 Min Read"
  },
  {
    id: 4,
    title: "Smart Offices: How IoT Sensors Reduce Energy Bills by 30%",
    category: "Business Solutions",
    date: "Nov 28, 2025",
    summary: "Explore how motion detectors and automated climate control are revolutionizing workspace efficiency.",
    readTime: "7 Min Read"
  }
];

// --- PART 2: THE COMPONENT ---
const BlogSection = () => {
  return (
    // 1. Changed Main Background to bg-slate-950 (Dark)
    <section className="py-40 bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* 2. Changed Text Colors to White/Light */}
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Latest from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">IoT Lab</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            News, guides, and technical deep-dives into the world of connected devices.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Featured Post Column */}
          <div className="lg:col-span-2">
            {/* 3. Card Style: Dark bg, light border */}
            <div className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] group h-full flex flex-col">
              
              <div className="relative h-64 overflow-hidden">
                 {/* Image Overlay */}
                 <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300"></div>
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs font-bold text-cyan-400 mb-4 uppercase tracking-wider">
                  <span>{featuredPost.category}</span>
                  <span className="text-slate-600">•</span>
                  <span>{featuredPost.date}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-cyan-400 transition-colors">
                  <Link to={`/blog/${featuredPost.id}`}>
                    {featuredPost.title}
                  </Link>
                </h3>
                
                <p className="text-slate-400 mb-6 leading-relaxed flex-1">
                  {featuredPost.summary}
                </p>
                
                <Link 
                  to={`/blog/${featuredPost.id}`} 
                  className="inline-flex items-center font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  Read Full Article 
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Posts Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4">More Updates</h3>
            
            {recentPosts.map((post) => (
              // 4. Small Cards: Dark bg
              <div key={post.id} className="bg-slate-900 p-5 rounded-xl border border-white/5 hover:border-white/20 transition-all hover:translate-x-1 group">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-medium text-cyan-400">{post.category}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h4 className="text-lg font-bold text-slate-200 mb-2 leading-tight group-hover:text-cyan-400 transition-colors">
                  <Link to={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h4>
                <p className="text-sm text-slate-500 line-clamp-2">
                  {post.summary}
                </p>
              </div>
            ))}

            {/* Newsletter Mini-Widget */}
            {/* Made this slightly lighter than bg to stand out */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 p-6 rounded-xl mt-auto">
              <h4 className="font-bold text-white text-lg mb-2">Join the Revolution</h4>
              <p className="text-sm text-slate-400 mb-4">Get firmware updates and discounts.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded text-slate-200 text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder-slate-600"
                />
                <button className="px-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded transition-colors">
                   →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogSection;