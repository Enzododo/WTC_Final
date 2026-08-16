import api from "./api";

// Categories are managed directly in the database, not through the UI.
// This is the only category operation the frontend needs: populating the
// category dropdown on the Transactions page.
export const getCategories = () => api.get("/categories").then((res) => res.data);
