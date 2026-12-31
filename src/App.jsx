import { useState } from "react";
import { calculateSolarSystem } from "./utils/solarMath";
import "./App.css";

const DEFAULT_APPLIANCES = [
  { id: 1, name: "LED Bulb", watts: 10, qty: 2, hours: 6 },
  { id: 2, name: "Ceiling Fan", watts: 75, qty: 2, hours: 8 },
  { id: 3, name: "Wi-Fi Router", watts: 15, qty: 1, hours: 24 },
];

const PRESETS = [
  { name: "LED Bulb", watts: 10, qty: 1, hours: 6 },
  { name: "Ceiling Fan", watts: 75, qty: 1, hours: 8 },
  { name: "Fridge", watts: 150, qty: 1, hours: 24 },
  { name: "LED TV", watts: 100, qty: 1, hours: 4 },
  { name: "Laptop", watts: 65, qty: 1, hours: 6 },
  { name: "1.5T AC", watts: 1500, qty: 1, hours: 6 },
];

const BAR_COLORS = ["#2563eb", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444", "#06b6d4"];

function getStandardInverter(va) {
  const sizes = [500, 600, 800, 1000, 1500, 2000, 3000, 5000, 7500, 10000];
  return sizes.find((s) => s >= va) || `${Math.ceil(va / 1000) * 1000}`;
}

function getStandardBattery(ah) {
  const sizes = [40, 75, 100, 120, 150, 180, 200, 220, 250];
  return sizes.find((s) => s >= ah) || `${Math.ceil(ah / 50) * 50}`;
}

function App() {
  const [appliances, setAppliances] = useState(DEFAULT_APPLIANCES);
  const [settings, setSettings] = useState({
    backupHours: 4,
    systemVoltage: 12,
    batteryType: "lead-acid",
    peakSunHours: 5,
  });

  const [newItem, setNewItem] = useState({
    name: "",
    watts: "",
    qty: 1,
    hours: 4,
  });

  const results = calculateSolarSystem(appliances, settings);
  const recInverter = getStandardInverter(results.inverterVA);
  const recBattery = getStandardBattery(results.batteryAh);

  function addAppliance(e) {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.watts) return;

    setAppliances([
      ...appliances,
      {
        id: Date.now(),
        name: newItem.name.trim(),
        watts: Number(newItem.watts),
        qty: Number(newItem.qty) || 1,
        hours: Number(newItem.hours) || 0,
      },
    ]);
    setNewItem({ name: "", watts: "", qty: 1, hours: 4 });
  }

  function addPreset(preset) {
    setAppliances([...appliances, { ...preset, id: Date.now() }]);
  }

  function removeAppliance(id) {
    setAppliances(appliances.filter((item) => item.id !== id));
  }

  function updateSetting(key, value) {
    setSettings({ ...settings, [key]: value });
  }

  return (
    <div className="container">
      <header className="hero">
        <div className="hero-top">
          <span className="badge">EEE Sizing Tool • v1.0</span>
          <button className="btn-print no-print" onClick={() => window.print()}>
            Print / Save PDF
          </button>
        </div>
        <h1>Solar &amp; Inverter Sizing Calculator</h1>
        <p>Add your appliances and tune system parameters to size a real-world setup.</p>
      </header>

      {/* Results Dashboard */}
      <section className="results-grid">
        <div className="card highlight accent-slate">
  <span className="label">Connected Load</span>
  <strong>{results.totalLoadW} W</strong>
  <small>Peak simultaneous draw</small>
</div>
<div className="card highlight accent-purple">
  <span className="label">Daily Energy</span>
  <strong>{results.dailyKwh} kWh</strong>
  <small>{results.dailyWh} Wh / day</small>
</div>
        <div className="card highlight accent-blue">
          <span className="label">Inverter Size</span>
          <strong>{results.inverterVA} VA</strong>
          <small>Std. market: ~{recInverter} VA</small>
        </div>
        <div className="card highlight accent-green">
          <span className="label">Battery ({settings.systemVoltage}V)</span>
          <strong>{results.batteryAh} Ah</strong>
          <small>Std. market: ~{recBattery} Ah</small>
        </div>
        <div className="card highlight accent-amber">
          <span className="label">Solar Array</span>
          <strong>{results.solarWatts} W</strong>
          <small>~{results.panels400W} × 400W panels</small>
        </div>
      </section>

      {/* Energy Breakdown Bar */}
      {results.dailyWh > 0 && (
        <section className="panel">
          <div className="panel-head">
            <h2>Daily Energy Breakdown</h2>
            <span className="muted-tag">{results.dailyWh} Wh total</span>
          </div>
          <div className="breakdown-bar">
            {appliances.map((item, idx) => {
              const wh = item.watts * item.qty * item.hours;
              const pct = ((wh / results.dailyWh) * 100).toFixed(1);
              return (
                <div
                  key={item.id}
                  className="bar-segment"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: BAR_COLORS[idx % BAR_COLORS.length],
                  }}
                  title={`${item.name}: ${wh} Wh (${pct}%)`}
                />
              );
            })}
          </div>
          <div className="legend">
            {appliances.map((item, idx) => {
              const wh = item.watts * item.qty * item.hours;
              const pct = ((wh / results.dailyWh) * 100).toFixed(0);
              return (
                <span key={item.id} className="legend-item">
                  <span
                    className="dot"
                    style={{ backgroundColor: BAR_COLORS[idx % BAR_COLORS.length] }}
                  />
                  {item.name} ({pct}%)
                </span>
              );
            })}
          </div>
        </section>
      )}

      {/* System Settings */}
      <section className="panel">
        <h2>System Settings</h2>
        <div className="settings-grid">
          <label>
            Backup Hours
            <input
              type="number"
              min="1"
              max="24"
              value={settings.backupHours}
              onChange={(e) => updateSetting("backupHours", Number(e.target.value))}
            />
          </label>
          <label>
            System Voltage
            <select
              value={settings.systemVoltage}
              onChange={(e) => updateSetting("systemVoltage", Number(e.target.value))}
            >
              <option value={12}>12V</option>
              <option value={24}>24V</option>
              <option value={48}>48V</option>
            </select>
          </label>
          <label>
            Battery Type
            <select
              value={settings.batteryType}
              onChange={(e) => updateSetting("batteryType", e.target.value)}
            >
              <option value="lead-acid">Lead-Acid (50% DoD)</option>
              <option value="lifepo4">LiFePO4 (80% DoD)</option>
            </select>
          </label>
          <label>
            Peak Sun Hours
            <input
              type="number"
              min="1"
              max="10"
              step="0.5"
              value={settings.peakSunHours}
              onChange={(e) => updateSetting("peakSunHours", Number(e.target.value))}
            />
          </label>
        </div>
      </section>

      {/* Appliance List */}
      <section className="panel">
        <h2>Appliances</h2>

        <div className="preset-row no-print">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              className="chip"
              onClick={() => addPreset(preset)}
            >
              + {preset.name} ({preset.watts}W)
            </button>
          ))}
        </div>

        <form onSubmit={addAppliance} className="add-form no-print">
          <input
            type="text"
            placeholder="Appliance (e.g., Fridge)"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="Watts"
            min="1"
            value={newItem.watts}
            onChange={(e) => setNewItem({ ...newItem, watts: e.target.value })}
          />
          <input
            type="number"
            placeholder="Qty"
            min="1"
            value={newItem.qty}
            onChange={(e) => setNewItem({ ...newItem, qty: e.target.value })}
          />
          <input
            type="number"
            placeholder="Hrs/day"
            min="0"
            max="24"
            value={newItem.hours}
            onChange={(e) => setNewItem({ ...newItem, hours: e.target.value })}
          />
          <button type="submit">Add</button>
        </form>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Appliance</th>
              <th>Watts</th>
              <th>Qty</th>
              <th>Hrs/day</th>
              <th>Wh/day</th>
              <th className="no-print"></th>
            </tr>
          </thead>
          <tbody>
            {appliances.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.watts} W</td>
                <td>{item.qty}</td>
                <td>{item.hours}</td>
                <td>{item.watts * item.qty * item.hours} Wh</td>
                <td className="no-print">
                  <button
                    className="btn-remove"
                    onClick={() => removeAppliance(item.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </section>
    </div>
  );
}

export default App;