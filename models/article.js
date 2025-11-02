const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: String,
  authors: String,
  year: Number,
  summary: String,
  references: Number,
  database: String,
  journal: String,
  link: String,
  pdf: String
});

module.exports = mongoose.model("Article", articleSchema);
