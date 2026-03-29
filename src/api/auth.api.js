import apiClient from "./client";

export const loginRequest = (data) =>
  apiClient.post("/auth/login", data).then((res) => res.data);

export const registerRequest = (data) =>
  apiClient.post("/auth/register", data).then((res) => res.data);
