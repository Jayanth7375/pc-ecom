const express = require("express");
const { supabase } = require("./db");
const { requireAdmin } = require("./auth");

const router = express.Router();

// Admin: list customers
router.get("/", requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("id, name, email, phone, created_at")
      .eq("role", "customer")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return res.json({ customers: data || [] });
  } catch (err) {
    console.error("GET /api/customers error:", err.message);
    return res.status(500).json({ error: "Failed to load customers" });
  }
});

module.exports = { customersRouter: router };
