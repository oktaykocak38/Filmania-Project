const handleNotFound =  (req,res) => {
    res.statusCode = 404;
    return res.end(JSON.stringify({success:false , message:"Aradığınız kaynak mevcut değil"}));
}
module.exports = handleNotFound