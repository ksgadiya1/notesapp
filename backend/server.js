import express from 'express';
import cors from 'cors';
import connectDB from './configdb/configDB.js';
import router from './routes/noteRoutes.js';

const app = express();


const PORT = 3000;

// Connect DB
connectDB();
app.use(express.json())
// Middlewares
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api", router);

// Server Start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
