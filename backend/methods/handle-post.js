const bodyParser = require("../utils/body-parser")
const crypto = require("crypto")
const {readMovies,writeMovies} = require("../utils/movie-data")
const  validateData = require("../utils/validate-data")

const handlePost = async (req,res) => {

    const body = await bodyParser(req)

    if(!validateData(body,res)) return

    body.id = crypto.randomUUID();
    
    const movieData = readMovies()

    movieData.push(body)

    writeMovies(movieData)

    res.writeHead(201)

    return res.end(JSON.stringify({success:true , message:"Post isteği atıldı",movie:body}));
}
module.exports = handlePost