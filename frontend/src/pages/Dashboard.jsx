import useTelemetry from "../hooks/useTelemetry";

import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import TelemetryCard from "../components/TelemetryCard";
import AlertPanel from "../components/AlertPanel";
import MissionLog from "../components/MissionLog";
import MissionControls from "../components/MissionControls";

export default function Dashboard() {
  const telemetry = useTelemetry();

  return (
    <div className="container">
      <Sidebar />

      <main className="content">
        <MapView />

        <div className="telemetry">

          <TelemetryCard
            title="Altitude"
            value={`${telemetry.altitude} m`}
          />

          <TelemetryCard
            title="Airspeed"
            value={`${telemetry.speed} km/h`}
          />

          <TelemetryCard
            title="Ground Speed"
            value={`${telemetry.groundSpeed} km/h`}
          />

          <TelemetryCard
            title="Battery"
            value={`${telemetry.battery.toFixed(1)} %`}
          />

          <TelemetryCard
            title="Battery Voltage"
            value={`${telemetry.batteryVoltage} V`}
          />

          <TelemetryCard
            title="Flight Time"
            value={`${telemetry.flightTime} min`}
          />

          <TelemetryCard
            title="GPS"
            value={`${telemetry.gps} Satellites`}
          />

          <TelemetryCard
            title="Flight Mode"
            value={telemetry.flightMode}
          />

          <TelemetryCard
            title="Signal Strength"
            value={`${telemetry.signal}%`}
          />

        </div>
        <MissionControls />
        <div className="bottom">
          <AlertPanel
          battery={telemetry.battery}
          gps={telemetry.gps}
          signal={telemetry.signal}
          />

          <MissionLog telemetry={telemetry} />
        </div>
      </main>
    </div>
  );
}