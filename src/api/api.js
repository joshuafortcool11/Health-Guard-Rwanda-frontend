import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8085/api",
});

// Turns an Axios error into a sentence we can show to the user
export function readError(error) {
  if (error.response) {
    const data = error.response.data;
    const text = typeof data === "string" ? data : JSON.stringify(data);
    return error.response.status + ": " + text;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

export function readMessage(data, fallback) {
  if (typeof data === "string" && data.trim() !== "") {
    return data;
  }
  return fallback;
}

export default api;
