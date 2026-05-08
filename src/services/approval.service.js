import api from "./api";

export const approveContent =
  async (id) => {
    const response = await api.patch(
      `/content/${id}/approve`
    );

    return response.data;
  };

export const rejectContent =
  async (id, reason) => {
    const response = await api.patch(
      `/content/${id}/reject`,
      {
        reason,
      }
    );

    return response.data;
  };