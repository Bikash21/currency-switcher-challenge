import { Link, Route, Routes } from "react-router-dom";
import CurrencySwitcher from "./components/CurrencySwitcher";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";

export default function App() {
  return (
    <div className="app-shell">
      <header className="header">
        <div>
          <h1>Shop Demo</h1>
          <p className="muted">
            Currency switch currently does not work correctly.
          </p>
        </div>

        <div className="header-actions">
          <nav className="nav">
            <Link to="/">Products</Link>
            <Link to="/cart">Cart</Link>
          </nav>
          <CurrencySwitcher />
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
}
