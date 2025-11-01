// index.js
const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const PORT = process.env.PORT || 3000;
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/authRoutes")
const uploadRouter = require("./routes/uploadRoutes");

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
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


app.use("/api/auth", authRouter);
app.use("/api/attestation", uploadRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} `);
});
