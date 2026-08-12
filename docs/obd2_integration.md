# OBD-II Integration Guide

## Supported PIDs
| PID | Description | Formula |
|-----|-------------|--------|
| 0x0C | Engine RPM | ((A*256)+B)/4 |
| 0x0D | Vehicle Speed | A |
| 0x05 | Coolant Temp | A - 40 |
| 0x2F | Fuel Level | (100/255)*A |

## Connection
Use ELM327 Bluetooth adapter with ESP32 BluetoothSerial