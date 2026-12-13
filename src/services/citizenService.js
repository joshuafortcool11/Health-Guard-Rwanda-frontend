import api from "../api/api";

export const getAllCitizens = () => api.get("/citizens/all");
export const getCitizenById = (id) => api.get(`/citizens/${id}`);
export const createCitizen = (data) => api.post("/citizens/save", data);
export const updateCitizen = (id, data) => api.put(`/citizens/update/${id}`, data);
export const deleteCitizen = (id) => api.delete(`/citizens/delete/${id}`);
export const getCitizensByVillage = (village) => api.get("/citizens/by-village", { params: { village } });
export const getCitizensOfEnrollmentOfficer = (enrollmentOfficerId) =>
  api.get(`/citizens/of-enrollment-officer/${enrollmentOfficerId}`);
