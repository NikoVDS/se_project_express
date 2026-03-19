const invalidData = (res, message) => {
  res.status(400).send({ message });
};

const notFound = (req, res) => {
  res.status(404).send({ message: "Requested resource not found" });
};

const internalServerError = (err, req, res) => {
  console.error(err);
  res.status(500).send({ message: "An internal server error occurred" });
};

module.exports = {
  invalidData,
  notFound,
  internalServerError,
};
