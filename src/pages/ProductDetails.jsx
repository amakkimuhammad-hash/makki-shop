import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="text-center py-20">Loading product...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 py-20">{error}</p>;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <Link to="/" className="text-blue-600 mb-8 inline-block">
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white rounded-xl p-6 shadow">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-80 object-contain"
          />
        </div>

        <div>
          <p className="text-gray-500 uppercase mb-3">{product.category}</p>

          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

          <p className="text-gray-600 leading-7 mb-6">
            {product.description}
          </p>

          <p className="text-3xl text-blue-600 font-bold mb-5">
            ${product.price}
          </p>

          <p className="mb-3">⭐ {product.rating} Rating</p>
          <p className="mb-6">Stock: {product.stock}</p>

          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;