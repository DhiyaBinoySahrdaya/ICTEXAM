const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db"); // ✅ import your db connection function
const bookRoutes = require("./routes/bookRoutes");

dotenv.config(); // ✅ load .env before using it

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB(); // ✅ call the function here

// Routes
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
