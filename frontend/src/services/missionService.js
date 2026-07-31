import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

export async function sendMission(waypoints) {
  try {
    const response = await axios.post(
      `${API_URL}/mission`,
      waypoints
    );

    return response.data;

  } catch (error) {

    console.error("Mission Error:", error);

    return null;
  }
}