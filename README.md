<div align="center">

# 📡 VehiclePulse

**IoT Vehicle Telemetry Dashboard with Real-Time Gauges, GPS Tracking & Racing Simulator**

[![C++](https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)](https://isocpp.org/)
[![ESP32](https://img.shields.io/badge/ESP32-E7352C?style=for-the-badge&logo=espressif&logoColor=white)](https://www.espressif.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MQTT](https://img.shields.io/badge/MQTT-660066?style=for-the-badge&logo=mqtt&logoColor=white)](https://mqtt.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**Real ESP32 IoT firmware** with sensors + **Racing dashboard simulator** with live gauges.

[🎮 **Try the Simulator**](https://vehicle-pulse-elnoaman.vercel.app) | [📄 **Wiring Guide**](docs/wiring_diagram.md)

</div>

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────┐
│                  VehiclePulse                     │
├───────────────────┬──────────────────────────────┤
│   /firmware       │     /simulator               │
│   ESP32 IoT Node  │     Racing Dashboard Game    │
│                   │                              │
│  ┌─────────────┐  │  ┌──────────────────────────┐│
│  │ GPS Module  │  │  │  Simulated GPS Track     ││
│  │ NEO-6M     │  │  │  with position logging   ││
│  └─────────────┘  │  └──────────────────────────┘│
│  ┌─────────────┐  │  ┌──────────────────────────┐│
│  │ MPU6050    │  │  │  Simulated G-Force       ││
│  │ Accel/Gyro │  │  │  and tilt                ││
│  └─────────────┘  │  └──────────────────────────┘│
│  ┌─────────────┐  │  ┌──────────────────────────┐│
│  │ MQTT → WiFi│  │  │  WebSocket → Dashboard   ││
│  │ Streaming  │  │  │  same data format        ││
│  └─────────────┘  │  └──────────────────────────┘│
├───────────────────┴──────────────────────────────┤
│  Dashboard works with BOTH real ESP32 and sim    │
└──────────────────────────────────────────────────┘
```

---

## 🎮 Simulator — Racing Dashboard!

| Key | Action |
|-----|--------|
| W / ↑ | Accelerate |
| S / ↓ | Brake |
| A / ← | Steer left |
| D / → | Steer right |
| Space | Handbrake (drift!) |
| N | Toggle night mode |
| R | Reset trip |
| H | Toggle HUD style |

### Dashboard Gauges
- 🏎️ **Speedometer** — Animated needle (0-240 km/h)
- 🔄 **Tachometer** — RPM with redline warning
- ⛽ **Fuel Gauge** — Drains as you drive
- 🌡️ **Engine Temp** — Rises under load
- 📍 **GPS Mini-Map** — Trail of your drive
- ⚡ **G-Force Meter** — Lateral & longitudinal forces
- ⚠️ **Warning Lights** — Overspeed, overheat, low fuel

---

## 🔧 Firmware — Real IoT Sensor Node

### Components

| Component | Model | Purpose |
|-----------|-------|---------|
| ESP32 DevKit | v1 | Controller + WiFi |
| GPS | NEO-6M | Position & speed |
| IMU | MPU6050 | Acceleration & G-force |
| Temp Sensor | DS18B20 | Engine temperature sim |
| Potentiometer | 10K | Fuel level simulation |
| OLED Display | SSD1306 128x64 | Local dashboard |

### Data Streamed via MQTT

| Topic | Data | Rate |
|-------|------|------|
| `vehicle/speed` | km/h from GPS | 5 Hz |
| `vehicle/rpm` | Simulated RPM | 10 Hz |
| `vehicle/gps` | lat, lng | 1 Hz |
| `vehicle/imu` | accel x,y,z | 20 Hz |
| `vehicle/temp` | °C | 1 Hz |
| `vehicle/fuel` | 0-100% | 1 Hz |
| `vehicle/alerts` | JSON alerts | On event |

---

## 🚀 Quick Start

### Simulator
```bash
cd simulator
npm install
npm run dev
# Open http://localhost:5173 — race and watch the dashboard! 🏎️
```

### Firmware
```bash
pip install platformio
cd firmware
pio run -t upload
pio device monitor
```

---

## 📝 License
MIT License — see [LICENSE](LICENSE) file.

<div align="center">
Built by [Khaled Noaman](https://github.com/KHALEDNOAMAN) — Computer Engineering Student 🚀
</div>


## Overview
Real-time vehicle telemetry monitoring with gauges, GPS, and a racing simulator

## Features
- Speed/RPM/fuel gauges
- GPS tracking
- Engine diagnostics
- Racing simulator game

## Tech Stack
TypeScript, React, ESP32 (C++), WebSocket, Chart.js

## How It Works
ESP32 reads sensors (OBD-II, GPS) -> WebSocket -> React dashboard displays gauges

## Project Structure
- irmware/ (src/main.cpp, sensors/, comms/)
- simulator/ (src/pages/, components/)
- docs/

## Future
Mobile app, CAN bus decoder, trip history, ML anomaly detection

## Screenshots
[ASCII Mockup of Gauge Dashboard]