import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const displays = [
    {
        id: 1,
        name: "16x2 LCD Display",
        desc: "Alphanumeric LCD display used for basic text output in embedded systems.",
        salePrice: "₹180-₹300",
        regPrice: "₹150-₹180",
        image: "src/assets/products_images/16x2.png",
        rating: 4,
        features: [
            "Display: 16 columns x 2 rows",
            "Character-based display",
            "Operating Voltage: 5V",
            "Parallel interface",
            "Low power consumption",
            "Applications: IoT devices, status display"
        ]
    },
    {
        id: 2,
        name: "20x4 LCD Display",
        desc: "Large alphanumeric LCD display capable of showing more information.",
        salePrice: "₹320-₹500",
        regPrice: "₹280-₹320",
        image: "src/assets/products_images/20x4.png",
        rating: 4,
        features: [
            "Display: 20 columns x 4 rows",
            "Clear text visibility",
            "Operating Voltage: 5V",
            "Parallel interface",
            "Robust design",
            "Applications: Industrial panels, monitoring systems"
        ]
    },
    {
        id: 3,
        name: "I2C LCD Display",
        desc: "LCD display with I2C interface to reduce wiring complexity.",
        salePrice: "₹250-₹400",
        regPrice: "₹220-₹250",
        image: "src/assets/products_images/I2C LCD.png",
        rating: 4,
        features: [
            "I2C communication",
            "Reduced pin usage",
            "16x2 / 20x4 compatibility",
            "Operating Voltage: 5V",
            "Easy integration",
            "Applications: Compact IoT systems"
        ]
    },
    {
        id: 4,
        name: "0.96″ OLED Display",
        desc: "Small OLED display offering high contrast and low power consumption.",
        salePrice: "₹350-₹550",
        regPrice: "₹300-₹350",
        image: "src/assets/products_images/0.96 OLED.png",
        rating: 5,
        features: [
            "Display Size: 0.96 inch",
            "Resolution: 128x64",
            "I2C/SPI interface",
            "High contrast display",
            "Low power usage",
            "Applications: Wearables, IoT dashboards"
        ]
    },
    {
        id: 5,
        name: "1.3″ OLED Display",
        desc: "Medium-sized OLED display for clear graphical output.",
        salePrice: "₹550-₹750",
        regPrice: "₹500-₹550",
        image: "src/assets/products_images/1.3 OLED.png",
        rating: 5,
        features: [
            "Display Size: 1.3 inch",
            "High resolution graphics",
            "I2C/SPI support",
            "Wide viewing angle",
            "Low power consumption",
            "Applications: Smart devices, instrumentation, wearable electronics"
        ]
    },
    {
        id: 6,
        name: "1.5″ I2C OLED Display",
        desc: "Graphical OLED display with I2C interface for embedded applications.",
        salePrice: "₹750-₹950",
        regPrice: "₹650-₹750",
        image: "src/assets/products_images/1.5 I2C OLED.png",
        rating: 5,
        features: [
            "Display Size: 1.5 inch",
            "I2C communication",
            "Low power operation",
            "Compact design",
            "Sharp graphical output",
            "Applications: IoT control panels, portable embedded devices"
        ]
    },
    {
        id: 7,
        name: "2.4″ TFT Display",
        desc: "Color TFT display used for graphical user interfaces.",
        salePrice: "₹950-₹1400",
        regPrice: "₹850-₹950",
        image: "src/assets/products_images/2.4 TFT.png",
        rating: 4,
        features: [
            "Display Size: 2.4 inch",
            "Color TFT LCD",
            "SPI/Parallel interface",
            "Good color depth",
            "Fast response time",
            "Applications: GUI-based IoT devices, portable embedded interfaces"
        ]
    },
    {
        id: 8,
        name: "3.5″ TFT Touch Display",
        desc: "Large touchscreen display for interactive embedded applications.",
        salePrice: "₹2200-₹3200",
        regPrice: "₹1900-₹2200",
        image: "src/assets/products_images/3.5 TFT Touch Display.png",
        rating: 5,
        features: [
            "Display Size: 3.5 inch",
            "High resolution color display",
            "SPI/Parallel interface",
            "Touchscreen support",
            "Interactive UI capability",
            "Applications: HMIs, industrial panels"
        ]
    },
    {
        id: 9,
        name: "MAX7219 8x8 LED Matrix",
        desc: "LED matrix module for numeric and graphical display output.",
        salePrice: "₹350-₹550",
        regPrice: "₹300-₹350",
        image: "src/assets/products_images/MAX7219 8x8 LED Matrix.png",
        rating: 4,
        features: [
            "8x8 LED matrix",
            "MAX7219 driver IC",
            "SPI interface",
            "Brightness control",
            "Daisy-chain support",
            "Applications: Scoreboards, indicators"
        ]
    },
    {
        id: 10,
        name: "WS2812 RGB LED Strip",
        desc: "Individually addressable RGB LED strip for dynamic lighting effects.",
        salePrice: "₹400-₹800",
        regPrice: "₹350-₹400",
        image: "src/assets/products_images/WS2812 RGB LED Strip.png",
        rating: 5,
        features: [
            "Individually addressable LEDs",
            "RGB color control",
            "Single-wire communication",
            "Flexible strip design",
            "High brightness",
            "Applications: Smart lighting, visual indicators"
        ]
    },
    {
        id: 11,
        name: "2.9″ eInk Display",
        desc: "Low-power electronic paper display with excellent readability.",
        salePrice: "₹1800-₹2600",
        regPrice: "₹1600-₹1800",
        image: "src/assets/products_images/2.9 eInk Display.png",
        rating: 5,
        features: [
            "Display Size: 2.9 inch",
            "E-paper technology",
            "Ultra-low power usage",
            "High sunlight readability",
            "SPI interface",
            "Applications: Smart labels, dashboards"
        ]
    },
    {
        id: 12,
        name: "Buzzer Module",
        desc: "Simple sound output device used for alerts and notifications.",
        salePrice: "₹40-₹80",
        regPrice: "₹30-₹40",
        image: "src/assets/products_images/Buzzer.png",
        rating: 4,
        features: [
            "Active/Passive buzzer",
            "Operating Voltage: 3.3V-5V",
            "Low power usage",
            "Simple control",
            "Compact size",
            "Applications: Alerts, alarms"
        ]
    },
    {
        id: 13,
        name: "DFPlayer Mini MP3 Module",
        desc: "Standalone MP3 module for audio playback in embedded systems.",
        salePrice: "₹250-₹450",
        regPrice: "₹220-₹250",
        image: "src/assets/products_images/DFPlayer Mini MP3 Module.png",
        rating: 4,
        features: [
            "MP3/WAV audio playback",
            "MicroSD card support",
            "UART control",
            "Built-in amplifier",
            "Low power consumption",
            "Applications: Voice alerts, announcements"
        ]
    },
    {
        id: 14,
        name: "PAM8403 Audio Amplifier",
        desc: "Compact audio amplifier module for driving speakers.",
        salePrice: "₹120-₹200",
        regPrice: "₹100-₹120",
        image: "src/assets/products_images/PAM8403 Audio Amp.png",
        rating: 4,
        features: [
            "3W + 3W stereo output",
            "Class-D amplifier",
            "High efficiency",
            "Low heat generation",
            "Small form factor",
            "Applications: Embedded audio systems"
        ]
    }
]

const Display = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Smart Displays</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        Intelligent visual interfaces for real-time monitoring and interactive IoT systems
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {displays.map((item) => (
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

export default Display