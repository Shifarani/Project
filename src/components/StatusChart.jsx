import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function StatusChart() {
  const data = {
    labels: [
      "Applied",
      "Interview",
      "Selected",
      "Rejected",
    ],

    datasets: [
      {
        data: [12, 6, 4, 2],
        backgroundColor: [
          "#8B5CF6",
          "#FBBF24",
          "#10B981",
          "#EF4444",
        ],

        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-bold mb-6">
        Application Status
      </h2>

      <Doughnut data={data} />

    </div>
  );
}