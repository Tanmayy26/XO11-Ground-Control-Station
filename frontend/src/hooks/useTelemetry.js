import { useEffect, useState } from "react";
import { getTelemetry } from "../services/telemetryService";

export default function useTelemetry() {
  const [telemetry, setTelemetry] = useState({
    altitude: 0,
  speed: 0,
  battery: 100,
  gps: 0,
  latitude: 28.6139,
  longitude: 77.2090,
  heading: 0,
});

  useEffect(() => {
    const fetchTelemetry = async () => {
      const data = await getTelemetry();
      setTelemetry(data);
    };

    fetchTelemetry();

    const interval = setInterval(fetchTelemetry, 1000);

    return () => clearInterval(interval);
  }, []);

  return telemetry;
}