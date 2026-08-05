#pragma once

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include "config.h"

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64

class DisplayHandler {
public:
    bool init() {
        display = new Adafruit_SSD1306(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);
        if(!display->begin(SSD1306_SWITCHCAPVCC, OLED_I2C_ADDRESS)) {
            return false;
        }
        display->clearDisplay();
        display->setTextSize(1);
        display->setTextColor(SSD1306_WHITE);
        display->setCursor(0,0);
        display->println("VehiclePulse Init");
        display->display();
        return true;
    }

    void showDashboard(float speed, float rpm, float temp, float fuel) {
        display->clearDisplay();
        
        display->setTextSize(2);
        display->setCursor(0, 0);
        display->print(speed, 0);
        display->print(" kmh");

        display->setTextSize(1);
        display->setCursor(0, 20);
        display->print("RPM: ");
        display->print(rpm, 0);

        display->setCursor(0, 30);
        display->print("Temp: ");
        display->print(temp, 1);
        display->print(" C");

        display->setCursor(0, 40);
        display->print("Fuel: ");
        display->print(fuel, 1);
        display->print(" %");

        // Bar graph for RPM
        int barWidth = map(rpm, 0, 6500, 0, SCREEN_WIDTH);
        display->fillRect(0, 50, barWidth, 10, SSD1306_WHITE);
        display->drawRect(0, 50, SCREEN_WIDTH, 10, SSD1306_WHITE);

        display->display();
    }

    void showAlert(const String& message) {
        display->clearDisplay();
        display->setTextSize(2);
        display->setCursor(0, 20);
        display->println("! ALERT !");
        display->setTextSize(1);
        display->setCursor(0, 40);
        display->println(message);
        display->display();
    }

    void showGPS(float lat, float lng, int sats) {
        display->clearDisplay();
        display->setTextSize(1);
        display->setCursor(0, 0);
        display->println("GPS INFO:");
        display->print("Lat: "); display->println(lat, 6);
        display->print("Lng: "); display->println(lng, 6);
        display->print("Sats: "); display->println(sats);
        display->display();
    }

private:
    Adafruit_SSD1306* display;
};
