const { readMovies, writeMovies } = require("../utils/movie-data");
const  handleNotFound  = require("./handle-notfound");
const handleDelete = (req, res) => {
  const id = req.url.split("/")[2];

  const movieData = readMovies();

  const movie = movieData.find((movie) => movie.id == id);

  if (!movie) return handleNotFound(req, res);

  const filtred = movieData.filter((movie) => movie.id !==id)

  writeMovies(filtred)

  res.writeHead(204)

  return res.end();
};
module.exports = handleDelete;
