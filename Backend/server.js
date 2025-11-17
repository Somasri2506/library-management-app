import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import './Config/db.js'; // make sure db.js runs
import bookRoutes from './Routes/bookRoutes.js'

const app = express();
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.originalUrl, 'body=', req.body);
  next();
});

app.use("/api/book",bookRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
