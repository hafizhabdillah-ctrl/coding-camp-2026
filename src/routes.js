import express from 'express';
import {
  createBook,
  getBooks,
  getBooksById,
  editBookById,
  deleteBooksById,
} from './controller.js'

const router = express.Router();

router.post('/books', createBook);
router.get('/books', getBooks);
router.get('/books/:id', getBooksById);
router.put('/books/:id', editBookById);
router.delete('/books/:id', deleteBooksById);

export default router;