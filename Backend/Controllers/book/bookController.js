import { deleteBook}from "../../Modals/deleteBook";
import { getAllBooks } from "../../Modals/getAllBooks";
import { getSingleBook } from "../../Modals/getSingleBook";
import { getAllCategories } from "../../Modals/getAllCategories";
import db from "../../../Config/db";

export const getBooks = async (req,res) => {
    try{
        const books = await getAllBooks();
        return res.status(200).json(books);

    } catch(error) {
        return res.status(500).json({msg: 'Server error',error});
    }
};