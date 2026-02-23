const validateApiKey = function (req, res, next) {
  const apiKey = req.get("x-api-key");
  if (apiKey == process.env.X_API_KEY) {
    next();
    return;
  } else {
    res.status(401);
    next(new Error("Unauthorized"));
  }
};

module.exports = {
  validateApiKey,
};
