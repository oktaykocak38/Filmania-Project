const { readMovies } = require("../utils/movie-data");
const handleNotFound = require("../methods/handle-notfound");
const handleGet = (req, res) => {
  const id = req.url.split("/")[2];

  const movies = readMovies();

  if (!id) return res.end(JSON.stringify(movies));

  const movie = movies.find((movie) => movie.id === id);

  if (!movie) return handleNotFound(req, res);

  return res.end(JSON.stringify(movie))
};
module.exports = handleGet;
