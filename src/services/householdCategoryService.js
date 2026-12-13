import api from "../api/api";

export const getAllHouseholdCategories = () => api.get("/household-categories/all");
export const createHouseholdCategory = (data) => api.post("/household-categories/save", data);
export const updateHouseholdCategory = (id, data) => api.put(`/household-categories/update/${id}`, data);
export const deleteHouseholdCategory = (id) => api.delete(`/household-categories/delete/${id}`);
