const errorHandler = function (err, req, res, next) {
  const statusCode = res.statusCode || 500;
  res.status(statusCode).json({
    errorMessage: err.message,
  });
};

module.exports = errorHandler;
