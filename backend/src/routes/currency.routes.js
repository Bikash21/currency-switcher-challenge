const express = require("express");
const routes = express.Router();
const currencyController = require("../controllers/currencies.controllers");
const { validateApiKey } = require("../middleware/authorization.middleware");

routes.get("/", validateApiKey, currencyController.getCurrencies);

module.exports = routes;
