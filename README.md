# Solar & Inverter Sizing Calculator

A lightweight, interactive electrical engineering web tool for sizing off-grid/backup solar, inverter, and battery systems.

**Live Demo:** [solar-sizer-topaz.vercel.app](https://solar-sizer-topaz.vercel.app/)

![Solar & Inverter Sizing Calculator Preview](./public/solarscreenshot.jpg)

## Features
- **Live Sizing Calculations:** Instant updates for Connected Load (W), Daily Energy (kWh/Wh), Inverter Rating (VA), Battery Capacity (Ah), and Solar Panel Array (W).
- **Market-Size Recommendations:** Suggests practical standard inverter VA and battery Ah ratings alongside exact calculated values.
- **Visual Energy Breakdown:** Stacked horizontal bar showing each appliance's share of daily energy consumption.
- **Quick-Add Presets:** One-click chips for common household appliances (LED Bulb, Ceiling Fan, Fridge, TV, Laptop, 1.5T AC).
- **Printable PDF Report:** Clean `@media print` stylesheet for exporting a summary sheet.

## Engineering Formulas
- **Inverter Size (VA):** `(Total Load W / 0.8 PF) × 1.25 surge margin`
- **Battery Bank (Ah):** `(Total Load W × Backup Hours) / (System Voltage × DoD × 0.85 inverter efficiency)`
  - Lead-Acid DoD: `50%` | LiFePO4 DoD: `80%`
- **Solar Array (W):** `Daily Wh / (Peak Sun Hours × 0.75 loss factor)`

## Tech Stack
- React + Vite (JavaScript)
- Pure CSS (responsive layout, glassmorphism cards, print stylesheet)
- Oxlint
- Deployed on Vercel