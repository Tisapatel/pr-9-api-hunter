import API from "./api";

export const fetchBooks = () => API.get("/books");
export const createBook = (data) => API.post("/books", data);
export const deleteBook = (id) => API.delete(`/books/${id}`);
