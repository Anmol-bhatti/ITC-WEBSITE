import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const connectivity = [
    {
        id: 1,
        name: "SIM800L GSM Module",
        desc: "Compact GSM/GPRS module for SMS, voice call, and basic data communication.",
        salePrice: "₹750-₹1100",
        regPrice: "₹600-₹750",
        image: "src/assets/products_images/SIM800L.png",
        rating: 4,
        features: [
            "Network: GSM/GPRS",
            "Frequency Bands: Quad-band",
            "Operating Voltage: 3.7V - 4.2V",
            "Supports SMS, Voice, Data",
            "Low power consumption",
            "Applications: IoT alerts, tracking, automation"
        ]
    },
    {
        id: 2,
        name: "SIM7600E 4G LTE Module",
        desc: "High-speed 4G LTE communication module with GNSS support.",
        salePrice: "₹9500-₹12000",
        regPrice: "₹8500-₹9500",
        image: "src/assets/products_images/SIM7600E 4G.png",
        rating: 5,
        features: [
            "Network: 4G LTE",
            "Supports TCP/IP, HTTP, FTP",
            "Integrated GNSS",
            "High data rate",
            "USB interface support",
            "Applications: Industrial IoT, video transmission"
        ]
    },
    {
        id: 3,
        name: "SIM900A GSM Module",
        desc: "Popular GSM module used for SMS and voice communication.",
        salePrice: "₹1400-₹1800",
        regPrice: "₹1200-₹1400",
        image: "src/assets/products_images/SIM900A.png",
        rating: 4,
        features: [
            "Network: GSM",
            "Supports SMS and voice calls",
            "Operating Voltage: 5V",
            "AT command based control",
            "External antenna support",
            "Applications: Remote monitoring, alerts"
        ]
    },
    {
        id: 4,
        name: "SIM7070G NB-IoT Module",
        desc: "Low-power wide-area communication module for NB-IoT applications.",
        salePrice: "₹4200-₹5500",
        regPrice: "₹3800-₹4200",
        image: "src/assets/products_images/SIM7070G NB-IoT.png",
        rating: 4,
        features: [
            "Network: NB-IoT / LTE-M",
            "Ultra-low power consumption",
            "Integrated GNSS",
            "Long-range communication",
            "Optimized for IoT",
            "Applications: Smart meters, smart cities"
        ]
    },
    {
        id: 5,
        name: "ESP-01 Wi-Fi Module",
        desc: "Low-cost Wi-Fi module based on ESP8266 for IoT connectivity.",
        salePrice: "₹150-₹250",
        regPrice: "₹120-₹150",
        image: "src/assets/products_images/ESP-01.png",
        rating: 4,
        features: [
            "Wi-Fi: 802.11 b/g/n",
            "Operating Voltage: 3.3V",
            "AT command support",
            "Low power consumption",
            "Compact size",
            "Applications: IoT connectivity, automation"
        ]
    },
    {
        id: 6,
        name: "HM-10 BLE Module",
        desc: "Bluetooth Low Energy module for wireless data communication.",
        salePrice: "₹350-₹550",
        regPrice: "₹300-₹350",
        image: "src/assets/products_images/HM-10.png",
        rating: 4,
        features: [
            "Bluetooth Version: BLE 4.0",
            "Operating Voltage: 3.3V",
            "Low energy consumption",
            "AT command based",
            "Short-range communication",
            "Applications: Wearables, smart devices"
        ]
    },
    {
        id: 7,
        name: "HC-05 Bluetooth Module",
        desc: "Classic Bluetooth module for serial communication.",
        salePrice: "₹250-₹400",
        regPrice: "₹200-₹250",
        image: "src/assets/products_images/HC-05.png",
        rating: 4,
        features: [
            "Bluetooth Version: 2.0",
            "Operating Voltage: 3.6V - 6V",
            "Master/Slave mode",
            "UART interface",
            "Easy configuration",
            "Applications: Wireless control, robotics"
        ]
    },
    {
        id: 8,
        name: "HC-06 Bluetooth Module",
        desc: "Bluetooth slave-only module for simple wireless communication.",
        salePrice: "₹220-₹350",
        regPrice: "₹180-₹220",
        image: "src/assets/products_images/HC-06.png",
        rating: 4,
        features: [
            "Bluetooth Version: 2.0",
            "Operating Voltage: 3.6V - 6V",
            "Slave mode only",
            "UART interface",
            "Low cost solution",
            "Applications: Serial wireless projects"
        ]
    },
    {
        id: 9,
        name: "NRF24L01+ RF Module",
        desc: "2.4GHz RF transceiver module for short-range wireless communication.",
        salePrice: "₹180-₹300",
        regPrice: "₹150-₹180",
        image: "src/assets/products_images/NRF24L01+.png",
        rating: 4,
        features: [
            "Frequency: 2.4GHz",
            "SPI communication",
            "Low power consumption",
            "High data rate",
            "Compact design",
            "Applications: Wireless sensors, IoT networks"
        ]
    },
    {
        id: 10,
        name: "SX1278 LoRa Module",
        desc: "Long-range, low-power LoRa communication module.",
        salePrice: "₹650-₹950",
        regPrice: "₹550-₹650",
        image: "src/assets/products_images/SX1278.png",
        rating: 5,
        features: [
            "Frequency: 433 MHz",
            "Long-range communication",
            "Low power consumption",
            "SPI interface",
            "High interference immunity",
            "Applications: Smart agriculture, IoT"
        ]
    },
    {
        id: 11,
        name: "RFM95W LoRa Module",
        desc: "LoRa transceiver module supporting long-distance communication.",
        salePrice: "₹950-₹1300",
        regPrice: "₹850-₹950",
        image: "src/assets/products_images/RFM95W.png",
        rating: 5,
        features: [
            "Frequency: 868/915 MHz",
            "LoRa modulation",
            "Ultra-long range",
            "Low power usage",
            "SPI interface",
            "Applications: LPWAN, smart cities, smart agriculture, remote environmental monitoring"
        ]
    },
    {
        id: 12,
        name: "E32-900T30D LoRa Module",
        desc: "Industrial-grade LoRa module for long-distance data transmission.",
        salePrice: "₹1800-₹2500",
        regPrice: "₹1600-₹1800",
        image: "src/assets/products_images/E32-900T30D.png",
        rating: 4,
        features: [
            "Frequency: 900 MHz",
            "High transmission power",
            "Long communication range",
            "UART interface",
            "Industrial reliability",
            "Applications: Industrial IoT, telemetry"
        ]
    },
    {
        id: 13,
        name: "CC2530 Zigbee Module",
        desc: "Zigbee-based wireless module for mesh networking.",
        salePrice: "₹350-₹550",
        regPrice: "₹300-₹350",
        image: "src/assets/products_images/CC2530.png",
        rating: 4,
        features: [
            "Protocol: Zigbee",
            "Low power operation",
            "Mesh networking support",
            "2.4 GHz frequency",
            "Compact size",
            "Applications: Home automation, IoT mesh"
        ]
    },
    {
        id: 14,
        name: "XBee S2C Module",
        desc: "Reliable Zigbee mesh networking module by Digi.",
        salePrice: "₹2800-₹3500",
        regPrice: "₹2500-₹2800",
        image: "src/assets/products_images/XBee S2C.png",
        rating: 5,
        features: [
            "Zigbee protocol",
            "Mesh networking",
            "Long-range communication",
            "Low power consumption",
            "Secure data transmission",
            "Applications: Industrial automation, smart homes"
        ]
    },
    {
        id: 15,
        name: "RC522 RFID Module",
        desc: "13.56MHz RFID reader module for contactless identification.",
        salePrice: "₹180-₹300",
        regPrice: "₹150-₹180",
        image: "src/assets/products_images/RC522.png",
        rating: 4,
        features: [
            "Frequency: 13.56 MHz",
            "SPI/I2C communication",
            "Low power consumption",
            "Supports RFID cards and tags",
            "Compact design",
            "Applications: Access control, attendance systems"
        ]
    },
    {
        id: 16,
        name: "PN532 NFC Module",
        desc: "Advanced NFC module supporting RFID and peer-to-peer communication.",
        salePrice: "₹900-₹1200",
        regPrice: "₹750-₹900",
        image: "src/assets/products_images/PN532 NFC.png",
        rating: 4,
        features: [
            "NFC and RFID support",
            "SPI/I2C/UART interfaces",
            "High compatibility",
            "Low power usage",
            "Secure communication",
            "Applications: Payment systems, smart cards"
        ]
    },
    {
        id: 17,
        name: "NEO-6M GPS Module",
        desc: "Popular GPS module for accurate position tracking.",
        salePrice: "₹750-₹1100",
        regPrice: "₹600-₹750",
        image: "src/assets/products_images/NEO-6M.png",
        rating: 4,
        features: [
            "GNSS: GPS",
            "High sensitivity",
            "UART communication",
            "Low power consumption",
            "Fast position fix",
            "Applications: Vehicle tracking, navigation"
        ]
    },
    {
        id: 18,
        name: "ATGM336H GNSS Module",
        desc: "Multi-constellation GNSS module for high-accuracy positioning.",
        salePrice: "₹1100-₹1600",
        regPrice: "₹950-₹1100",
        image: "src/assets/products_images/ATGM336H.png",
        rating: 4,
        features: [
            "GNSS: GPS, GLONASS, BeiDou",
            "High positioning accuracy",
            "Low power operation",
            "UART interface",
            "Compact design",
            "Applications: Navigation, tracking systems"
        ]
    },
    {
        id: 19,
        name: "NEO-M8N GNSS Module",
        desc: "High-precision GNSS module with multi-satellite support.",
        salePrice: "₹2800-₹3800",
        regPrice: "₹2500-₹2800",
        image: "src/assets/products_images/NEO-M8N.png",
        rating: 5,
        features: [
            "Multi-GNSS support",
            "High accuracy positioning",
            "Fast signal acquisition",
            "UART/I2C interfaces",
            "Reliable performance",
            "Applications: Drones, robotics, surveying"
        ]
    },
    {
        id: 20,
        name: "MCP2515 CAN Module",
        desc: "CAN bus controller module for vehicle and industrial communication.",
        salePrice: "₹300-₹450",
        regPrice: "₹250-₹300",
        image: "src/assets/products_images/MCP2515 CAN Module.png",
        rating: 4,
        features: [
            "CAN protocol support",
            "SPI interface",
            "High reliability",
            "Automotive grade",
            "Noise immunity",
            "Applications: Automotive, industrial systems"
        ]
    },
    {
        id: 21,
        name: "MAX485 RS485 Converter",
        desc: "RS485 communication module for long-distance serial data transmission.",
        salePrice: "₹120-₹200",
        regPrice: "₹100-₹120",
        image: "src/assets/products_images/MAX485 RS485 Converter.png",
        rating: 4,
        features: [
            "RS485 protocol",
            "Half-duplex communication",
            "Long-distance support",
            "Noise resistant",
            "Low power",
            "Applications: Industrial automation, Modbus"
        ]
    },
    {
        id: 22,
        name: "W5100 Ethernet Module",
        desc: "Ethernet controller module with built-in TCP/IP stack.",
        salePrice: "₹750-₹1100",
        regPrice: "₹650-₹750",
        image: "src/assets/products_images/W5100.png",
        rating: 4,
        features: [
            "Ethernet connectivity",
            "SPI interface",
            "Built-in TCP/IP",
            "Stable wired communication",
            "Low latency",
            "Applications: IoT gateways, networking"
        ]
    },
    {
        id: 23,
        name: "ENC28J60 Ethernet Module",
        desc: "Low-cost Ethernet module for embedded networking.",
        salePrice: "₹350-₹550",
        regPrice: "₹300-₹350",
        image: "src/assets/products_images/ENC28J60.png",
        rating: 4,
        features: [
            "Ethernet support",
            "SPI communication",
            "Low cost solution",
            "Compact design",
            "Reliable data transfer",
            "Applications: Embedded networking"
        ]
    },
    {
        id: 24,
        name: "LAN8720 Ethernet Module",
        desc: "Ethernet PHY module used with microcontrollers supporting RMII.",
        salePrice: "₹250-₹400",
        regPrice: "₹200-₹250",
        image: "src/assets/products_images/LAN8720.png",
        rating: 4,
        features: [
            "Ethernet PHY",
            "RMII interface",
            "Low power consumption",
            "High-speed communication",
            "Compact form factor",
            "Applications: ESP32 Ethernet projects"
        ]
    }

]

const Connectivity = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Connectivity Modules</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        Advanced Communication Technologies Powering Smart, Secure, and Connected IoT Systems
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {connectivity.map((item) => (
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


export default Connectivity