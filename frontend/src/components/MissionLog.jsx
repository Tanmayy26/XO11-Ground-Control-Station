import { useEffect, useState } from "react";

export default function MissionLog({ telemetry }) {

  const [logs, setLogs] = useState([]);

  useEffect(() => {

    const time = new Date().toLocaleTimeString();

    setLogs(prev => {

      const updated = [...prev];

      if (updated.length === 0) {
        updated.push({ time, message: "UAV Connected" });
        updated.push({ time, message: "GPS Lock Acquired" });
        updated.push({ time, message: "Mission Ready" });
      }

      if (telemetry.battery < 25) {
        updated.push({
          time,
          message: "Battery Low"
        });
      }

      if (telemetry.gps < 6) {
        updated.push({
          time,
          message: "GPS Lost"
        });
      }

      if (telemetry.signal < 40) {
        updated.push({
          time,
          message: "Signal Weak"
        });
      }

      return updated.slice(-15);

    });

  }, [telemetry]);

  const exportLog = () => {

    const text = logs
      .map(log => `[${log.time}] ${log.message}`)
      .join("\n");

    const blob = new Blob([text], {
      type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "mission_log.txt";
    link.click();

    URL.revokeObjectURL(url);

  };

  return (

    <div className="panel">

      <h3>Mission Log</h3>

      <button
        className="exportButton"
        onClick={exportLog}
      >
        Export Log
      </button>

      <ul
        style={{
          maxHeight: "180px",
          overflowY: "auto"
        }}
      >
        {logs.map((log, index) => (
          <li key={index}>
            [{log.time}] {log.message}
          </li>
        ))}
      </ul>

    </div>

  );

}