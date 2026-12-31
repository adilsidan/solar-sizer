export function calculateSolarSystem(appliances, settings) {
  const { backupHours, systemVoltage, batteryType, peakSunHours } = settings;

  // 1. Connected Load (W) — power used if everything runs at once
  const totalLoadW = appliances.reduce(
    (sum, item) => sum + item.watts * item.qty,
    0
  );

  // 2. Daily Energy (Wh) — total energy used in a day
  const dailyWh = appliances.reduce(
    (sum, item) => sum + item.watts * item.qty * item.hours,
    0
  );

  // 3. Inverter Size (VA) — 0.8 power factor + 25% surge margin
  const powerFactor = 0.8;
  const safetyMargin = 1.25;
  const inverterVA = Math.ceil((totalLoadW / powerFactor) * safetyMargin);

  // 4. Battery Bank (Ah) — DoD: 0.5 Lead-Acid, 0.8 LiFePO4; 0.85 inverter eff.
  const dod = batteryType === "lifepo4" ? 0.8 : 0.5;
  const inverterEfficiency = 0.85;
  const backupWh = totalLoadW * backupHours;
  const batteryAh = Math.ceil(
    backupWh / (systemVoltage * dod * inverterEfficiency)
  );

  // 5. Solar Array (W) — ~0.75 real-world efficiency (heat, dust, wiring)
  const systemLossFactor = 0.75;
  const solarWatts = Math.ceil(dailyWh / (peakSunHours * systemLossFactor));
  const panels400W = Math.ceil(solarWatts / 400);

  return {
    totalLoadW,
    dailyWh,
    dailyKwh: (dailyWh / 1000).toFixed(2),
    inverterVA,
    batteryAh,
    solarWatts,
    panels400W,
  };
}