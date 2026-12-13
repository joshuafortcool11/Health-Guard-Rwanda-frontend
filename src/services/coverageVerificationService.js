import api from "../api/api";

export const saveCoverageVerification = (enrollmentId, data) =>
  api.post("/coverage-verifications/save", data, { params: { enrollmentId } });
export const getCoverageVerificationsOfCitizen = (nationalId) =>
  api.get(`/coverage-verifications/citizen/${nationalId}`);
export const deleteCoverageVerification = (id) => api.delete(`/coverage-verifications/delete/${id}`);
