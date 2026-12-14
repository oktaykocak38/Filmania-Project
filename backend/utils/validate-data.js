const keys = [
  "title",
  "year",
  "genre",
  "rating",
  "description",
  "director",
  "cast",
  "duration",
  "language",
  "image",
];
const validateData = (body, res) => {

  const missingFields = keys.filter((key) => !body[key]);

  if (missingFields.length > 0) {
    res.writeHead(400);
    res.end(
      JSON.stringify({
        success: false,
        message: "Gönderdiğiniz bilgiler eksik",
        missingFields,
      }),
    );
    return false;
  }
  return true;
};

module.exports = validateData;
