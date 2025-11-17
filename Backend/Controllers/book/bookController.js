
import { getAllBooks } from "../../Modals/getAllBooks.js";


export const getBooks = async (req,res) => {
    try{
        const books = await getAllBooks();
        return res.status(200).json(books);

    } catch(error) {
        return res.status(500).json({msg: 'Server error',error});
    }
};

export const addBook = async (req, res) => {
  console.log('addBook body:', req.body); // helpful for debugging
  const { book_name, author, category_id, description, price } = req.body;

  if (!book_name || !author) {
    return res.status(400).json({ error: 'book_name and author required' });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO books (book_name, author, category_id, description, price) VALUES (?, ?, ?, ?, ?)',
      [book_name, author, category_id || null, description || null, price || null]
    );
    const insertedId = result.insertId;
    // return the created record (optional — do a SELECT if you want full record)
    res.status(201).json({ success: true, id: insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
};
