const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  director: String,
  releaseYear: Number,
  genre: String,
  watched: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
   image: String,
});

module.exports = mongoose.model('Movie', movieSchema);
