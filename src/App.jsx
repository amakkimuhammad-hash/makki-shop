import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import ManageProducts from "./pages/ManageProducts";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <>
      <Navbar />

      <main className="pt-24 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route
            path="/manage"
            element={<ManageProducts />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="*"
            element={
              <div className="min-h-[60vh] flex items-center justify-center">
                <h1 className="text-3xl font-bold">
                  404 - Page Not Found
                </h1>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;