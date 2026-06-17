export default function StatsCard({
  title,
  value,
  color,
  icon,
}) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-gray-400">
            {title}
          </h3>

          <h1 className={`text-4xl font-bold mt-3 ${color}`}>
            {value}
          </h1>

        </div>

        <div className="bg-purple-100 p-4 rounded-2xl">
          {icon}
        </div>

      </div>

    </div>
  );
}