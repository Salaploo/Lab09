import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "books.json");

export function readBooks() {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
  }

  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function addBook(bookName: string) {
  const books = readBooks();

  const newBook = {
    bookNo: books.length ? books[books.length - 1].bookNo + 1 : 1,
    bookName
  };

  books.push(newBook);

  fs.writeFileSync(filePath, JSON.stringify(books, null, 2));
}

export function deleteBook(bookNo: number) {
  const books = readBooks();

  const updatedBooks = books.filter(
    (b: { bookNo: number }) => b.bookNo !== bookNo
  );

  fs.writeFileSync(filePath, JSON.stringify(updatedBooks, null, 2));
}
