import { useState } from "react";
import { Link } from "react-router-dom";

import SearchFilter from "../components/SearchFilter";

export default function Applications() {

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const applications = [
    {
      id: 1,
      company: "Google",
      role: "Frontend Intern",
      status: "Applied",
    },
    {
      id: 2,
      company: "Microsoft",
      role: "SDE Intern",
      status: "Interview",
    },
    {
      id: 3,
      company: "Amazon",
      role: "Software Engineer",
      status: "Selected",
    },
  ];

  const filtered =
    applications.filter((app) => {

      const companyMatch =
        app.company
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const statusMatch =
        status === ""
          ? true
          : app.status === status;

      return (
        companyMatch &&
        statusMatch
      );
    });

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Applications
        </h1>

        <Link
          to="/add-application"
          className="bg-purple-600 text-white px-5 py-3 rounded-lg"
        >
          Add Application
        </Link>

      </div>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="p-4">
                Company
              </th>

              <th>
                Role
              </th>

              <th>
                Status
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map(
              (app) => (
                <tr
                  key={app.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {app.company}
                  </td>

                  <td>
                    {app.role}
                  </td>

                  <td>
                    {app.status}
                  </td>

                  <td>

                    <Link
                      to={`/edit-application/${app.id}`}
                      className="text-blue-600 mr-3"
                    >
                      Edit
                    </Link>

                    <button className="text-red-600">
                      Delete
                    </button>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}