import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-6">Add products to your cart to continue.</p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-gray-500 mt-2">{totalItems} item(s)</p>
        </div>

        <button onClick={clearCart} className="text-red-500">
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          {cart.map((item) => (
            <div key={item.id} className="border rounded-xl p-5 flex flex-wrap items-center gap-5">
              <img src={item.thumbnail} alt={item.title} className="w-24 h-24 object-contain" />

              <div className="flex-1">
                <h2 className="font-bold">{item.title}</h2>
                <p className="text-blue-600 font-semibold">${item.price}</p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm mt-2"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center gap-4">
                <button onClick={() => decreaseQuantity(item.id)} className="border px-3 py-1 rounded">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)} className="border px-3 py-1 rounded">+</button>
              </div>

              <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">Order Summary</h2>

          <div className="flex justify-between mb-4">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between font-bold text-xl mb-6">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <Link to="/checkout" className="block text-center bg-blue-600 text-white py-3 rounded-lg">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;