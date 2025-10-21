import React from "react";
import type { Book } from "../types";
import { BookItem } from "./BookItem";

interface Props {
  books: Book[];
  onDelete: (id: string) => Promise<void>;
  onToggleStatus?: (book: Book) => void | Promise<void>;
  title?: string;
  backgroundColor?: string;
}

export const BookList: React.FC<Props> = ({
  books,
  onDelete,
  onToggleStatus,
  title,
  backgroundColor = "#fff",
}) => {
  if (!books.length) return <p>Nenhum livro encontrado.</p>;

  return (
    <div
      style={{
        marginBottom: 24,
        padding: 12,
        borderRadius: 8,
        backgroundColor,
      }}
    >
      {title && <h3>{title}</h3>}
      {books.map((b) => (
        <BookItem
          key={b._id ?? b.title}
          book={b}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
};
