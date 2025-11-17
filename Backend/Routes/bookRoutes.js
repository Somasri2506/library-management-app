import express from 'express'
import { getBooks } from '../Controllers/book/bookController.js';
import { addBook } from '../Controllers/book/bookController.js';
import { deleteBook } from '../Modals/deleteBook.js';

const router = express.Router();

router.get('/',getBooks);
router.post('/add',addBook);
router.put('/update/:id',getBooks);
router.delete('/delete/:id',deleteBook);

export default router;   