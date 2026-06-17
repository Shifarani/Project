import { useState } from "react";

export default function EditApplication() {

  const [formData, setFormData] =
    useState({
      company: "Google",
      role: "Frontend Intern",
      status: "Applied",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Application Updated Successfully");

  console.log("Updated:", formData);
};

  return (
    <div className="p-8">

      <div className="bg-white p-8 rounded-xl shadow max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Edit Application
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          >

            <option>
              Applied
            </option>

            <option>
              Interview
            </option>

            <option>
              Selected
            </option>

            <option>
              Rejected
            </option>

          </select>

          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-3 rounded-lg"
          >
            Update Application
          </button>

        </form>

      </div>

    </div>
  );
}