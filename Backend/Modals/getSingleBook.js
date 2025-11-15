import db from "../Config/db";
export const getSingleBook = ()=> {
    return new Promise((resolve,reject)=>{
      const {id} = req.params;
      const sql= "SELECT*FROM books WHERE id=?" ;
      db.query(sql,[id],(err,results) => {
        if(err) reject(err);
        else resolve (results);
      });
    });
};