import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const microcontrollers = [
    {
        id: 1,
        name: "Arduino Nano",
        desc: "Compact and breadboard-friendly microcontroller board based on ATmega328P.",
        salePrice: "₹350-₹500",
        regPrice: "₹250-₹350",
        image: "src/assets/products_images/Arduino Nano.png",
        rating: 4,
        features: [
            "Microcontroller: ATmega328P",
            "Operating Voltage: 5V",
            "Clock Speed: 16 MHz",
            "Flash Memory: 32 KB",
            "USB Interface: Mini USB",
            "Applications: Wearables, IoT nodes, embedded projects"
        ]
    },
    {
        id: 2,
        name: "Jetson Nano",
        desc: "AI-focused development board designed for edge computing and machine learning.",
        salePrice: "₹9500-₹12500",
        regPrice: "₹8500-₹9500",
        image: "src/assets/products_images/Jetson Nano.png",
        rating: 5,
        features: [
            "Quad-core ARM processor",
            "128-core NVIDIA GPU",
            "Supports AI and ML frameworks",
            "High-performance edge computing",
            "Low power consumption",
            "Applications: AI, robotics, computer vision"
        ]
    },
    {
        id: 3,
        name: "Arduino Due",
        desc: "High-performance microcontroller board based on ARM Cortex-M3.",
        salePrice: "₹4200-₹5200",
        regPrice: "₹3500-₹4200",
        image: "src/assets/products_images/Arduino Due.png",
        rating: 4,
        features: [
            "Microcontroller: ATSAM3X8E (ARM Cortex-M3)",
            "Operating Voltage: 3.3V",
            "Clock Speed: 84 MHz",
            "Flash Memory: 512 KB",
            "High-speed processing capability",
            "Applications: Advanced robotics, industrial control"
        ]
    },
    {
        id: 4,
        name: "ESP32-WROOM-32",
        desc: "Powerful Wi-Fi and Bluetooth enabled microcontroller module for IoT applications.",
        salePrice: "₹450-₹650",
        regPrice: "₹350-₹450",
        image: "src/assets/products_images/ESP32-WROOM-32.png",
        rating: 5,
        features: [
            "Dual-core processor",
            "Wi-Fi + Bluetooth connectivity",
            "Operating Voltage: 3.3V",
            "Low power consumption",
            "Clock Speed: up to 240 MHz",
            "Applications: Smart home, IoT, automation"
        ]
    },
    {
        id: 5,
        name: "Arduino Leonardo",
        desc: "Development board with built-in USB communication based on ATmega32U4.",
        salePrice: "₹900-₹1200",
        regPrice: "₹700-₹900",
        image: "src/assets/products_images/Arduino Leonardo.png",
        rating: 4,
        features: [
            "Microcontroller: ATmega32U4",
            "Operating Voltage: 5V",
            "Built-in USB support",
            "Clock Speed: 16 MHz",
            "Flash Memory: 32 KB",
            "Applications: USB devices, HID projects, automation"
        ]
    },
    {
        id: 6,
        name: "ESP8266 NodeMCU V3",
        desc: "Popular Wi-Fi enabled development board for low-cost IoT solutions.",
        salePrice: "₹300-₹450",
        regPrice: "₹220-₹300",
        image: "src/assets/products_images/ESP8266 NodeMCU V3.png",
        rating: 4,
        features: [
            "Wi-Fi enabled SoC",
            "Operating Voltage: 3.3V",
            "Flash Memory: 4 MB",
            "USB-to-Serial support",
            "Low power consumption",
            "Applications: IoT prototypes, smart switches"
        ]
    },
    {
        id: 7,
        name: "Raspberry Pi 3B+",
        desc: "Single-board computer with built-in Wi-Fi and Bluetooth for embedded applications.",
        salePrice: "₹3200-₹4200",
        regPrice: "₹2800-₹3200",
        image: "src/assets/products_images/Raspberry Pi 3B+.png",
        rating: 5,
        features: [
            "Quad-core ARM Cortex-A53",
            "1 GB RAM",
            "Built-in Wi-Fi and Bluetooth",
            "HDMI display support",
            "Runs Linux OS",
            "Applications: IoT gateways, media centers, automation"
        ]
    },
    {
        id: 8,
        name: "Raspberry Pi 5 (4GB/8GB)",
        desc: "Latest high-performance single-board computer for advanced computing tasks.",
        salePrice: "₹5200-₹8200",
        regPrice: "₹4800-₹7500",
        image: "src/assets/products_images/Raspberry Pi 5.png",
        rating: 5,
        features: [
            "Quad-core ARM processor",
            "RAM options: 4GB / 8GB",
            "Dual HDMI output",
            "High-speed USB and Ethernet",
            "Improved performance and graphics",
            "Applications: AI, robotics, advanced IoT"
        ]
    },
    {
        id: 9,
        name: "Raspberry Pi Compute Module 4",
        desc: "Compact compute module designed for industrial and embedded applications.",
        salePrice: "₹3500-₹5500",
        regPrice: "₹3000-₹3500",
        image: "src/assets/products_images/Compute Module 4.png",
        rating: 4,
        features: [
            "Industrial-grade form factor",
            "Multiple RAM and storage variants",
            "High-speed interfaces",
            "Low power consumption",
            "Designed for custom carrier boards",
            "Applications: Industrial IoT, embedded systems"
        ]
    },
    {
        id: 10,
        name: "STM32 Nucleo Board",
        desc: "Development board based on STM32 ARM Cortex microcontrollers.",
        salePrice: "₹1500-₹2200",
        regPrice: "₹1200-₹1500",
        image: "src/assets/products_images/STM32 Nucleo Board.png",
        rating: 4,
        features: [
            "ARM Cortex-M based MCU",
            "On-board ST-Link debugger",
            "Operating Voltage: 3.3V",
            "Low power design",
            "Arduino-compatible headers",
            "Applications: Industrial control, embedded development"
        ]
    },
    {
        id: 11,
        name: "ESP32-CAM",
        desc: "Low-cost ESP32-based development board with integrated camera module.",
        salePrice: "₹550-₹750",
        regPrice: "₹450-₹550",
        image: "src/assets/products_images/ESP32-CAM.png",
        rating: 4,
        features: [
            "Built-in OV2640 camera",
            "Wi-Fi + Bluetooth support",
            "Operating Voltage: 3.3V",
            "Compact form factor",
            "Supports image capture and streaming",
            "Applications: Surveillance, face recognition, IoT cameras"
        ]
    },
    {
        id: 12,
        name: "PIC16F877A Dev Board",
        desc: "Popular PIC microcontroller development board for embedded learning.",
        salePrice: "₹900-₹1200",
        regPrice: "₹700-₹900",
        image: "src/assets/products_images/PIC16F877A Dev Board.png",
        rating: 4,
        features: [
            "Microcontroller: PIC16F877A",
            "Operating Voltage: 5V",
            "Multiple I/O pins",
            "EEPROM and ADC support",
            "Easy programming interface",
            "Applications: Embedded learning, automation"
        ]
    },
    {
        id: 13,
        name: "ATmega32 Dev Board",
        desc: "AVR-based development board suitable for beginners and professionals.",
        salePrice: "₹800-₹1100",
        regPrice: "₹600-₹800",
        image: "src/assets/products_images/ATmega32 Dev Board.png",
        rating: 4,
        features: [
            "Microcontroller: ATmega32",
            "Operating Voltage: 5V",
            "32 KB Flash memory",
            "Easy to program",
            "Multiple communication interfaces",
            "Applications: Embedded systems, training kits"
        ]
    },
    {
        id: 14,
        name: "BeagleBone Black",
        desc: "Open-source single-board computer designed for embedded Linux applications.",
        salePrice: "₹4500-₹6000",
        regPrice: "₹4000-₹4500",
        image: "src/assets/products_images/BeagleBone Black.png",
        rating: 4,
        features: [
            "ARM Cortex-A8 processor",
            "512 MB RAM",
            "Linux OS support",
            "High I/O capability",
            "On-board eMMC storage",
            "Applications: Industrial automation, IoT gateways"
        ]
    },
    {
        id: 15,
        name: "STM32 Discovery Kit",
        desc: "Feature-rich development kit for STM32 microcontroller exploration.",
        salePrice: "₹2500-₹3500",
        regPrice: "₹2200-₹2500",
        image: "src/assets/products_images/STM32 Discovery Kit.png",
        rating: 4,
        features: [
            "Integrated display and sensors",
            "ARM Cortex-M MCU",
            "On-board debugger",
            "Multiple peripherals",
            "Advanced debugging support",
            "Applications: Learning, R&D, prototyping"
        ]
    },
    {
        id: 16,
        name: "Teensy 4.1",
        desc: "Ultra-fast microcontroller development board for high-performance embedded projects.",
        salePrice: "₹2800-₹3800",
        regPrice: "₹2400-₹2800",
        image: "src/assets/products_images/Teensy 4.1.png",
        rating: 5,
        features: [
            "ARM Cortex-M7 processor",
            "Clock Speed: up to 600 MHz",
            "High-speed I/O",
            "Compact form factor",
            "USB high-speed support",
            "Applications: Audio processing, real-time control"
        ]
    }
];

const Microcontrollers = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Microcontrollers & Development Boards</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                       Microcontrollers and Computing Boards for Smart and Connected Devices in IoT Systems
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {microcontrollers.map((item) => (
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

export default Microcontrollers