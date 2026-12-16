import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center bg-slate-900 text-white px-6 py-4 shadow-lg">

      <Link to="/" className="text-2xl font-bold">
        Makki Store
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/">Shop</Link>

        <Link to="/cart" className="relative">
          Cart
          <span className="ml-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
            {totalItems}
          </span>
        </Link>

        <Link to="/manage">Manage Products</Link>
      </div>

    </nav>
  );
}

export default Navbar;