import api from "../api/api";

export const getAllEnrollmentOfficers = () => api.get("/enrollment-officers/all");
export const getEnrollmentOfficerById = (id) => api.get(`/enrollment-officers/${id}`);
export const createEnrollmentOfficer = (data) => api.post("/enrollment-officers/save", data);
export const updateEnrollmentOfficer = (id, data) => api.put(`/enrollment-officers/update/${id}`, data);
export const deleteEnrollmentOfficer = (id) => api.delete(`/enrollment-officers/delete/${id}`);
export const addHouseholdCategoryToEnrollmentOfficer = (enrollmentOfficerId, householdCategoryId) =>
  api.put(`/enrollment-officers/${enrollmentOfficerId}/household-categories/${householdCategoryId}`);
export const changeEnrollmentOfficerSector = (enrollmentOfficerId, sectorNumber) =>
  api.patch(`/enrollment-officers/${enrollmentOfficerId}/sector`, null, { params: { sectorNumber } });
