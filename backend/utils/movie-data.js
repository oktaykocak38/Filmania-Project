const fs = require ("fs")
const path =require ("path")

const filePath = path.join(__dirname, "../data/movies.json");

const readMovies = () => JSON.parse(fs.readFileSync(filePath,"utf-8"))

const writeMovies = (movies) => fs.writeFileSync(filePath,JSON.stringify(movies),"utf-8")

module.exports = {readMovies,writeMovies}