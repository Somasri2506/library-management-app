import db from "../Config/db";
export const getAllCategories = () => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM categories";
        db.query(sql, [], (err, results) => {
            if (err) reject(err);
            else resolve(results);
        });
    });
};