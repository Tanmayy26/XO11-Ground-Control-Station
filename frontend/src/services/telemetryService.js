import axios from "axios";

export async function getTelemetry() {
  try {
    const response = await axios.get("http://127.0.0.1:5000/telemetry");
    return response.data;
  } catch (error) {
    console.error("Error fetching telemetry:", error);

    return {
  altitude: 0,
  speed: 0,
  battery: 0,
  gps: 0,
  latitude: 28.6139,
  longitude: 77.2090,
  heading: 0,
};
  }
}