const express = require("express");
const mongoose = require("mongoose");
const cookierParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/authRoutes");
const adminPortfolioRouter = require("./routes/admin/portfolioRoutes");
const adminPortfolioImageRouter = require("./routes/admin/portfolioImageRoutes");
const adminContactRouter = require("./routes/admin/contactRoutes");

const userPortfolioRouter = require("./routes/user/portfolioRoutes");
const userPortfolioImageRouter = require("./routes/user/portfolioImageRoutes");
const userContactRouter = require("./routes/user/contactRoutes");

const dotenv = require("dotenv");
dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database Connected"))
  .catch((error) => console.log(error));

const app = express();
const PORT = process.env.PORT || 5000;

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
  })
);

app.use(cookierParser());
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/admin/portfolio", adminPortfolioRouter);
app.use("/api/admin/portfolioImage", adminPortfolioImageRouter);
app.use("/api/admin/contact", adminContactRouter);

app.use("/api/user/portfolio", userPortfolioRouter);
app.use("/api/user/portfolioImage", userPortfolioImageRouter);
app.use("/api/user/contact", userContactRouter);

app.listen(PORT, () => console.log("Server is now running"));
