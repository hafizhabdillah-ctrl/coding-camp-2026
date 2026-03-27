import books from './books.js';
import { nanoid } from 'nanoid';

// ========================= createBook ========================= //
export const createBook = (req, res) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;
  const id = nanoid(20);
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;
  const finished = pageCount === readPage;
  const newBook = { name, year, author, summary, publisher, pageCount, readPage, finished, reading, id, insertedAt, updatedAt };

  if (!name) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku'
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
    });
  }

  books.push(newBook);
  const isSuccess = books.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    return res.status(201).json({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: { bookId: id }
    });
  }

  return res.status(500).json({
    status: 'fail',
    message: 'Buku gagal ditambahkan'
  })
};

// ========================= getBooks ========================= //
export const getBooks = (req, res) => {
  const { name, reading, finished } = req.query;
  let filterBooks = books;

  if (reading !== undefined) {
    if (reading === '1') {
      filterBooks = filterBooks.filter((book) => book.reading === true);
    } else if (reading === '0') {
      filterBooks = filterBooks.filter((book) => book.reading === false);
    }
  }

  if (finished !== undefined) {
    if (finished === '1') {
      filterBooks = filterBooks.filter((book) => book.finished === true);
    } else if (finished === '0') {
      filterBooks = filterBooks.filter((book) => book.finished === false);
    }
  }

  if (name !== undefined) {
    filterBooks = filterBooks.filter((book) => 
      book.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  const infoBooks = filterBooks.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher
  }));

  return res.status(200).json({
    status: 'success',
    data: { books: infoBooks }
  });
};

// ========================= getBooksById ========================= //
export const getBooksById = (req, res) => {
  const { id } = req.params;
  const book = books.find((n) => n.id === id);

  if (book) {
    return res.json({
      status: 'success',
      data: { book }
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku tidak ditemukan'
  });
};

// ========================= editBookById ========================= //
export const editBookById = (req, res) => {
  const { id } = req.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;
  const updatedAt = new Date().toISOString();
  const index = books.findIndex((n) => n.id === id);

  if (!name) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku'
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
    })
  }

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. Id tidak ditemukan'
    })
  }

  if (index !== -1) {
    const finished = pageCount === readPage;
    books[index] = { ...books[index], name, year, author, summary, publisher, pageCount, finished, readPage, reading, updatedAt };

    return res.json({
      status: 'success',
      message: 'Buku berhasil diperbarui'
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Gagal memperbarui buku. Id buku tidak ditemukan'
  });
};

// ========================= deleteBooksById ========================= //
export const deleteBooksById = (req, res) => {
  const { id } = req.params;
  const index = books.findIndex((n) => n.id === id);

  if (index !== -1) {
    books.splice(index, 1);
    return res.json({
      status: 'success',
      message: 'Buku berhasil dihapus'
    });
    
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku gagal dihapus. Id tidak ditemukan'
  });
};