export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: "Lido" | "Não lido";
}

export interface BookItemProps {
  book: Book;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus?: (book: Book) => void | Promise<void>;
}

export interface BookFormProps {
  onAdd: (book: Omit<Book, "_id">) => Promise<void>;
}
