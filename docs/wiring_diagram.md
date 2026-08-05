# Wiring Diagram — VehiclePulse IoT Telemetry

## System Overview

```
                    ┌─────────────┐
                    │  Cloud/MQTT │
                    │   Broker    │
                    └──────┬──────┘
                           │ WiFi
                    ┌──────┴──────┐
                    │   ESP32     │
                    │  DevKit V1  │
                    └──┬──┬──┬───┘
                 ┌─────┘  │  └─────┐
           ┌─────┴───┐ ┌──┴──┐ ┌──┴────┐
           │ GPS     │ │OLED │ │Sensors│
           │ NEO-6M  │ │128x64│ │IMU+Temp│
           └─────────┘ └─────┘ └───────┘
```

## ESP32 Pin Mapping

### GPS Module (NEO-6M)
| GPS Pin | ESP32 GPIO | Function |
|---------|-----------|----------|
| TX | GPIO 16 (RX2) | GPS data output |
| RX | GPIO 17 (TX2) | GPS commands |
| VCC | 3.3V | Power |
| GND | GND | Ground |

### IMU (MPU6050)
| MPU Pin | ESP32 GPIO | Function |
|---------|-----------|----------|
| SDA | GPIO 21 | I2C Data |
| SCL | GPIO 22 | I2C Clock |
| VCC | 3.3V | Power |
| GND | GND | Ground |

### OLED Display (SSD1306 128x64)
| OLED Pin | ESP32 GPIO | Function |
|----------|-----------|----------|
| SDA | GPIO 21 (shared) | I2C Data |
| SCL | GPIO 22 (shared) | I2C Clock |
| VCC | 3.3V | Power |
| GND | GND | Ground |

### Temperature Sensor (DS18B20)
| DS18B20 Pin | ESP32 GPIO | Notes |
|-------------|-----------|-------|
| Data | GPIO 4 | With 4.7K pull-up |
| VCC | 3.3V | Power |
| GND | GND | Ground |

### Analog Inputs
| Sensor | ESP32 GPIO | Function |
|--------|-----------|----------|
| Fuel Potentiometer | GPIO 34 | Fuel level sim |
| Battery Voltage | GPIO 35 | Via voltage divider |

### Status LEDs
| LED | ESP32 GPIO | Meaning |
|-----|-----------|---------|
| WiFi | GPIO 2 (built-in) | WiFi connected |
| MQTT | GPIO 15 | MQTT connected |
| GPS | GPIO 13 | GPS has fix |

## Parts List (BOM)

| # | Component | Model | Qty | Cost |
|---|-----------|-------|-----|------|
| 1 | Controller | ESP32 DevKit V1 | 1 | $6 |
| 2 | GPS Module | NEO-6M with antenna | 1 | $8 |
| 3 | IMU Sensor | MPU6050 | 1 | $3 |
| 4 | OLED Display | SSD1306 0.96" 128x64 | 1 | $4 |
| 5 | Temp Sensor | DS18B20 waterproof | 1 | $2 |
| 6 | Potentiometer | 10K linear | 1 | $1 |
| 7 | Resistor | 4.7K (DS18B20 pull-up) | 1 | $0.1 |
| 8 | LEDs | 3mm (green, yellow) | 2 | $0.5 |
| 9 | Breadboard + Wires | Jumpers | 1 set | $3 |
| | | | **Total** | **~$28** |
