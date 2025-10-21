import { useEffect, useState } from "react";
import type { Book } from "./types";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import * as api from "./api";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);

  // Carregar livros da API
  async function loadBooks() {
    try {
      const data = await api.fetchBooks();
      setBooks(data);
    } catch (err) {
      console.error("Erro ao carregar livros", err);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  // Adicionar livro
  const handleAdd = async (book: Omit<Book, "_id">) => {
    try {
      const newBook = await api.createBook(book);
      setBooks((prev) => [...prev, newBook]);
    } catch (err) {
      console.error("Erro ao adicionar livro", err);
    }
  };

  // Remover livro
  const handleDelete = async (id: string) => {
    try {
      await api.deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Erro ao remover livro", err);
    }
  };

  // Alternar status (somente estado local)
  const handleToggle = (book: Book) => {
    const updatedBook: Book = {
      ...book,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    };
    setBooks((prev) => prev.map((b) => (b._id === book._id ? updatedBook : b)));
  };

  // Separar por status
  const lidos = books.filter((b) => b.status === "Lido");
  const naoLidos = books.filter((b) => b.status === "Não lido");

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Catálogo de Livros</h1>

      <section style={{ marginBottom: 24 }}>
        <h2>Adicionar Livro</h2>
        <BookForm onAdd={handleAdd} />
      </section>

      <section style={{ marginBottom: 24 }}>
        <BookList
          books={naoLidos}
          onDelete={handleDelete}
          onToggleStatus={handleToggle}
          title="Livros Não Lidos"
          backgroundColor="#ffe6e6"
        />
      </section>

      <section>
        <BookList
          books={lidos}
          onDelete={handleDelete}
          onToggleStatus={handleToggle}
          title="Livros Lidos"
          backgroundColor="#e6ffe6"
        />
      </section>
    </div>
  );
}
