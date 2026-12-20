import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

// GET /api/products – list all products
router.get("/", async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch products." });
  }
});

// GET /api/products/:id – get one product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch {
    res.status(400).json({ message: "Invalid product ID." });
  }
});

// POST /api/products – add a product (demo endpoint; add authentication before production use)
router.post("/", async (req, res) => {
  try {
    const { name, category, price, description, image } = req.body;
    if (!name || !category || price === undefined || Number(price) < 0) {
      return res.status(400).json({ message: "Name, category, and a valid price are required." });
    }
    const product = await Product.create({ name, category, price: Number(price), description, image });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: "Could not create product." });
  }
});

export default router;
