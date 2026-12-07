require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");
const path = require("path");
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use("/api/products", require("./routes/product"));
if (process.env.NODE_ENV === "production") {
  const distPath = path.resolve(__dirname, "..", "frontend", "dist");

  app.use(express.static(distPath));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server running on port ${PORT} `);
  });
});
