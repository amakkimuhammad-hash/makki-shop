import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-bold mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mb-6">
          Thank you for shopping with us.
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Shop
        </button>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>

        <Link to="/" className="text-blue-600">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 border rounded-xl p-6 space-y-5"
        >
          <h2 className="text-xl font-bold">Customer Information</h2>

          {[
            { name: "fullName", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "phone", label: "Phone Number", type: "tel" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block mb-2 font-medium">
                {field.label}
              </label>

              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>
          ))}

          <div>
            <label className="block mb-2 font-medium">
              Delivery Address
            </label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="4"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Place Order
          </button>
        </form>

        <div className="bg-gray-50 border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mbp-6">Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between gap-3 mb-4 text-sm">
              <span>{item.title} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr className="my-5" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <p className="text-xs text-gray-500 mt-5">
            Demo checkout only. No real payment is processed.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Checkout;