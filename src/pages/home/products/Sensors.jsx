import React from "react";
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const sensors = [
    {
        id: 1,
        name: "DHT11 Sensor",
        desc: "Digital sensor that measures temperature and relative humidity using a single-wire interface.",
        salePrice: "₹90-₹160",
        regPrice: "₹50-₹75",       
        image: "src/assets/products_images/DHT11 Sensor.png",
        rating: 4,
        features: [
            "Range: Temp 0-50°C | Humidity 20-90% RH",
            "Accuracy: Temp ±2°C | Humidity ±5% RH",
            "Output: Digital (single-wire), 3.3-5V compatible",
            "Response Time: ~1s",
            "Applications: IoT, weather stations, smart homes, indoor farming",
            "International Price: $1.7"
        ]
    },
    {
        id: 2,
        name: "DHT22 Sensor",
        desc: "High-precision digital sensor measuring temperature and humidity via single-wire interface.",
        salePrice: "₹150-₹250",
        regPrice: "₹110",        
        image: "src/assets/products_images/DHT22.png",
        rating: 5,
        features: [
            "Range: Temp 40-80°C | Humidity 0-100% RH",
            "Accuracy: Temp ±0.5°C | Humidity ±2% RH",
            "Output: Digital (single-wire)",
            "Response Time: ~2s",
            "Applications: Industrial monitoring, HVAC, IoT, weather monitoring",
            "International Price: $2.5"
        ]
    },
    {
        id: 3,
        name: "AM2301 Sensor",
        desc: "Digital temperature and humidity sensor using single-wire interface.",
        salePrice: "₹480-₹550",
        regPrice: "₹400",
        image: "src/assets/products_images/AM2301 Sensor.png",
        rating: 4,
        features: [
            "Range: Temp 40-80°C | Humidity 0-99% RH",
            "Accuracy: Temp ±0.5°C | Humidity ±3% RH",
            "Output: Digital (single-wire)",
            "Response Time: ~2s",
            "Applications: Weather monitoring, HVAC, IoT, agriculture",
            "International Price: $7"
        ]
    },
    {
        id: 4,
        name: "BME280 Sensor (Bosch)",
        desc: "Compact digital sensor measuring temperature, humidity, and barometric pressure.",
        salePrice: "₹300-₹450",
        regPrice: "₹250",
        image: "src/assets/products_images/BME280.png",
        rating: 5,
        features: [
            "Range: Temp 40-85°C | Humidity 0-100% RH | Pressure 300-1100 hPa",
            "Accuracy: Temp ±1°C | Humidity ±3% RH | Pressure ±1 hPa",
            "Output: Digital (I²C / SPI)",
            "Response Time: Fast (~1s)",
            "Applications: Weather stations, Mobile devices",
            "International Price: $4.5"
        ]
    },
    {
        id: 5,
        name: "HDC1080 Sensor (Texas Instruments)",
        desc: "High-precision digital temperature and humidity sensor with I²C interface.",
        salePrice: "₹300-₹500",
        regPrice: "₹150",
        image: "src/assets/products_images/HDC1080.png",
        rating: 5,
        features: [
            "Range: Temp 20-85°C | Humidity 0-100% RH",
            "Accuracy: Temp ±0.2°C | Humidity ±2% RH",
            "Output: Digital (I²C)",
            "Response Time: ~6s",
            "Applications: HVAC, environmental sensing, IoT, industrial automation",
            "International Price: $1.7"
        ]
    },
    {
        id: 6,
        name: "AM2320 Sensor",
        desc: "Digital temperature and humidity sensor with I²C interface for IoT applications.",
        salePrice: "₹450-₹600",
        regPrice: "₹400",
        image: "src/assets/products_images/AM2320 Sensor.png",
        rating: 4,
        features: [
            "Range: Temp 40-80°C | Humidity 0-99.9% RH",
            "Accuracy: Temp ±0.5°C | Humidity ±3% RH",
            "Output: Digital (I²C)",
            "Response Time: ~2s",
            "Applications: IoT devices, weather monitoring, environmental control",
            "International Price: $8"
        ]
    },
    {
        id: 7,
        name: "SHT3x Series (Sensirion)",
        desc: "High-precision temperature and humidity sensor with I²C interface.",
        salePrice: "₹400-₹499",
        regPrice: "₹340",
        image: "src/assets/products_images/SHT3x Series.png",
        rating: 5,
        features: [
            "Range: Temp 40-125°C | Humidity 0-100% RH",
            "Accuracy: Temp ±0.3°C | Humidity ±2% RH",
            "Output: Digital (I²C)",
            "Response Time: ~1s",
            "Applications: Environmental monitoring, industrial IoT, agriculture",
            "International Price: $5"
        ]
    },
    {
        id: 8,
        name: "HTU21D Sensor",
        desc: "High-accuracy, low-power temperature and humidity sensor with I²C interface.",
        salePrice: "₹200-₹400",
        regPrice: "₹150",
        image: "src/assets/products_images/HTU21D Sensor.png",
        rating: 5,
        features: [
            "Range: Temp 40-125°C | Humidity 0-100% RH",
            "Accuracy: Temp ±0.3°C | Humidity ±2% RH",
            "Output: Digital (I²C)",
            "Response Time: Fast (~1s)",
            "Applications: Weather stations, IoT devices, smart devices, HVAC",
            "International Price: $3"
        ]
    },
    {
        id: 9,
        name: "SHTC3 Sensor",
        desc: "Low-power digital temperature and humidity sensor with I²C interface.",
        salePrice: "₹600-₹700",
        regPrice: "₹550",
        image: "src/assets/products_images/SHTC3 Sensor.png",
        rating: 4,
        features: [
            "Range: Temp −40-125°C | Humidity 0-100% RH",
            "Accuracy: Temp ±0.3°C | Humidity ±3% RH",
            "Output: Digital (I²C)",
            "Response Time: Fast (~1s)",
            "Applications: Consumer devices, IoT, environmental monitoring",
            "International Price: $9"
        ]
    },
    {
        id: 10,
        name: "MQ-9 Gas Sensor",
        desc: "Carbon monoxide and combustible gas sensor for safety applications.",
        salePrice: "₹400-₹550",
        regPrice: "₹350",
        image: "src/assets/products_images/MQ-9 Sensor.png",
        rating: 4,
        features: [
            "Range: CO 10-1000 ppm | Combustible gas 100-10,000 ppm",
            "Accuracy: ±5%",
            "Output: Analog / Digital",
            "Response Time: <30 s",
            "Applications: Gas leakage detection, safety alarms, industrial monitoring"
        ]
    },
    {
        id: 11,
        name: "BMP180 Sensor",
        desc: "Digital barometric pressure sensor with I²C interface for weather and altitude measurement.",
        salePrice: "₹100-₹250",
        regPrice: "₹50",
        image: "src/assets/products_images/BMP180.png",
        rating: 4,
        features: [
            "Range: 300-1100 hPa",
            "Accuracy: ±1 hPa",
            "Output: Digital (I²C)",
            "Response Time: Fast (~1 ms)",
            "Applications: Weather stations, altitude sensing, mobile devices",
            "International Price: $2"
        ]
    },
    {
        id: 12,
        name: "TCS3200 Color Recognition Sensor",
        desc: "Digital sensor detecting RGB colors using frequency output.",
        salePrice: "₹500-₹800",
        regPrice: "₹400",
        image: "src/assets/products_images/TCS3200.png",
        rating: 4,
        features: [
            "Range: RGB colors 380-780 nm",
            "Accuracy: ±2% (color detection)",
            "Output: Digital (frequency)",
            "Response Time: ~2 ms per channel",
            "Applications: Color sorting, product inspection, printing"
        ]
    },
    {
        id: 13,
        name: "BH1750 Light Intensity Sensor",
        desc: "Digital I²C sensor measuring ambient light intensity.",
        salePrice: "₹200-₹300",
        regPrice: "₹100",
        image: "src/assets/products_images/BH1750.png",
        rating: 4,
        features: [
            "Range: 1-65,535 Lux",
            "Accuracy: ±20%",
            "Output: Digital (I²C) protocol",
            "Response Time: 16-120 ms",
            "Applications: Display backlight control, photography, IoT lighting"
        ]
    },
    {
        id: 14,
        name: "MS5611 Sensor (TE Connectivity)",
        desc: "High-resolution digital barometric pressure sensor for altitude and UAV applications.",
        salePrice: "₹1,200-₹1,500",
        regPrice: "₹1,000",
        image: "src/assets/products_images/MS5611.png",
        rating: 5,
        features: [
            "Range: 10-1200 mbar",
            "Accuracy: ±0.012 mbar",
            "Output: Digital (I²C / SPI)",
            "Response Time: Fast",
            "Applications: Altitude measurement, UAVs, barometers",
            "International Price: $15"
        ]
    },
    {
        id: 15,
        name: "PZEM-004T Energy Monitoring Sensor",
        desc: "Digital UART sensor measuring AC voltage, current, and power.",
        salePrice: "₹800",
        regPrice: "₹500",
        image: "src/assets/products_images/PZEM-004T.png",
        rating: 5,
        features: [
            "Range: Voltage 80-260V AC | Current 0-100A",
            "Accuracy: ±1%",
            "Output: Digital (UART)",
            "Response Time: ~1 s",
            "Applications: Energy meters, IoT power monitoring"
        ]
    },
    {
        id: 16,
        name: "NXP MPX Series Pressure Sensor",
        desc: "Analog pressure sensor for automotive and industrial process monitoring.",
        salePrice: "₹2,000-₹2,500",
        regPrice: "₹1,800",
        image: "src/assets/products_images/NXP MPX Series.png",
        rating: 4,
        features: [
            "Range: 0-1000 kPa",
            "Accuracy: ±1% FS",
            "Output: Analog voltage",
            "Response Time: Fast",
            "Applications: Automotive, industrial monitoring, barometric measurement",
            "International Price: $18"
        ]
    },
    {
        id: 17,
        name: "TE MS5803 Pressure Sensor",
        desc: "High-precision digital pressure sensor for diving and drone applications.",
        salePrice: "₹3,000-₹3,500",
        regPrice: "₹2,800",
        image: "src/assets/products_images/TE MS5803.png",
        rating: 5,
        features: [
            "Range: 10-1200 mbar",
            "Accuracy: ±1 mbar",
            "Output: Digital (I²C / SPI)",
            "Response Time: Fast",
            "Applications: Diving computers, drones, altimeters",
            "International Price: $27"
        ]
    },
    {
        id: 18,
        name: "BME680 Sensor",
        desc: "Multi-sensor measuring pressure, temperature, humidity, and gas for air quality monitoring.",
        salePrice: "₹900-₹1,200",
        regPrice: "₹810",
        image: "src/assets/products_images/BME680.png",
        rating: 5,
        features: [
            "Range: Pressure 300-1100 hPa",
            "Accuracy: ±1 hPa",
            "Output: Digital (I²C / SPI)",
            "Response Time: Fast",
            "Applications: Weather monitoring, indoor air quality, IoT devices",
            "International Price: $11"
        ]
    },
    {
        id: 19,
        name: "MQ-2 Gas Sensor",
        desc: "Gas sensor detecting LPG, propane, methane, and smoke using analog and digital outputs.",
        salePrice: "₹150-₹250",
        regPrice: "₹100",
        image: "src/assets/products_images/MQ-2 Sensor.png",
        rating: 4,
        features: [
            "Range: 200-10,000 ppm",
            "Accuracy: ±5-10%",
            "Output: Analog voltage / Digital (TTL)",
            "Response Time: <10 s",
            "Applications: Gas leakage detection, safety alarms, home automation"
        ]
    },
    {
        id: 20,
        name: "MQ-3 Alcohol Sensor",
        desc: "Alcohol and ethanol gas sensor used in breathalyzers and laboratories.",
        salePrice: "₹200-₹300",
        regPrice: "₹180",
        image: "src/assets/products_images/MQ-3 Sensor.png",
        rating: 4,
        features: [
            "Range: 0.05-10 mg/L",
            "Accuracy: ±5%",
            "Output: Analog voltage / Digital",
            "Response Time: <10 s",
            "Applications: Breathalyzers, alcohol detection devices, laboratories"
        ]
    },
    {
        id: 21,
        name: "MQ-4 Gas Sensor",
        desc: "Gas sensor for methane, natural gas, and LPG detection.",
        salePrice: "₹150-₹300",
        regPrice: "₹100",
        image: "src/assets/products_images/MQ-4 Sensor.png",
        rating: 4,
        features: [
            "Range: 200-10,000 ppm",
            "Accuracy: ±5%",
            "Output: Analog / Digital",
            "Response Time: <10 s",
            "Applications: Industrial gas leak detection, home safety, gas monitoring"
        ]
    },
    {
        id: 22,
        name: "MQ-7 Gas Sensor",
        desc: "Carbon monoxide sensor for indoor and industrial safety applications.",
        salePrice: "₹200-₹300",
        regPrice: "₹150",
        image: "src/assets/products_images/MQ-7 Sensor.png",
        rating: 4,
        features: [
            "Range: 20-2000 ppm",
            "Accuracy: ±5%",
            "Output: Analog / Digital",
            "Response Time: <60 s",
            "Applications: CO detection in homes, industrial safety, environmental monitoring"
        ]
    },
    {
        id: 23,
        name: "MQ-135 Air Quality Sensor",
        desc: "Air quality sensor detecting NH₃, CO₂, alcohol, and benzene.",
        salePrice: "₹150-₹300",
        regPrice: "₹100",
        image: "src/assets/products_images/MQ-135 Sensor.png",
        rating: 4,
        features: [
            "Range: 10-1000 ppm",
            "Accuracy: ±5%",
            "Output: Analog / Digital",
            "Response Time: <10 s",
            "Applications: Air quality monitoring, indoor sensing, laboratories"
        ]
    },
    {
        id: 24,
        name: "MH-Z19 CO₂ Sensor",
        desc: "CO₂ sensor with UART, PWM, and analog outputs for air quality monitoring.",
        salePrice: "₹5,000-₹5,500",
        regPrice: "₹4,500",
        image: "src/assets/products_images/MH-Z19 Sensor.png",
        rating: 5,
        features: [
            "Range: 0-5000 ppm",
            "Accuracy: ±50 ppm ±5%",
            "Output: UART / PWM / Analog",
            "Response Time: ~30 s",
            "Applications: Indoor air quality, HVAC, greenhouses"
        ]
    },
    {
        id: 25,
        name: "Figaro TGS2600 Gas Sensor",
        desc: "Gas sensor for air pollution, carbon monoxide, and hydrogen detection.",
        salePrice: "₹500-₹800",
        regPrice: "₹450",
        image: "src/assets/products_images/Figaro TGS2600.png",
        rating: 5,
        features: [
            "Range: 1-1000 ppm",
            "Accuracy: ±5%",
            "Output: Analog voltage",
            "Response Time: <30 s",
            "Applications: Air quality monitoring, pollution detection, industrial monitoring"
        ]
    },
    {
        id: 26,
        name: "MQ-136 Gas Sensor",
        desc: "Hydrogen sulfide (H₂S) sensor for industrial and environmental safety.",
        salePrice: "₹800-₹1,100",
        regPrice: "₹700",
        image: "src/assets/products_images/MQ-136 Sensor.png",
        rating: 4,
        features: [
            "Range: 1-500 ppm",
            "Accuracy: ±5%",
            "Output: Analog / Digital",
            "Response Time: <20 s",
            "Applications: Environmental monitoring, industrial safety, gas leak detection"
        ]
    },
    {
        id: 27,
        name: "SI7021 Sensor",
        desc: "Low-power temperature and humidity sensor.",
        salePrice: "₹550-₹600",
        regPrice: "₹450",
        image: "src/assets/products_images/SI7021 Sensor.png",
        rating: 5,
        features: [
            "Temp: 40-85°C | Humidity: 0-100% RH",
            "Accuracy: ±0.4°C | ±3% RH",
            "Output: Digital (I²C)",
            "Consumer & industrial IoT"
        ]
    },
    {
        id: 28,
        name: "Industrial Vibration Transmitter",
        desc: "Industrial vibration transmitter measuring RMS vibration velocity with 4-20 mA output.",
        salePrice: "₹32,000",
        regPrice: "₹25,000",
        image: "src/assets/products_images/Industrial Vibration Transmitter.png",
        rating: 5,
        features: [
            "Range: 0-50 mm/s RMS vibration",
            "Accuracy: ±2%",
            "Output: 4-20 mA",
            "Response Time: <100 ms",
            "Applications: Pumps, motors, turbines, rotating machinery monitoring"
        ]
    },
    {
        id: 29,
        name: "HC-SR04 Ultrasonic Sensor",
        desc: "Digital ultrasonic sensor for measuring distance using sound waves.",
        salePrice: "₹200-₹250",
        regPrice: "₹180",
        image: "src/assets/products_images/HC-SR04.png",
        rating: 5,
        features: [
            "Range: 2-400 cm",
            "Accuracy: ±3 mm",
            "Output: Digital (PWM)",
            "Response Time: 20 ms",
            "Applications: Robotics, obstacle detection, distance measurement"
        ]
    },
    {
        id: 30,
        name: "GP2Y0A21YK0F IR Sensor",
        desc: "Analog infrared distance sensor for object detection.",
        salePrice: "₹450-₹600",
        regPrice: "₹400",
        image: "src/assets/products_images/GP2Y0A21YK0F.png",
        rating: 4,
        features: [
            "Range: 10-80 cm",
            "Accuracy: ±1-3 cm",
            "Output: Analog voltage",
            "Response Time: ~38 ms",
            "Applications: Object detection, robotics, automation"
        ]
    },
    {
        id: 31,
        name: "VL53L0X Time-of-Flight Sensor",
        desc: "Digital ToF sensor for precise distance measurement via I²C.",
        salePrice: "₹600-₹900",
        regPrice: "₹580",
        image: "src/assets/products_images/VL53L0X.png",
        rating: 5,
        features: [
            "Range: 30-2000 mm",
            "Accuracy: ±3%",
            "Output: Digital (I²C)",
            "Response Time: ~20 ms",
            "Applications: Robotics, drones, gesture recognition"
        ]
    },
    {
        id: 32,
        name: "IR Infrared Proximity Sensor",
        desc: "Short-range IR proximity sensor using LED and photodiode.",
        salePrice: "₹100-₹200",
        regPrice: "₹60",
        image: "src/assets/products_images/IR Infrared Sensor.png",
        rating: 4,
        features: [
            "Range: Few mm-50 cm",
            "Accuracy: ±5 mm",
            "Output: Digital / Analog",
            "Response Time: <10 ms",
            "Applications: Object detection, line following robots"
        ]
    },
    {
        id: 33,
        name: "TCS34725 RGB + IR Proximity Sensor",
        desc: "Digital color and proximity sensor with I²C interface.",
        salePrice: "₹600-₹900",
        regPrice: "₹520",
        image: "src/assets/products_images/TCS34725.png",
        rating: 5,
        features: [
            "Range: 0-10 cm (proximity)",
            "Accuracy: ±2%",
            "Output: Digital (I²C)",
            "Response Time: ~10 ms",
            "Applications: Gesture detection, color sensing, proximity detection"
        ]
    },
    {
        id: 34,
        name: "Sharp GP2Y0A41SK0F IR Sensor",
        desc: "Analog IR sensor for short-range distance detection.",
        salePrice: "₹600-₹800",
        regPrice: "₹550",
        image: "src/assets/products_images/Sharp GP2Y0A41SK0F.png",
        rating: 4,
        features: [
            "Range: 4-30 cm",
            "Accuracy: ±2-4 mm",
            "Output: Analog voltage",
            "Response Time: ~38 ms",
            "Applications: Robotics, automation, obstacle avoidance"
        ]
    },
    {
        id: 35,
        name: "VL6180X Time-of-Flight Sensor",
        desc: "Digital ToF sensor for precise proximity and gesture detection.",
        salePrice: "₹600-₹800",
        regPrice: "₹400",
        image: "src/assets/products_images/VL6180X.png",
        rating: 5,
        features: [
            "Range: 0-100 mm",
            "Accuracy: ±3%",
            "Output: Digital (I²C)",
            "Response Time: ~20 ms",
            "Applications: Gesture recognition, object detection, proximity sensing"
        ]
    },
    {
        id: 36,
        name: "Capacitive Proximity Sensor",
        desc: "Non-contact capacitive sensor detecting objects via capacitance changes.",
        salePrice: "₹300-₹500",
        regPrice: "₹200",
        image: "src/assets/products_images/Capacitive Proximity Sensor.png",
        rating: 5,
        features: [
            "Range: 1-50 mm",
            "Accuracy: ±1 mm",
            "Output: Digital",
            "Response Time: <1 ms",
            "Applications: Liquid level detection, automation, non-contact switches"
        ]
    },
    {
        id: 37,
        name: "Inductive Proximity Sensor",
        desc: "Digital sensor for detecting metal objects using electromagnetic induction.",
        salePrice: "₹300-₹500",
        regPrice: "₹250",
        image: "src/assets/products_images/Inductive Proximity Sensor.png",
        rating: 5,
        features: [
            "Range: 1-30 mm (metal objects)",
            "Accuracy: ±0.1 mm",
            "Output: Digital (NPN / PNP)",
            "Response Time: <1 ms",
            "Applications: Metal detection, industrial automation, robotics"
        ]
    },
    {
        id: 38,
        name: "LDR (Light Dependent Resistor)",
        desc: "Analog sensor whose resistance changes with light intensity.",
        salePrice: "₹100",
        regPrice: "₹50",
        image: "src/assets/products_images/LDR.png",
        rating: 3,
        features: [
            "Range: 1-50,000 Lux",
            "Accuracy: ±5-10%",
            "Output: Analog resistance",
            "Response Time: 10-100 ms",
            "Applications: Streetlights, ambient light detection, alarms"
        ]
    },
    {
        id: 39,
        name: "BMP280 Sensor",
        desc: "High-precision digital pressure sensor with I²C/SPI interface for IoT and drone applications.",
        salePrice: "₹100-₹200",
        regPrice: "₹50",
        image: "src/assets/products_images/BMP280.png",
        rating: 5,
        features: [
            "Range: 300-1100 hPa",
            "Accuracy: ±1 hPa",
            "Output: Digital (I²C / SPI)",
            "Response Time: Fast",
            "Applications: Drones, weather monitoring, IoT devices, Mobile devices",
            "International Price: $3"
        ]
    },
    {
        id: 40,
        name: "MPL3115A2 Sensor (NXP)",
        desc: "Digital pressure and altitude sensor with I²C interface for precise altitude measurement.",
        salePrice: "₹849-₹1,199 (Retail) | ₹599-₹849 (Bulk)",
        regPrice: "₹700-₹1,000",
        image: "src/assets/products_images/MPL3115A2.png",
        rating: 5,
        features: [
            "Range: 50-110 kPa",
            "Accuracy: ±1.5 m (altitude)",
            "Output: Digital (I²C)",
            "Response Time: Fast",
            "Applications: Altimeters, environmental monitoring",
            "International Price: $14.5"
        ]
    },
    {
        id: 41,
        name: "APDS-9960 Gesture & Light Sensor",
        desc: "Digital I²C sensor for RGB light detection and gesture recognition.",
        salePrice: "₹300-₹500",
        regPrice: "₹200",
        image: "src/assets/products_images/APDS-9960.png",
        rating: 5,
        features: [
            "Range: 0.01-10,000 Lux (RGB+IR)",
            "Accuracy: ±5% (light level)",
            "Output: Digital (I²C)",
            "Response Time: ~10 ms",
            "Applications: Gesture recognition, smartphones, smart lighting"
        ]
    },
    {
        id: 42,
        name: "MAX44009 Ambient Light Sensor",
        desc: "Digital ambient light sensor with wide lux detection range.",
        salePrice: "₹700-₹1,000",
        regPrice: "₹600",
        image: "src/assets/products_images/MAX44009.png",
        rating: 4,
        features: [
            "Range: 0.045-188,000 Lux",
            "Accuracy: ±10%",
            "Output: Digital (I²C) protocol",
            "Response Time: 50-800 ms",
            "Applications: Daylight harvesting, energy-efficient lighting"
        ]
    },
    {
        id: 43,
        name: "SI1145 UV / IR / Ambient Light Sensor",
        desc: "Digital sensor measuring UV index, IR, and ambient light via I²C.",
        salePrice: "₹1,300-₹1,500",
        regPrice: "₹1,100",
        image: "src/assets/products_images/SI1145.png",
        rating: 5,
        features: [
            "Range: 0.01-100,000 Lux + UV index",
            "Accuracy: ±10%",
            "Output: Digital (I²C)",
            "Response Time: ~50 ms",
            "Applications: UV monitoring, wearables, weather stations"
        ]
    },
    {
        id: 44,
        name: "TSL2561 Luminosity Sensor",
        desc: "Digital I²C sensor for measuring visible and infrared light.",
        salePrice: "₹400-₹800",
        regPrice: "₹400",
        image: "src/assets/products_images/TSL2561.png",
        rating: 4,
        features: [
            "Range: 0.1-40,000 Lux",
            "Accuracy: ±10%",
            "Output: Digital (I²C) protocol",
            "Response Time: 100-400 ms",
            "Applications: Auto-brightness, robotics, environmental sensing"
        ]
    },
    {
        id: 45,
        name: "AS7341 Spectral Color Sensor",
        desc: "11-channel spectral sensor detecting UV to near-IR wavelengths.",
        salePrice: "₹2,000",
        regPrice: "₹1,500",
        image: "src/assets/products_images/AS7341.png",
        rating: 5,
        features: [
            "Range: UV-Near IR spectrum",
            "Accuracy: ±1-2%",
            "Output: Digital (I²C)",
            "Response Time: ~2 ms",
            "Applications: Precision agriculture, color sorting, water analysis"
        ]
    },
    {
        id: 46,
        name: "ML8511 UV Light Sensor",
        desc: "Analog sensor detecting UV-A light for exposure monitoring.",
        salePrice: "₹600",
        regPrice: "₹400",
        image: "src/assets/products_images/ML8511.png",
        rating: 4,
        features: [
            "Range: 280-390 nm",
            "Accuracy: ±5%",
            "Output: Analog voltage",
            "Response Time: 0.1-0.2 s",
            "Applications: UV exposure monitoring, healthcare, weather devices"
        ]
    },
    {
        id: 47,
        name: "OPT3001 Ambient Light Sensor",
        desc: "High-precision digital I²C sensor for ambient light measurement.",
        salePrice: "₹900",
        regPrice: "₹600",
        image: "src/assets/products_images/OPT3001.png",
        rating: 5,
        features: [
            "Range: 0.01-83,000 Lux",
            "Accuracy: ±2%",
            "Output: Digital (I²C)",
            "Response Time: 100-800 ms",
            "Applications: Display dimming, industrial lighting, solar measurement"
        ]
    },
    {
        id: 48,
        name: "SW-420 Vibration Sensor",
        desc: "Digital vibration sensor detecting shocks.",
        salePrice: "₹200",
        regPrice: "₹80",
        image: "src/assets/products_images/SW-420.png",
        rating: 3,
        features: [
            "Range: >0.3 g",
            "Accuracy: On/off detection",
            "Output: Digital switch",
            "Response Time: <1 ms",
            "Applications: Anti-theft alarms, shock detection"
        ]
    },
    {
        id: 49,
        name: "Resistive Soil Moisture Sensor",
        desc: "Low-cost analog sensor measuring soil moisture via resistance.",
        salePrice: "₹450",
        regPrice: "₹250",
        image: "src/assets/products_images/Resistive Soil Moisture Sensor.png",
        rating: 3,
        features: [
            "Range: Dry to saturated soil",
            "Accuracy: ±5% (calibration required)",
            "Output: Analog voltage",
            "Response Time: <1 s",
            "Applications: Potted plants, simple irrigation systems"
        ]
    },
    {
        id: 50,
        name: "VH400 Soil Moisture Probe",
        desc: "High-precision soil moisture sensor for research and agriculture.",
        salePrice: "₹5,000",
        regPrice: "₹4,000",
        image: "src/assets/products_images/VH400 Soil Moisture Probe.png",
        rating: 5,
        features: [
            "Range: 0-60% volumetric water content",
            "Accuracy: ±2%",
            "Output: Analog voltage (0-3V)",
            "Response Time: ~1 s",
            "Applications: Field soil testing, agriculture research"
        ]
    },
    {
        id: 51,
        name: "FDR Soil Moisture Sensor",
        desc: "Frequency Domain Reflectometry sensor for precision agriculture.",
        salePrice: "₹6,000",
        regPrice: "₹4,500",
        image: "src/assets/products_images/FDR Soil Moisture Sensor.png",
        rating: 5,
        features: [
            "Range: 0-100% volumetric water content",
            "Accuracy: ±2-3%",
            "Output: Analog / SDI-12 Digital",
            "Response Time: <1 s",
            "Applications: Large-scale irrigation, precision agriculture"
        ]
    },
    {
        id: 52,
        name: "Tensiometer-Based Soil Moisture Sensor",
        desc: "Measures soil water tension for irrigation scheduling.",
        salePrice: "₹4,000",
        regPrice: "₹2,700",
        image: "src/assets/products_images/Tensiometer-Based Soil Moisture Sensor.png",
        rating: 4,
        features: [
            "Range: 0-80 kPa",
            "Accuracy: ±2 kPa",
            "Output: Analog voltage",
            "Response Time: Slow (minutes to hours)",
            "Applications: Agricultural research, irrigation planning"
        ]
    },
    {
        id: 53,
        name: "YL-83 / YL-38 Rain Detection Module",
        desc: "Digital/analog module detecting surface wetness conditions.",
        salePrice: "₹300",
        regPrice: "₹120",
        image: "src/assets/products_images/YL-83 Rain Detection Module.png",
        rating: 3,
        features: [
            "Range: 0-100% surface wetness",
            "Accuracy: ±5%",
            "Output: Digital (switch) / Analog",
            "Response Time: 1-3 s",
            "Applications: Smart irrigation, automatic wipers, weather monitoring"
        ]
    },
    {
        id: 54,
        name: "Tipping Bucket Rain Gauge",
        desc: "Digital rain gauge measuring rainfall via tipping bucket mechanism.",
        salePrice: "₹6,000",
        regPrice: "₹4,500",
        image: "src/assets/products_images/Tipping Bucket Rain Gauge.png",
        rating: 5,
        features: [
            "Range: 0-300 mm/hr",
            "Accuracy: ±1-2%",
            "Output: Digital pulse",
            "Response Time: Immediate after each tip",
            "Applications: Weather stations, hydrology, flood monitoring"
        ]
    },
    {
        id: 55,
        name: "YF-S201 Water Flow Sensor",
        desc: "Hall-effect sensor measuring water flow using pulse output.",
        salePrice: "₹400",
        regPrice: "₹200",
        image: "src/assets/products_images/YF-S201.png",
        rating: 4,
        features: [
            "Range: 1-30 L/min",
            "Accuracy: ±2-5%",
            "Output: Digital pulse",
            "Response Time: <500 ms approx",
            "Applications: Smart water meters, irrigation flow control"
        ]
    },
    {
        id: 56,
        name: "ACS712 Hall Effect Current Sensor",
        desc: "Analog Hall-effect sensor for measuring AC and DC current.",
        salePrice: "₹300",
        regPrice: "₹100",
        image: "src/assets/products_images/ACS712.png",
        rating: 4,
        features: [
            "Range: ±5A / ±20A / ±30A",
            "Accuracy: ±1.5% at 25°C",
            "Output: Analog voltage",
            "Response Time: 5 µs",
            "Applications: Motor control, battery monitoring, power supplies"
        ]
    },
    {
        id: 57,
        name: "ACS758 High Current Sensor",
        desc: "High-current Hall-effect sensor for industrial applications.",
        salePrice: "₹700",
        regPrice: "₹400",
        image: "src/assets/products_images/ACS758.png",
        rating: 5,
        features: [
            "Range: ±50A / ±100A / ±200A",
            "Accuracy: ±1%",
            "Output: Analog voltage / current",
            "Response Time: 4 µs",
            "Applications: Industrial machinery, inverters, automotive sensing"
        ]
    },
    {
        id: 58,
        name: "Magnetic Flow Meter",
        desc: "Industrial magnetic flow meter for measuring conductive fluid flow.",
        salePrice: "₹30,000",
        regPrice: "₹20,000",
        image: "src/assets/products_images/Magnetic Flow Meter.png",
        rating: 5,
        features: [
            "Range: 0.1-10 m/s flow velocity",
            "Accuracy: ±0.5% of reading",
            "Output: 4-20 mA + pulse output",
            "Response Time: <0.5 s",
            "Applications: Water distribution, chemical dosing, slurry & pulp industries"
        ]
    },
    {
        id: 58,
        name: "INA219 Current & Voltage Sensor",
        desc: "Digital I²C sensor monitoring current and voltage.",
        salePrice: "₹249-₹699 (Retail) | ₹149-₹399 (Bulk)",
        regPrice: "₹200-₹500",
        image: "src/assets/products_images/INA219.png",
        rating: 5,
        features: [
            "Range: Current up to 3.2A | Voltage up to 26V",
            "Accuracy: ±0.5% (current) | ±1% (voltage)",
            "Output: Digital (I²C)",
            "Response Time: 40-532 µs",
            "Applications: IoT devices, solar tracking, robotics"
        ]
    },
    {
        id: 59,
        name: "INA226 High Precision Sensor",
        desc: "High-precision digital sensor for current and voltage monitoring.",
        salePrice: "₹800",
        regPrice: "₹500",
        image: "src/assets/products_images/INA226.png",
        rating: 5,
        features: [
            "Range: Current ±36A | Voltage up to 36V",
            "Accuracy: ±0.1%",
            "Output: Digital (I²C)",
            "Response Time: 140-400 µs",
            "Applications: EVs, server power monitoring, energy meters"
        ]
    },
    {
        id: 60,
        name: "GY-61 ADXL335 Vibration Module",
        desc: "Accelerometer module for vibration and structural analysis.",
        salePrice: "₹350",
        regPrice: "₹180",
        image: "src/assets/products_images/GY-61.png",
        rating: 4,
        features: [
            "Range: ±3 g",
            "Accuracy: ±0.5%",
            "Output: Analog voltage / current",
            "Response Time: ~0.5 ms",
            "Applications: Structural vibration analysis, Machine condition monitoring, Tilt & Motion Detection"
        ]
    },
    {
        id: 61,
        name: "Honeywell ABP Series Pressure Sensor",
        desc: "Analog pressure sensor designed for industrial and HVAC applications.",
        salePrice: "₹1,300-₹1,600",
        regPrice: "₹1,200",
        image: "src/assets/products_images/Honeywell ABP Series.png",
        rating: 5,
        features: [
            "Range: 0-1000 psi (0-70 bar)",
            "Accuracy: ±0.25%-±1% FS",
            "Output: Analog voltage",
            "Response Time: Fast",
            "Applications: Industrial automation, HVAC, fluid systems",
            "International Price: $14"
        ]
    },
    {
        id: 62,
        name: "MLX90316 Rotary Hall Sensor",
        desc: "Rotary Hall sensor providing absolute angular position.",
        salePrice: "₹1,799-₹2,999 (Retail) | ₹1,399-₹1,999 (Bulk)",
        regPrice: "₹1,500-₹2,500",
        image: "src/assets/products_images/MLX90316.png",
        rating: 5,
        features: [
            "Range: 0-360° rotation",
            "Accuracy: ±0.5°",
            "Output: Digital PWM / Analog",
            "Response Time: <100 µs",
            "Applications: Steering, robotics, industrial motors"
        ]
    },
    {
        id: 63,
        name: "LEM HO Series Hall Current Sensor",
        desc: "High-current Hall-effect sensor for industrial AC/DC systems.",
        salePrice: "₹3,499-₹8,999 (Retail) | ₹2,999-₹5,999 (Bulk)",
        regPrice: "₹3,000-₹8,000",
        image: "src/assets/products_images/Hall-Effect Linear Current Sensor.png",
        rating: 5,
        features: [
            "Range: ±50A to ±1000A",
            "Accuracy: ±0.5%",
            "Output: Analog voltage / current",
            "Response Time: 1-2 µs",
            "Applications: Rail traction, automation, power systems"
        ]
    },
    {
        id: 65,
        name: "SS495A Linear Hall Sensor",
        desc: "Linear Hall sensor providing analog voltage proportional to magnetic field.",
        salePrice: "₹300",
        regPrice: "₹150",
        image: "src/assets/products_images/SS495A.png",
        rating: 4,
        features: [
            "Range: ±67 mT",
            "Accuracy: ±1.5% FS",
            "Output: Analog voltage",
            "Response Time: 3 µs",
            "Applications: Joysticks, current sensing, magnetic mapping"
        ]
    },
    {
        id: 66,
        name: "TLE4905L Hall Switch",
        desc: "Digital Hall switch for magnetic position sensing.",
        salePrice: "₹400",
        regPrice: "₹250",
        image: "src/assets/products_images/TLE4905L.png",
        rating: 4,
        features: [
            "Range: 3-6 mT",
            "Accuracy: ±3%",
            "Output: Digital switching",
            "Response Time: <10 µs",
            "Applications: Automotive sensing, BLDC motors"
        ]
    },
    {
        id: 67,
        name: "DRV5055 Linear Hall Sensor",
        desc: "High-sensitivity analog linear Hall sensor.",
        salePrice: "₹250",
        regPrice: "₹100",
        image: "src/assets/products_images/DRV5055.png",
        rating: 4,
        features: [
            "Range: ±90 mT",
            "Accuracy: ±1%",
            "Output: Analog voltage",
            "Response Time: 10 µs",
            "Applications: Robotics, position measurement"
        ]
    },
    {
        id: 68,
        name: "ZMPT101B AC Voltage Sensor",
        desc: "Analog sensor module for measuring AC mains voltage.",
        salePrice: "₹400",
        regPrice: "₹200",
        image: "src/assets/products_images/ZMPT101B.png",
        rating: 4,
        features: [
            "Range: 0-250V AC",
            "Accuracy: ±2%",
            "Output: Analog voltage",
            "Response Time: <200 ms",
            "Applications: Home automation, power grid monitoring"
        ]
    },
    {
        id: 69,
        name: "SS49E Linear Hall Sensor",
        desc: "High-range linear Hall sensor for magnetic field measurement.",
        salePrice: "₹199-₹499 (Retail) | ₹129-₹299 (Bulk)",
        regPrice: "₹150-₹400",
        image: "src/assets/products_images/SS49E.png",
        rating: 4,
        features: [
            "Range: ±1000 Gauss",
            "Accuracy: ±1.5%",
            "Output: Analog voltage",
            "Response Time: 3-5 µs",
            "Applications: Speed monitoring, current sensing"
        ]
    },
    {
        id: 70,
        name: "AS5600 Magnetic Rotary Encoder",
        desc: "Contactless magnetic rotary encoder for angle detection.",
        salePrice: "₹400",
        regPrice: "₹220",
        image: "src/assets/products_images/AS5600.png",
        rating: 5,
        features: [
            "Range: 0-360° rotation",
            "Accuracy: ±0.5°",
            "Output: Digital (I²C / PWM)",
            "Response Time: <20 µs",
            "Applications: Motor control, robotic arms"
        ]
    },
    {
        id: 71,
        name: "HMC5883L Digital Compass",
        desc: "3-axis digital magnetometer for navigation and orientation.",
        salePrice: "₹350",
        regPrice: "₹200",
        image: "src/assets/products_images/HMC5883L.png",
        rating: 4,
        features: [
            "Range: ±8 Gauss",
            "Accuracy: ±1-2%",
            "Output: Digital (I²C)",
            "Response Time: 6 ms per axis",
            "Applications: Drones, GPS, electronic compasses"
        ]
    },
    {
        id: 72,
        name: "Capacitive Soil Moisture Sensor (v1.2)",
        desc: "Analog capacitive sensor measuring volumetric water content in soil.",
        salePrice: "₹350",
        regPrice: "₹100",
        image: "src/assets/products_images/Capacitive Soil Moisture Sensor.png",
        rating: 4,
        features: [
            "Range: 0-100% volumetric water content",
            "Accuracy: ±3%",
            "Output: Analog voltage (0-3V)",
            "Response Time: <1 s",
            "Applications: Smart irrigation, greenhouse monitoring"
        ]
    },
    {
        id: 73,
        name: "SW-18010P Ball-Type Vibration Sensor",
        desc: "Mechanical vibration sensor for low-frequency detection.",
        salePrice: "₹250",
        regPrice: "₹100",
        image: "src/assets/products_images/SW-18010P.png",
        rating: 3,
        features: [
            "Range: ~1-50 Hz",
            "Accuracy: Basic contact detection",
            "Output: Digital switch",
            "Response Time: <1 ms",
            "Applications: Security alarms, machinery fault detection"
        ]
    },
    {
        id: 74,
        name: "Piezoelectric Vibration Sensor (LDT0-028)",
        desc: "Analog vibration sensor using piezoelectric effect.",
        salePrice: "₹500",
        regPrice: "₹250",
        image: "src/assets/products_images/Piezoelectric Vibration Sensor.png",
        rating: 4,
        features: [
            "Range: 0.1-200 Hz",
            "Accuracy: ±1-2%",
            "Output: Analog voltage",
            "Response Time: <5 ms approx",
            "Applications: Machine health, impact detection"
        ]
    },
    {
        id: 75,
        name: "MPU-6050 Motion Sensor",
        desc: "6-axis accelerometer and gyroscope for motion tracking.",
        salePrice: "₹460",
        regPrice: "₹250",
        image: "src/assets/products_images/MPU-6050.png",
        rating: 5,
        features: [
            "Range: ±2/4/8/16g accel | ±250-2000°/s gyro",
            "Accuracy: ±0.1%",
            "Output: Digital (I²C)",
            "Response Time: <1 ms",
            "Applications: Drones, wearables, robotics"
        ]
    },
    {
        id: 76,
        name: "ADXL345 Digital Accelerometer",
        desc: "Digital 3-axis accelerometer for precise motion tracking.",
        salePrice: "₹480",
        regPrice: "₹200",
        image: "src/assets/products_images/ADXL345.png",
        rating: 5,
        features: [
            "Range: ±2/4/8/16 g",
            "Accuracy: ±0.25%",
            "Output: Digital (I²C / SPI)",
            "Response Time: <1 ms",
            "Applications: IoT devices, activity trackers"
        ]
    },
    {
        id: 77,
        name: "ADXL335 Accelerometer",
        desc: "Analog 3-axis accelerometer for tilt and motion detection.",
        salePrice: "₹450",
        regPrice: "₹200",
        image: "src/assets/products_images/ADXL335.png",
        rating: 4,
        features: [
            "Range: ±3 g",
            "Accuracy: ±0.5%",
            "Output: Analog voltage",
            "Response Time: ~0.5 ms",
            "Applications: Motion detection, vibration analysis"
        ]
    },
    {
        id: 78,
        name: "HC-SR501 PIR Motion Sensor",
        desc: "Passive infrared sensor for human motion detection.",
        salePrice: "₹250",
        regPrice: "₹100",
        image: "src/assets/products_images/HC-SR501.png",
        rating: 4,
        features: [
            "Range: 3-7 m",
            "Accuracy: ±10%",
            "Output: Digital on/off",
            "Response Time: 0.5-200 s",
            "Applications: Security alarms, lighting automation"
        ]
    },
    {
        id: 79,
        name: "AM312 Mini PIR Sensor",
        desc: "Low-power PIR sensor for compact devices.",
        salePrice: "₹300",
        regPrice: "₹100",
        image: "src/assets/products_images/AM312.png",
        rating: 4,
        features: [
            "Range: 2-5 m",
            "Accuracy: ±10%",
            "Output: Digital",
            "Response Time: ~1 s",
            "Applications: Portable alarms, smart lighting"
        ]
    },
    {
        id: 80,
        name: "RCWL-0516 Microwave Motion Sensor",
        desc: "Microwave radar sensor detecting motion through obstacles.",
        salePrice: "₹400",
        regPrice: "₹150",
        
        image: "src/assets/products_images/RCWL-0516.png",
        rating: 5,
        features: [
            "Range: 5-7 m",
            "Accuracy: ±5%",
            "Output: Digital",
            "Response Time: ~2 s",
            "Applications: Intrusion detection, automation"
        ]
    },
    {
        id: 81,
        name: "SCT-013 AC Current Clamp",
        desc: "Non-invasive AC current sensor using Hall effect.",
        salePrice: "₹600",
        regPrice: "₹400",
        image: "src/assets/products_images/SCT-013.png",
        rating: 4,
        features: [
            "Range: 0-100A AC",
            "Accuracy: ±3%",
            "Output: Analog voltage",
            "Response Time: 200-300 ms",
            "Applications: Smart meters, load monitoring, automation"
        ]
    },
    {
        id: 82,
        name: "Industrial RTD Temperature Sensor (Pt100 / Pt1000)",
        desc: "High-accuracy temperature sensor with 4-20 mA current loop output.",
        salePrice: "₹8,000",
        regPrice: "₹7,000",
        image: "src/assets/products_images/Industrial RTD Temperature Sensor.png",
        rating: 5,
        features: [
            "Range: -50°C to +250°C (up to +600°C)",
            "Accuracy: ±0.2°C to ±0.5°C",
            "Output: 4-20 mA",
            "Response Time: 1-3 s",
            "Applications: Boilers, HVAC, chemical plants"
        ]
    },
    {
        id: 83,
        name: "Thermocouple with 4-20 mA Transmitter",
        desc: "Thermocouple sensor for high-temperature industrial monitoring.",
        salePrice: "₹3,000",
        regPrice: "₹2,000",
        image: "src/assets/products_images/Thermocouple with 4-20 mA Transmitter.jpg",
        rating: 5,
        features: [
            "Range: -200°C to +1200°C",
            "Accuracy: ±1°C to ±2°C",
            "Output: 4-20 mA current",
            "Response Time: 1-2 s approx",
            "Applications: Furnaces, kilns, power plants"
        ]
    },
    {
        id: 84,
        name: "Differential Pressure Transmitter",
        desc: "Industrial transmitter measuring pressure difference.",
        salePrice: "₹14,000",
        regPrice: "₹10,000",
        image: "src/assets/products_images/Differential Pressure Transmitter.png",
        rating: 5,
        features: [
            "Range: 0-25 Pa to 0-10 bar",
            "Accuracy: ±0.1%-±0.3% FS",
            "Output: 4-20 mA",
            "Response Time: <100 ms",
            "Applications: HVAC, flow & level monitoring"
        ]
    },
    {
        id: 85,
        name: "Industrial pH / ORP Transmitter",
        desc: "Industrial transmitter measuring pH or ORP values.",
        salePrice: "₹35,000",
        regPrice: "₹22,000",
        image: "src/assets/products_images/Industrial pH.png",
        rating: 5,
        features: [
            "Range: pH 0-14 | ORP ±2000 mV",
            "Accuracy: ±0.02 pH",
            "Output: 4-20 mA",
            "Response Time: 2-5 s",
            "Applications: Water treatment, chemical processing"
        ]
    },
    {
        id: 86,
        name: "Capacitive Level Transmitter",
        desc: "Industrial capacitive level transmitter for liquid and solid level measurement.",
        salePrice: "₹12,000",
        regPrice: "₹8,000",
        image: "src/assets/products_images/Capacitive Level Transmitter.png",
        rating: 5,
        features: [
            "Range: 0-5 m to 0-30 m",
            "Accuracy: ±0.5% FS",
            "Output: 4-20 mA",
            "Response Time: <1 s",
            "Applications: Water tanks, fuel tanks, chemical storage, silos"
        ]
    },
    {
        id: 87,
        name: "Ultrasonic Level Transmitter",
        desc: "Non-contact ultrasonic level sensor with 4-20 mA output for industrial applications.",
        salePrice: "₹12,500",
        regPrice: "₹10,000",
        image: "src/assets/products_images/Ultrasonic Level Transmitter.png",
        rating: 5,
        features: [
            "Range: 0.3 m - 15 m",
            "Accuracy: ±0.25% FS",
            "Output: 4-20 mA",
            "Response Time: 0.5-2 s",
            "Applications: Water treatment, sewage systems, silos, bulk solids"
        ]
    },
    {
        id: 88,
        name: "A3144 Hall Effect Sensor",
        desc: "Digital Hall sensor detecting magnetic fields above threshold.",
        salePrice: "₹250",
        regPrice: "₹100",
        image: "src/assets/products_images/A3144.png",
        rating: 4,
        features: [
            "Range: >35 Gauss",
            "Accuracy: ±5%",
            "Output: Digital (open-collector)",
            "Response Time: <5 µs",
            "Applications: Speed detection, RPM counters, door sensors"
        ]
    },
    {
        id: 89,
        name: "Turbine Flow Transmitter",
        desc: "Industrial turbine-based flow transmitter for liquid flow measurement.",
        salePrice: "₹22,000",
        regPrice: "₹15,000",
        image: "src/assets/products_images/Turbine Flow Transmitter.png",
        rating: 5,
        features: [
            "Range: 0.5-200 L/min (size dependent)",
            "Accuracy: ±0.5% FS",
            "Output: 4-20 mA + pulse output",
            "Response Time: <200 ms",
            "Applications: Fuel flow, process liquids, batching systems"
        ]
    }
];

const Sensors = () => {
    return (
        <section className="py-40 bg-slate-950 relative overflow-hidden">

            {/* Hexagon Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(6,182,212,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Smart Sensors</span>
                    </h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-lg">
                        A Complete Range of Smart Sensors Designed for Reliable and Scalable IoT Deployments
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* New Card Style Grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {sensors.map((item) => (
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

export default Sensors;