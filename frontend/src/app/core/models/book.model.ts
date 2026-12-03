export interface Category {
  id?: number;
  name: string;
  description?: string;
}

export interface Book {
  id?: number;
  title: string;
  author: string;
  isbn?: string;
  publicationYear: number;
  available: boolean;
  category?: Category | null;
}

export interface Loan {
  id?: number;
  book: Book;
  borrowerName: string;
  loanDate: string;
  returnDate?: string | null;
  active: boolean;
}

export interface ApiError {
  timestamp?: string;
  status?: number;
  error?: string;
  message: string;
}
