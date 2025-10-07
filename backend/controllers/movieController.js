const Movie = require('../models/Movie');

// GET all movies
const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single movie by ID
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE new movie
const createMovie = async (req, res) => {
  const { title, director, releaseYear, genre, watched, image } = req.body; 
  try {
    const newMovie = new Movie({
      title,
      director,
      releaseYear,
      genre,
      watched,
      image,
    });

    const savedMovie = await newMovie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE movie
const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found' });

    const { title, director, releaseYear, genre, watched, image } = req.body;

    movie.title = title ?? movie.title;
    movie.director = director ?? movie.director;
    movie.releaseYear = releaseYear ?? movie.releaseYear;
    movie.genre = genre ?? movie.genre;
    movie.watched = watched ?? movie.watched;
    movie.image = image ?? movie.image; 
    
    const updatedMovie = await movie.save();
    res.json(updatedMovie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE movie
const deleteMovie = async (req, res) => {
  try {
    const deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Movie not found' });
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
