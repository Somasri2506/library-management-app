import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import './Config/db.js'; // make sure db.js runs

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
