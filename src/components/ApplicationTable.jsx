const applications = [
  {
    company: "Google",
    role: "Frontend Intern",
    status: "Applied",
  },
  {
    company: "Microsoft",
    role: "SDE Intern",
    status: "Interview",
  },
  {
    company: "Amazon",
    role: "Software Engineer",
    status: "Selected",
  },
];

export default function ApplicationTable({ searchTerm }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "Applied":
        return "bg-yellow-100 text-yellow-700";

      case "Interview":
        return "bg-purple-100 text-purple-700";

      case "Selected":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredApplications = applications.filter((item) =>
    item.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6">

      {/* Heading */}
      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold text-gray-800">
          Recent Applications
        </h2>

        <button className="text-purple-600 font-medium hover:text-purple-800">
          View All
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b border-gray-200 text-gray-500">

              <th className="text-left py-4 font-semibold">
                Company
              </th>

              <th className="text-left py-4 font-semibold">
                Role
              </th>

              <th className="text-left py-4 font-semibold">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredApplications.length > 0 ? (
              filteredApplications.map((item, index) => (

                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50 transition"
                >

                  <td className="py-5 font-medium text-gray-800">
                    {item.company}
                  </td>

                  <td className="text-gray-600">
                    {item.role}
                  </td>

                  <td>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>

                  </td>

                </tr>

              ))
            ) : (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-8 text-gray-500"
                >
                  No applications found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}