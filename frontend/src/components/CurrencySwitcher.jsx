import { useState } from "react";

const currencies = [
  { code: "A", name: "Test A", symbol: "A" },
  { code: "B", name: "Test B", symbol: "B" },
  { code: "C", name: "Test C", symbol: "C" },
  { code: "D", name: "Test D", symbol: "D" },
];

export default function CurrencySwitcher() {
  const [open, setOpen] = useState(false);

  const loadOptions = () => {
    setOpen((prev) => !prev);
    return;
  };

  return (
    <div className="currency-switcher">
      <button
        className="icon-button"
        onClick={loadOptions}
        aria-label="Choose currency"
      >
        💱 {"$"}
      </button>

      {open && (
        <div className="dropdown">
          {currencies.map((currency) => (
            <button
              key={currency.code}
              className="currency-option"
              onClick={() => {
                setOpen((prev) => !prev);
              }}
            >
              <span>
                {currency.name} ({currency.code})
              </span>
              <strong>{currency.symbol}</strong>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
