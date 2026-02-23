const currencies = [
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    rate: 1,
  },
  {
    code: "EUR",
    name: "Euro",
    symbol: "€",
    rate: 0.92,
  },
  {
    code: "GBP",
    name: "British Pound",
    symbol: "£",
    rate: 0.79,
  },
  {
    code: "JPY",
    name: "Japanese Yen",
    symbol: "¥",
    rate: 150.25,
  },
];

const getCurrencies = (req, res) => {
  return res.status(200).json(currencies);
};

module.exports = { getCurrencies };
