import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const industrial = [
    {
        id: 1,
        name: "Obstacle Avoidance Robot Kit",
        desc: "Beginner-level robot kit designed to detect and avoid obstacles using sensors.",
        salePrice: "₹1800-₹2500",
        regPrice: "₹1500-₹1800",
        image: "src/assets/products_images/Obstacle Avoidance.png",
        rating: 4,
        features: [
            "IR / Ultrasonic obstacle detection",
            "Microcontroller-based control",
            "Easy to assemble kit",
            "Beginner friendly",
            "Real-time obstacle avoidance",
            "Applications: Learning robotics, automation basics"
        ]
    },
    {
        id: 2,
        name: "Bluetooth Robot Kit",
        desc: "Wireless controlled robot kit using Bluetooth connectivity.",
        salePrice: "₹2200-₹3000",
        regPrice: "₹1800-₹2200",
        image: "src/assets/products_images/Bluetooth Robot Kit.png",
        rating: 4,
        features: [
            "Bluetooth-based control",
            "Smartphone compatibility",
            "Motor driver integrated",
            "Rechargeable battery support",
            "Easy programming",
            "Applications: Wireless robotics, DIY projects"
        ]
    },
    {
        id: 3,
        name: "L298N Motor Driver",
        desc: "Dual H-bridge motor driver for DC and stepper motors.",
        salePrice: "₹180-₹300",
        regPrice: "₹150-₹180",
        image: "src/assets/products_images/L298N.png",
        rating: 4,
        features: [
            "Dual motor control",
            "Supports DC and stepper motors",
            "Operating Voltage: up to 35V",
            "High current handling",
            "Easy interfacing",
            "Applications: Robotics, automation"
        ]
    },
    {
        id: 4,
        name: "Metal Chassis Robot Platform",
        desc: "Durable metal chassis designed for advanced robotic builds.",
        salePrice: "₹3000-₹4200",
        regPrice: "₹2600-₹3000",
        image: "src/assets/products_images/Metal Chassis.png",
        rating: 4,
        features: [
            "Strong metal body",
            "High load-bearing capacity",
            "Multiple mounting slots",
            "Compatible with motors and sensors",
            "Long-lasting durability",
            "Applications: Advanced robotics, industrial prototypes"
        ]
    },
    {
        id: 5,
        name: "4-Wheel Robot Kit",
        desc: "Intermediate-level robotic platform with four-wheel drive system.",
        salePrice: "₹2800-₹3800",
        regPrice: "₹2400-₹2800",
        image: "src/assets/products_images/4-Wheel Robot Kitt.png",
        rating: 4,
        features: [
            "4-wheel drive mechanism",
            "High torque motors",
            "Stable chassis design",
            "Expandable platform",
            "Supports sensors and cameras",
            "Applications: Mobile robotics, research projects"
        ]
    },
    {
        id: 6,
        name: "Smart Car Robot Kit",
        desc: "Intermediate smart car kit supporting multiple control modes.",
        salePrice: "₹3500-₹4800",
        regPrice: "₹3000-₹3500",
        image: "src/assets/products_images/Smart Car Kit.png",
        rating: 5,
        features: [
            "Supports Bluetooth / Wi-Fi control",
            "Expandable sensor support",
            "Microcontroller based",
            "Smart navigation features",
            "Modular design",
            "Applications: Smart robotics, IoT-based vehicles"
        ]
    },
    {
        id: 7,
        name: "AGV Robot Kit",
        desc: "Advanced automated guided vehicle kit for industrial automation.",
        salePrice: "₹8500-₹12000",
        regPrice: "₹7500-₹8500",
        image: "src/assets/products_images/AGV Kit.png",
        rating: 5,
        features: [
            "Autonomous navigation",
            "High load handling",
            "Sensor-based guidance",
            "Industrial-grade design",
            "Expandable control system",
            "Applications: Smart factories, warehouses"
        ]
    },
    {
        id: 8,
        name: "Wi-Fi Controlled Robot",
        desc: "Advanced robot platform controlled via Wi-Fi network.",
        salePrice: "₹4500-₹6200",
        regPrice: "₹4000-₹4500",
        image: "src/assets/products_images/Wi-Fi Controlled Robot.png",
        rating: 5,
        features: [
            "Wi-Fi connectivity",
            "Remote control via web/app",
            "Real-time data transmission",
            "Camera support",
            "IoT integration",
            "Applications: Remote monitoring, robotics"
        ]
    },
    {
        id: 9,
        name: "Pick and Place Robot",
        desc: "Robotic system designed for automated pick and place operations.",
        salePrice: "₹12000-₹18000",
        regPrice: "₹10000-₹12000",
        image: "src/assets/products_images/Pick & Place Robot.png",
        rating: 5,
        features: [
            "Robotic arm mechanism",
            "High precision movement",
            "Programmable control",
            "Industrial application ready",
            "Applications: Assembly lines, automation"
        ]
    },
    {
        id: 10,
        name: "BLDC Motor 1000 KV",
        desc: "High-speed brushless DC motor used in drone and robotics applications.",
        salePrice: "₹1200-₹1800",
        regPrice: "₹1000-₹1200",
        image: "src/assets/products_images/BLDC Motors 1000 KV.png",
        rating: 4,
        features: [
            "High RPM performance",
            "Lightweight design",
            "Efficient power usage",
            "Suitable for drones",
            "Low noise operation",
            "Applications: Drones, robotic propulsion"
        ]
    },
    {
        id: 11,
        name: "ESC 30A",
        desc: "Electronic speed controller for controlling BLDC motor speed.",
        salePrice: "₹900-₹1400",
        regPrice: "₹750-₹900",
        image: "src/assets/products_images/ESC 30 A.png",
        rating: 4,
        features: [
            "Current Rating: 30A",
            "Supports BLDC motors",
            "Fast throttle response",
            "Overcurrent protection",
            "Lightweight design",
            "Applications: Drones, robotics"
        ]
    },
    {
        id: 12,
        name: "Flight Controller",
        desc: "Central control unit for stabilizing and controlling drones.",
        salePrice: "₹2800-₹4500",
        regPrice: "₹2500-₹2800",
        image: "src/assets/products_images/Flight Controller.png",
        rating: 5,
        features: [
            "Gyroscope and accelerometer",
            "High reliability",
            "Flight stabilization",
            "Supports multiple flight modes",
            "Firmware upgradable",
            "Applications: UAVs, drones"
        ]
    },
    {
        id: 13,
        name: "Conveyor Belt Automation Kit",
        desc: "Industrial automation kit for conveyor belt based material handling.",
        salePrice: "₹8500-₹12000",
        regPrice: "₹7500-₹8500",
        image: "src/assets/products_images/Conveyor Belt Automation Kit.png",
        rating: 5,
        features: [
            "Automated material movement",
            "Motor-driven conveyor",
            "Sensor integration",
            "PLC compatible",
            "Industrial-grade build",
            "Applications: Manufacturing, logistics"
        ]
    },
    {
        id: 14,
        name: "PLC Interfacing Module",
        desc: "Module designed to interface microcontrollers with PLC systems.",
        salePrice: "₹3000-₹4500",
        regPrice: "₹2600-₹3000",
        image: "src/assets/products_images/PLC Interfacing Module.png",
        rating: 4,
        features: [
            "PLC signal compatibility",
            "Electrical isolation",
            "Reliable communication",
            "Industrial safety standards",
            "Easy integration",
            "Applications: Industrial automation"
        ]
    },
    {
        id: 15,
        name: "Line Follower Robot Kit",
        desc: "Robot kit designed to follow a predefined path using sensors.",
        salePrice: "₹1600-₹2200",
        regPrice: "₹1300-₹1600",
        image: "src/assets/products_images/Line Follower.png",
        rating: 4,
        features: [
            "IR line detection sensors",
            "High accuracy tracking",
            "Microcontroller based",
            "Simple logic control",
            "Educational kit",
            "Applications: Robotics competitions, automation learning"
        ]
    },
    {
        id: 16,
        name: "L293D Motor Driver",
        desc: "Compact motor driver IC for basic motor control applications.",
        salePrice: "₹120-₹200",
        regPrice: "₹100-₹120",
        image: "src/assets/products_images/L293D.png",
        rating: 4,
        features: [
            "Dual H-bridge driver",
            "Low power consumption",
            "Compact IC package",
            "Easy to use",
            "Supports DC motors",
            "Applications: Educational robotics, Mobile robots"
        ]
    },
    {
        id: 17,
        name: "TB6612FNG Motor Driver",
        desc: "Efficient motor driver with low heat generation.",
        salePrice: "₹300-₹450",
        regPrice: "₹250-₹300",
        image: "src/assets/products_images/TB6612FNG.png",
        rating: 4,
        features: [
            "High efficiency driver",
            "Low power loss",
            "Dual DC motor support",
            "Compact module",
            "Better performance than L298N",
            "Applications: Robotics, automation"
        ]
    },
    {
        id: 18,
        name: "BTS7960 Motor Driver",
        desc: "High-current motor driver suitable for heavy-duty applications.",
        salePrice: "₹750-₹1200",
        regPrice: "₹650-₹750",
        image: "src/assets/products_images/BTS7960 Motor Driver.png",
        rating: 5,
        features: [
            "High current handling",
            "H-bridge configuration",
            "PWM speed control",
            "Overcurrent protection",
            "Industrial-grade design",
            "Applications: AGVs, industrial motors"
        ]
    }

]


const Industrial = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Industrial Robotics & Automation</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        Intelligent systems enabling precise control, smart movement, and industrial efficiency
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {industrial.map((item) => (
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

export default Industrial;