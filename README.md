# Solar & Inverter Sizing Calculator

A lightweight, interactive electrical engineering web tool for sizing **backup/hybrid** solar, inverter, and battery systems.

**Live Demo:** [solar-sizer-topaz.vercel.app](https://solar-sizer-topaz.vercel.app/)

![Solar & Inverter Sizing Calculator Preview](./public/solarscreenshot.png)

## Features
- **Live Sizing Calculations:** Instant updates for Connected Load (W), Daily Energy (kWh/Wh), Inverter Rating (VA), Battery Capacity (Ah), and Solar Panel Array (W).
- **Market-Size Recommendations:** Suggests practical standard inverter VA and battery Ah ratings alongside exact calculated values.
- **Visual Energy Breakdown:** Stacked horizontal bar showing each appliance's share of daily energy consumption.
- **Quick-Add Presets:** One-click chips for common household appliances (LED Bulb, Ceiling Fan, Fridge, TV, Laptop, 1.5T AC).
- **Printable PDF Report:** Clean `@media print` stylesheet for exporting a summary sheet.

## Engineering Formulas
- **Inverter Size (VA):** `(Total Load W / 0.8 PF) × 1.25 safety margin`
- **Battery Bank (Ah):** `(Total Load W × Backup Hours) / (System Voltage × DoD × 0.85 inverter efficiency)`
  - *Note:* Assumes every connected appliance runs continuously for the entire backup period—a conservative worst-case choice.
  - Lead-Acid DoD: `50%` | LiFePO4 DoD: `80%`
- **Solar Array (W):** `Daily Wh / (Peak Sun Hours × 0.75 loss factor)`

## Assumptions
- **Power Factor (0.8):** Typical lagging PF estimate for mixed residential loads (fans, LED drivers, electronics) to convert real power (W) into apparent power (VA).
- **Safety Margin (1.25×):** Keeps the inverter running at or below ~80% of its rated capacity during continuous load, leaving headroom for minor fluctuations and heat.
- **Inverter Efficiency (0.85):** Accounts for typical DC-to-AC conversion losses when discharging the battery bank.
- **Solar System Loss Factor (0.75):** Accounts for combined real-world derating—panel temperature rise, dust, wiring losses, and inverter/controller inefficiencies.
- **Peak Sun Hours (5 hrs default):** A typical baseline for sunny regions; editable in the UI to match your local climate.

## Limitations
This tool is designed for **backup/hybrid** preliminary sizing and does **not** currently model:
- **Motor Startup / Inrush Surge:** Inductive loads (AC compressors, refrigerators, water pumps) can draw several times their running wattage at startup. Per-appliance surge multipliers are not included yet.
- **Full Off-Grid Sizing:** Does not factor in multi-day autonomy (cloudy days) or battery charging efficiency losses.
- **Balance of System (BOS):** Does not size charge controllers (MPPT/PWM voltage & current limits), cable gauges, voltage drop, or DC/AC protection (MCBs/fuses).

## Tech Stack
- React + Vite (JavaScript)
- Pure CSS (responsive layout, glassmorphism cards, print stylesheet)
- Oxlint
- Deployed on Vercel