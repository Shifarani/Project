import { CalendarDays } from "lucide-react";

export default function InterviewCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm">

      <h2 className="text-xl font-bold mb-6">
        Upcoming Interviews
      </h2>

      <div className="space-y-5">

        <div className="border-b pb-4">

          <h3 className="font-semibold">
            Microsoft
          </h3>

          <p className="text-gray-500">
            Software Engineering Intern
          </p>

          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            28 May 2024 • 11:00 AM
          </div>

        </div>

        <div>

          <h3 className="font-semibold">
            Google
          </h3>

          <p className="text-gray-500">
            Frontend Developer Intern
          </p>

          <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
            <CalendarDays size={16} />
            30 May 2024 • 02:00 PM
          </div>

        </div>

      </div>

    </div>
  );
}