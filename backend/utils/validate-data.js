const keys = [
  "title",
  "year",
  "genre",
  "rating",
  "description",
  "diroctor",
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
};

module.exports = validateData;
