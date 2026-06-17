import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function ApplicationTrend() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

    datasets: [
      {
        label: "Applications",
        data: [2, 4, 7, 10, 16, 19],
        borderColor: "#8B5CF6",
        backgroundColor: "#8B5CF6",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm mt-8">

      <h2 className="text-xl font-bold mb-6">
        Application Over Time
      </h2>

      <Line data={data} />

    </div>
  );
}