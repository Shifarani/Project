import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  {
    name: "Applied",
    value: 12,
  },
  {
    name: "Interview",
    value: 6,
  },
  {
    name: "Selected",
    value: 4,
  },
  {
    name: "Rejected",
    value: 2,
  },
];

const COLORS = [
  "#facc15",
  "#8b5cf6",
  "#22c55e",
  "#ef4444",
];

export default function Statistics() {
  return (
    <div className="p-8">

      <div className="bg-white rounded-2xl shadow p-8">

        <h1 className="text-3xl font-bold mb-6">
          Statistics
        </h1>

        <div className="h-[400px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                outerRadius={140}
                label
              >

                {data.map(
                  (entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[index]
                      }
                    />
                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}