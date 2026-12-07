const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { authRouter } = require("./auth");
const { productsRouter } = require("./products");
const { customersRouter } = require("./customers");

const app = express();
const PORT = Number(process.env.PORT) || 5500;
const ROOT = path.join(__dirname, "..", "frontend");

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || `http://localhost:${PORT}`,
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/customers", customersRouter);

// Static Frontend
app.use(express.static(ROOT, { extensions: ["html"] }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(ROOT, "404.html"));
});

app.listen(PORT, () => {
  console.log(`PCNF server running on http://localhost:${PORT}`);
});
