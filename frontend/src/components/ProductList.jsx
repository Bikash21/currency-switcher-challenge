import { ITEMS } from "../data/items";

export default function ProductList() {
  return (
    <section>
      <h2>Products</h2>
      <p className="muted">
        Prices below are intentionally fixed in USD even if currency is changed.
      </p>

      <ul className="product-grid">
        {ITEMS.map((item) => (
          <li key={item.id} className="product-card">
            <h3>{item.name}</h3>
            <p className="muted">Base price: ${item.basePriceUsd.toFixed(2)}</p>
            <p className="price">${item.basePriceUsd.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
