// Central error handler - keeps controllers free of try/catch boilerplate
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.code === 11000) {
    return res.status(409).json({ message: "This slot was just booked by someone else. Please pick another." });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ message: err.message || "Server error" });
};

module.exports = errorHandler;
