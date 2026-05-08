import api from "./api";

export const uploadContent =
  async (formData) => {
    const response = await api.post(
      "/content/upload",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    return response.data;
  };

export const getTeacherContent =
  async () => {
    const response = await api.get(
      "/content/my-content"
    );

    return response.data;
  };

export const getAllContent =
  async () => {
    const response = await api.get(
      "/content"
    );

    return response.data;
  };

export const getPendingContent =
  async () => {
    const response = await api.get(
      "/content/pending"
    );

    return response.data;
  };

export const getLiveContent =
  async (teacherId) => {
    const response = await api.get(
      `/live/${teacherId}`
    );

    return response.data;
  };

export const deleteContent =
  async (id) => {
    const response = await api.delete(
      `/content/${id}`
    );

    return response.data;
  };