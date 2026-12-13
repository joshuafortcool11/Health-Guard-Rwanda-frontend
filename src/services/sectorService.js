import api from "../api/api";

export const getAllSectors = () => api.get("/sectors/all");
export const getFreeSectors = () => api.get("/sectors/free");
export const createSector = (data) => api.post("/sectors/save", data);
export const updateSector = (id, data) => api.put(`/sectors/update/${id}`, data);
export const deleteSector = (id) => api.delete(`/sectors/delete/${id}`);
