import api from "../api/api";

export const getAllEnrollments = () => api.get("/enrollments/all");
export const getEnrollmentById = (id) => api.get(`/enrollments/${id}`);
export const createEnrollment = (data) => api.post("/enrollments/save", data);
export const deleteEnrollment = (id) => api.delete(`/enrollments/delete/${id}`);
export const getEnrollmentsByStatus = (status) => api.get("/enrollments/by-status", { params: { status } });
export const updateEnrollmentStatus = (id, status) =>
  api.patch(`/enrollments/${id}/status`, null, { params: { status } });
export const getEnrollmentsBetween = (start, end) => api.get("/enrollments/between", { params: { start, end } });
export const getEnrollmentStatsByStatus = () => api.get("/enrollments/stats/by-status");
