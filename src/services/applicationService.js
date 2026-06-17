import axios from "axios";

const API_URL =
  "http://localhost:5000/api/applications";

const getToken = () => {
  return localStorage.getItem("token");
};

export const getApplications =
  async () => {
    const response =
      await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });

    return response.data;
  };

export const createApplication =
  async (applicationData) => {
    const response =
      await axios.post(
        API_URL,
        applicationData,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      );

    return response.data;
  };

export const updateApplication =
  async (id, applicationData) => {
    const response =
      await axios.put(
        `${API_URL}/${id}`,
        applicationData,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      );

    return response.data;
  };

export const deleteApplication =
  async (id) => {
    const response =
      await axios.delete(
        `${API_URL}/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${getToken()}`
          }
        }
      );

    return response.data;
  };