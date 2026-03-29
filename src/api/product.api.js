import apiClient from "./client";

export const getProducts = () =>
  apiClient.get("/products").then((res) => res.data);

export const getProductById = (id) =>
  apiClient.get(`/products/${id}`).then((res) => res.data);

export const createProduct = (data) =>
  apiClient.post("/products", data).then((res) => res.data);

export const updateProduct = ({ id, ...data }) =>
  apiClient.put(`/products/${id}`, data).then((res) => res.data);

export const deleteProduct = (id) =>
  apiClient.delete(`/products/${id}`).then((res) => res.data);
