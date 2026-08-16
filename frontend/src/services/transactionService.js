import api from "./api";

export const getTransactions = () => api.get("/transactions").then((res) => res.data);

export const createTransaction = (transaction) => api.post("/transactions", transaction).then((res) => res.data);

export const updateTransaction = (id, transaction) =>
  api.put(`/transactions/${id}`, transaction).then((res) => res.data);

export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);
