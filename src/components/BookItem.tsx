import React from "react";
import type { BookItemProps } from "../types";

export const BookItem: React.FC<BookItemProps> = ({
  book,
  onDelete,
  onToggleStatus,
}) => {
  const handleDelete = () => {
    if (!book._id) return;
    onDelete(book._id);
  };

  const handleToggle = () => {
    if (!onToggleStatus) return;
    onToggleStatus(book); // envia livro original, sem inverter aqui
  };

  const toggleButtonStyle = {
    backgroundColor: book.status === "Lido" ? "#4caf50" : "#f44336",
    color: "white",
    border: "none",
    padding: "6px 12px",
    marginRight: 8,
    borderRadius: 4,
    cursor: "pointer",
  };

  const deleteButtonStyle = {
    backgroundColor: "#777",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: 4,
    cursor: "pointer",
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: 12,
        borderRadius: 6,
        marginBottom: 8,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h3>{book.title}</h3>
        <p>
          <strong>Autor:</strong> {book.author}
        </p>
        <p>
          <strong>Status:</strong> {book.status}
        </p>
      </div>
      <div>
        <button style={toggleButtonStyle} onClick={handleToggle}>
          {book.status === "Lido" ? "Marcar Não lido" : "Marcar Lido"}
        </button>
        <button style={deleteButtonStyle} onClick={handleDelete}>
          Remover
        </button>
      </div>
    </div>
  );
};
