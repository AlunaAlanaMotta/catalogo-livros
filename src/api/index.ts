import axios from "axios";
import type { Book } from "../types";

export const API_BASE_URL =
  "https://crudcrud.com/api/2273ed5f10e94406891ffbac4bba5680/livros";

export const api = axios.create({ baseURL: API_BASE_URL });

export async function fetchBooks(): Promise<Book[]> {
  const res = await api.get("/");
  return res.data;
}

export async function createBook(book: Omit<Book, "_id">): Promise<Book> {
  const res = await api.post("/", book);
  return res.data;
}

export async function deleteBook(id: string): Promise<void> {
  await api.delete(`/${id}`);
}
