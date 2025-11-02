const express = require("express");
const router = express.Router();
const Article = require("../models/article");

// ➕ Crear artículo (POST)
router.post("/", async (req, res) => {
  try {
    const newArticle = new Article(req.body);
    await newArticle.save();
    res.json({ message: "Artículo agregado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al crear el artículo" });
  }
});

// 📄 Obtener todos los artículos (GET)
router.get("/", async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener artículos" });
  }
});

// ✏️ Actualizar un artículo (PUT)
router.put("/:id", async (req, res) => {
  try {
    await Article.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Artículo actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar el artículo" });
  }
});

// 🗑️ Eliminar un artículo (DELETE)
router.delete("/:id", async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Artículo eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el artículo" });
  }
});

module.exports = router;
