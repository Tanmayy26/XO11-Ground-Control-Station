import {
  Line
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function TelemetryChart({ title, dataPoints }) {

  const data = {

    labels: dataPoints.map((_, index) => index + 1),

    datasets: [
      {
        label: title,
        data: dataPoints,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,.2)",
        tension: .4,
      },
    ],
  };

  return (
    <div className="chartCard">
      <h3>{title}</h3>

      <Line data={data}/>
    </div>
  );
}