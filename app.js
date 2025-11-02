const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const articlesRoutes = require("./routes/articles");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas principales
app.use("/articles", articlesRoutes);

// 🔗 Conexión a MongoDB Atlas
mongoose.connect("mongodb+srv://Janier_BD:uj8CAuI7Dcq5brMd@cluster0.qv4yt41.mongodb.net/articulosDB?appName=Cluster0")
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch(err => console.error("❌ Error al conectar a MongoDB:", err));

// Puerto del servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
