const express = require("express");
const app = express();
const cors = require("cors");
const userRoutes = require("./routes/currency.routes");
const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/errorHandler.middleware");

app.use(cors());
app.use("/api/currencies", userRoutes);

app.use(notFound);
app.use(errorHandler);
module.exports = app;
