import { useEffect, useState } from "react";

export default function AlertPanel({
  battery,
  gps,
  signal,
}) {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const newAlerts = [];

    const time = new Date().toLocaleTimeString();

    if (battery < 15) {
      newAlerts.push({
        message: "🔴 Battery CRITICAL",
        color: "red",
      });
    } else if (battery < 25) {
      newAlerts.push({
        message: "🟡 Battery LOW",
        color: "orange",
      });
    }

    if (gps < 6) {
      newAlerts.push({
        message: "🟠 GPS LOST",
        color: "orange",
      });
    }

    if (signal < 40) {
      newAlerts.push({
        message: "🟠 Signal WEAK",
        color: "orange",
      });
    }

    if (newAlerts.length === 0) {
      newAlerts.push({
        message: "🟢 All Systems Normal",
        color: "green",
      });
    }

    setAlerts(
      newAlerts.map((alert) => ({
        ...alert,
        time,
      }))
    );
  }, [battery, gps, signal]);

  return (
    <div className="panel">
      <h3>Alerts</h3>

      {alerts.map((alert, index) => (
        <p
          key={index}
          style={{ color: alert.color }}
        >
          [{alert.time}] {alert.message}
        </p>
      ))}
    </div>
  );
}