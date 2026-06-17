import { useState } from "react";

export default function AddApplication() {

  const [formData, setFormData] =
    useState({
      company: "",
      role: "",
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

    console.log(formData);
  };

  return (
    <div className="p-8">

      <div className="bg-white p-8 rounded-xl shadow max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Add Application
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="role"
            placeholder="Job Role"
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="status"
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
            className="bg-purple-600 text-white px-5 py-3 rounded-lg"
          >
            Save Application
          </button>

        </form>

      </div>

    </div>
  );
}