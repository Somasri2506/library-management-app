import db from "../Config/db.js";


export const deleteBook = () =>{
    return new Promise((resolve,reject)=>{
    const {id} = req.params;
    const sql="DELETE * FROM books WHERE id=?";
    db.query(sql,[id],(err,results)=>{
        if(err) reject(err);
        else resolve(results);
    })  ;
    });
};