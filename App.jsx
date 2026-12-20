import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const fallbackProducts = [
  { _id: "p1", name: "Everyday Backpack", category: "Accessories", price: 39.99, description: "A lightweight backpack for everyday journeys.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
  { _id: "p2", name: "Wireless Headphones", category: "Electronics", price: 69.5, description: "Comfortable headphones with clear, balanced sound.", image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=700" },
  { _id: "p3", name: "Classic Sneakers", category: "Fashion", price: 54.0, description: "Versatile everyday sneakers with a clean design.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
  { _id: "p4", name: "Desk Lamp", category: "Home", price: 28.0, description: "A minimal lamp for your study or workspace.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700" },
  { _id: "p5", name: "Travel Bottle", category: "Accessories", price: 18.75, description: "Reusable bottle for work, travel, and workouts.", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700" },
  { _id: "p6", name: "Smart Watch", category: "Electronics", price: 89.0, description: "A simple wearable to keep your day organized.", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700" }
];
// Replace the malformed demo image URL above with a valid URL if you customize this sample.
const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);

function Header({ count }) {
  return <header className="header"><Link className="logo" to="/">shop<span>nest.</span></Link><nav><NavLink to="/">Home</NavLink><NavLink to="/products">Products</NavLink></nav><Link className="cart-link" to="/cart">Cart <b>{count}</b></Link></header>;
}

function ProductCard({ product, add }) {
  return <article className="product-card"><img src={product.image} alt={product.name} onError={(e) => { e.currentTarget.src = "https://placehold.co/600x420/eef2f8/24324a?text=Product"; }} /><div className="product-info"><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>{money(product.price)}</strong><button onClick={() => add(product)}>Add to cart</button></div></div></article>;
}

function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("shopnest-cart") || "[]"));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [apiNote, setApiNote] = useState("Showing sample catalog. Start the backend and connect MongoDB to load database products.");

  useEffect(() => {
    fetch(`${API}/products`).then((r) => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
      .then((data) => { if (Array.isArray(data) && data.length) { setProducts(data); setApiNote("Products loaded from the connected backend."); } })
      .catch(() => setApiNote("Backend not connected — displaying sample products. Follow README to start the API."));
  }, []);
  useEffect(() => { localStorage.setItem("shopnest-cart", JSON.stringify(cart)); }, [cart]);

  const add = (product) => setCart((old) => {
    const found = old.find((item) => item._id === product._id);
    return found ? old.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item) : [...old, { ...product, quantity: 1 }];
  });
  const updateQty = (id, amount) => setCart((old) => old.map((item) => item._id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const categories = useMemo(() => ["All", ...new Set(products.map((p) => p.category))], [products]);
  const filtered = products.filter((p) => (category === "All" || p.category === category) && `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase()));

  return <><Header count={count} /><main>
    <Routes>
      <Route path="/" element={<><section className="hero"><div><p className="kicker">A LITTLE MORE JOY IN EVERYDAY</p><h1>Find your next<br/><span>favourite thing.</span></h1><p>Thoughtfully picked essentials for work, home, and everywhere in between.</p><Link className="primary-link" to="/products">Explore products →</Link></div><div className="hero-art"><div className="art-circle">S</div><span>CURATED FOR YOU</span></div></section><section className="section"><div className="section-heading"><div><p className="kicker">THE COLLECTION</p><h2>Popular picks</h2></div><Link to="/products">View all →</Link></div><p className="api-note">{apiNote}</p><div className="product-grid">{products.slice(0, 3).map((p) => <ProductCard key={p._id} product={p} add={add}/>)}</div></section></>} />
      <Route path="/products" element={<section className="section page-section"><p className="kicker">SHOP THE COLLECTION</p><h1 className="page-title">All products</h1><div className="filters"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /><select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select></div><p className="api-note">{apiNote}</p><div className="product-grid">{filtered.map((p) => <ProductCard key={p._id} product={p} add={add}/>)}</div>{filtered.length === 0 && <p>No products match your search.</p>}</section>} />
      <Route path="/cart" element={<section className="section page-section"><p className="kicker">YOUR BAG</p><h1 className="page-title">Shopping cart</h1>{cart.length === 0 ? <p>Your cart is empty. <Link to="/products">Browse products</Link>.</p> : <div className="cart-layout"><div>{cart.map((item) => <article className="cart-item" key={item._id}><img src={item.image} alt=""/><div className="cart-details"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="quantity"><button onClick={() => updateQty(item._id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => updateQty(item._id, 1)}>+</button></div></div></article>)}</div><aside className="summary"><h2>Order summary</h2><p><span>Subtotal</span><strong>{money(total)}</strong></p><p><span>Delivery</span><strong>Free</strong></p><hr/><p className="total"><span>Total</span><strong>{money(total)}</strong></p><button className="checkout" onClick={() => alert("Demo checkout: connect a payment provider to accept real payments.")}>Continue to checkout</button><small>Demo checkout only. No payment is collected.</small></aside></div>}</section>} />
      <Route path="*" element={<section className="section"><h1>Page not found</h1><Link to="/">Return home</Link></section>} />
    </Routes>
  </main><footer className="footer"><span className="logo">shop<span>nest.</span></span><p>Full-stack product catalog demo · Built with React and Express</p></footer></>;
}
export default App;
