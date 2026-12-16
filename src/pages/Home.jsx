import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Home() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [productsResponse, categoriesResponse] =
          await Promise.all([
            fetch("https://dummyjson.com/products?limit=100"),
            fetch("https://dummyjson.com/products/categories"),
          ]);

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error("Unable to load products. Please try again.");
        }

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();

        setProducts(productsData.products);
        setCategories(categoriesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search, category filtering and sorting
  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category ? product.category === category : true
    )
    .sort((a, b) => {
      if (sort === "low-high") {
        return a.price - b.price;
      }

      if (sort === "high-low") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

      return 0;
    });

  // Add product to cart
  const handleAddToCart = (product) => {
    addToCart(product);

    setMessage(`${product.title} added to cart!`);

    setTimeout(() => {
      setMessage("");
    }, 2500);
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-xl font-semibold">
          Loading products...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <p className="text-red-600 text-lg">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-2xl p-8 md:p-14 mb-10">
        <div className="max-w-2xl">
          <p className="uppercase tracking-widest text-sm mb-3">
            Welcome to Makki Shop
          </p>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">
            Discover Products You'll Love
          </h1>

          <p className="text-blue-100 mb-7">
            Explore a wide range of products at great prices.
            Find what you need and enjoy shopping with us.
          </p>

          <a
            href="#products"
            className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Explore Products
          </a>
        </div>
      </section>

      {/* Notification */}
      {message && (
        <div className="bg-green-100 text-green-700 border border-green-200 rounded-lg p-4 mb-6">
          {message}
        </div>
      )}

      {/* Products Heading */}
      <div id="products" className="mb-7">
        <h2 className="text-3xl font-bold text-gray-900">
          Our Products
        </h2>

        <p className="text-gray-500 mt-2">
          Browse our collection and find your favourites.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>

        {/* Sorting */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-500">
          Showing {filteredProducts.length} products
        </p>

        <button
          onClick={() => {
            setSearch("");
            setCategory("");
            setSort("");
          }}
          className="text-blue-600 hover:underline text-sm"
        >
          Clear Filters
        </button>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <h3 className="text-2xl font-bold mb-3">
            No Products Found
          </h3>

          <p className="text-gray-500">
            Try another search or category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Product Image */}
              <Link to={`/product/${product.id}`}>
                <div className="bg-gray-50 p-5">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-48 object-contain"
                  />
                </div>
              </Link>

              {/* Product Information */}
              <div className="p-5">
                <p className="text-xs text-gray-500 uppercase mb-2">
                  {product.category}
                </p>

                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 line-clamp-2">
                    {product.title}
                  </h3>
                </Link>

                <div className="flex justify-between items-center mb-4">
                  <p className="text-xl font-bold text-blue-600">
                    ${product.price}
                  </p>

                  <p className="text-sm text-gray-500">
                    ⭐ {product.rating}
                  </p>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition"
                >
                  {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;