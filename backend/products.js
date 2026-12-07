const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { z } = require("zod");
const { supabase } = require("./db");
const { requireAdmin } = require("./auth");

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, "..", "frontend", "assets", "img", "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
    const base = path.basename(file.originalname, ext).replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
    cb(null, `${Date.now()}-${base}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const isImage = file.mimetype && file.mimetype.startsWith("image/");
    cb(isImage ? null : new Error("Only image files are allowed"), isImage);
  }
});

// Admin: upload product image
router.post("/upload", requireAdmin, (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: "No image file provided" });
    return res.json({ url: `assets/img/uploads/${req.file.filename}` });
  });
});

const productSchema = z.object({
  id: z.string().trim().min(1, "Product ID is required").max(120),
  name: z.string().trim().min(1, "Product name is required").max(200),
  brand: z.string().trim().min(1, "Brand is required").max(120),
  category: z.string().trim().min(1, "Category is required").max(80),
  price: z.number().int().min(0, "Price must be >= 0"),
  image: z.string().trim().min(1, "Image path is required"),
  badge: z.string().trim().max(60).nullable().optional(),
  featured: z.number().int().min(1).nullable().optional(),
  sizes: z.array(z.string().trim()).default([]),
  summary: z.string().trim().default(""),
  stock: z.number().int().min(0).default(10)
});

const stockSchema = z.object({
  stock: z.number().int().min(0, "Stock cannot be negative")
});

// Public: list products
router.get("/", async (req, res) => {
  try {
    let query = supabase.from("products").select("*").order("created_at", { ascending: false });

    if (req.query.category) query = query.eq("category", String(req.query.category));
    if (req.query.brand) query = query.eq("brand", String(req.query.brand));

    const { data, error } = await query;
    if (error) throw error;
    return res.json({ products: data || [] });
  } catch (err) {
    console.error("GET /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to load products" });
  }
});

// Admin: create product
router.post("/", requireAdmin, async (req, res) => {
  const parsed = productSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .insert(parsed.data)
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") {
        return res.status(409).json({ error: "A product with this ID already exists" });
      }
      throw error;
    }
    return res.status(201).json({ product: data });
  } catch (err) {
    console.error("POST /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to create product" });
  }
});

// Admin: update product
router.put("/:id", requireAdmin, async (req, res) => {
  const parsed = productSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .update({ ...parsed.data, updated_at: new Date().toISOString() })
      .eq("id", req.params.id)
      .select("*")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Product not found" });
    return res.json({ product: data });
  } catch (err) {
    console.error("PUT /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to update product" });
  }
});

// Admin: update stock
router.patch("/:id/stock", requireAdmin, async (req, res) => {
  const parsed = stockSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .update({ stock: parsed.data.stock, updated_at: new Date().toISOString() })
      .eq("id", req.params.id)
      .select("id, stock")
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Product not found" });
    return res.json({ product: data });
  } catch (err) {
    console.error("PATCH /api/products/stock error:", err.message);
    return res.status(500).json({ error: "Failed to update stock" });
  }
});

// Admin: delete product
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const { error } = await supabase.from("products").delete().eq("id", req.params.id);
    if (error) throw error;
    return res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/products error:", err.message);
    return res.status(500).json({ error: "Failed to delete product" });
  }
});

module.exports = { productsRouter: router };
