const http = require("http");
const handleGet = require("./methods/handle-get");
const handlePost = require("./methods/handle-post");
const handleDelete = require("./methods/handle-delete");
const handleNotFound = require("./methods/handle-notfound");
const handleOptions = require("./methods/handle-options");
const { clearScreenDown } = require("readline");

const handlers = {
  GET: handleGet,
  POST: handlePost,
  DELETE: handleDelete,
  OPTIONS: handleOptions,
};

const server = http.createServer(async (req, res) => {
  console.log(`Gelen istek: metodu: ${req.method} | url:${req.url}`);

  res.setHeader("Content-Type", "application/json");

  // CORSE hatası için 

  res.setHeader("Access-Control-Allow-Origin", "*")

  if (req.url.split("/")[1] !== "movies") return handleNotFound(req, res);

  const handler = handlers[req.method];

  if (!handler) return handleNotFound(req, res);

  try {
   await  handler(req,res)

  }catch (error){
    res.writeHead(500);
    res.end(
        JSON.stringify({
            success:false,
            message:"Sunucuda bir hata oluştu"
        }),
        console.log(error)
    
    )

  }


});
server.listen(4500, () => console.log("API 4500   portunda çalışıyor"));
