import { Request, Response } from "express";
import { getAllBooks, saveBooks } from "../services/fileDb";

// GET /
export function homePage(req: Request, res: Response) {
  res.render("index");
}

// GET /books
export function listBooks(req: Request, res: Response) {
  const books = getAllBooks();
  res.render("books", { books });
}

// GET /books/search
export function searchBooks(req: Request, res: Response) {
  const query = (req.query.name as string) || "";
  const allBooks = getAllBooks();

  const results = allBooks.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase())
  );

  res.render("search", { results, query });
}

// POST /books
export function addBook(req: Request, res: Response) {
  const books = getAllBooks();

  const newBook = {
    id: Date.now(),
    name: req.body.name,
    author: req.body.author,
    price: Number(req.body.price)
  };

  books.push(newBook);
  saveBooks(books);

  res.redirect("/books");   // back to books page
}
