const express = require("express");
const router = express.Router();
const {
  createProduct,
  deleteProduct,
  allProducts,
  updateProduct,
} = require("../controllers/product");
router.get("/", allProducts);
router.post("/", createProduct);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);

module.exports = router;
