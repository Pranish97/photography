import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

// Import routes
import authRouter from "./routes/auth/authRoutes.js";
import adminPortfolioRouter from "./routes/admin/portfolioRoutes.js";
import adminPortfolioImageRouter from "./routes/admin/portfolioImageRoutes.js";
import adminContactRouter from "./routes/admin/contactRoutes.js";

import userPortfolioRouter from "./routes/user/portfolioRoutes.js";
import userPortfolioImageRouter from "./routes/user/portfolioImageRoutes.js";
import userContactRouter from "./routes/user/contactRoutes.js";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/admin/portfolio", adminPortfolioRouter);
app.use("/api/admin/portfolioImage", adminPortfolioImageRouter);
app.use("/api/admin/contact", adminContactRouter);

app.use("/api/user/portfolio", userPortfolioRouter);
app.use("/api/user/portfolioImage", userPortfolioImageRouter);
app.use("/api/user/contact", userContactRouter);

// Start server
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
