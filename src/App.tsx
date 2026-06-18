import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Smart Watch",
      price: "₹2,999",
      image: "https://via.placeholder.com/180",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: "₹1,499",
      image: "https://via.placeholder.com/180",
    },
    {
      id: 3,
      name: "Laptop",
      price: "₹49,999",
      image: "https://via.placeholder.com/180",
    },
    {
      id: 4,
      name: "Mobile Phone",
      price: "₹19,999",
      image: "https://via.placeholder.com/180",
    },
  ];

  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>🛒 ShopEasy</h1>

        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero">
        <h2>Welcome to ShopEasy</h2>
        <p>Best Deals on Electronics & Fashion</p>
        <button>Shop Now</button>
      </section>

      {/* Products */}
      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.price}</p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ShopEasy. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;