import express from 'express';
import cors from 'cors';
import dontenv from 'dotenv';
dontenv.config();

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import taskRoutes from './routes/tasks.js';
import connectDb from './config/db.js';


const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
  })
);
app.use(express.json());

const PORT = process.env.PORT || 3000;
connectDb()

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management System API is running...");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error", error: err.message });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));