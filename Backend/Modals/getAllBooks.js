import db from "../Config/db.js";

export const getAllBooks = () => {
    return new Promise((resolve,reject)=> {
        const sql="SELECT * FROM books";
        db.query(sql, [], (err,results) => {
            if(err) reject(err);
            else resolve(results);
        });

    });
};