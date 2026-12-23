 "use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Fresh Apples", category: "Fruits", price: 120, unit: "1 kg", emoji: "🍎", description: "Crisp and naturally sweet" },
  { id: 2, name: "Bananas", category: "Fruits", price: 50, unit: "1 dozen", emoji: "🍌", description: "A quick everyday snack" },
  { id: 3, name: "Full Cream Milk", category: "Dairy", price: 68, unit: "1 litre", emoji: "🥛", description: "Fresh and creamy milk" },
  { id: 4, name: "Brown Bread", category: "Bakery", price: 45, unit: "1 pack", emoji: "🍞", description: "Soft bread for breakfast" },
  { id: 5, name: "Basmati Rice", category: "Staples", price: 95, unit: "1 kg", emoji: "🍚", description: "Long grain everyday rice" },
  { id: 6, name: "Cooking Oil", category: "Staples", price: 155, unit: "1 litre", emoji: "🫒", description: "A kitchen cupboard essential" },
  { id: 7, name: "Potato Chips", category: "Snacks", price: 20, unit: "1 pack", emoji: "🥔", description: "Crunchy and tasty" },
  { id: 8, name: "Orange Juice", category: "Drinks", price: 90, unit: "1 litre", emoji: "🧃", description: "Refreshing fruity drink" },
];

const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);

  const visibleProducts = products.filter((p) =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  const cartItems = useMemo(
    () => products.filter((p) => cart[p.id]).map((p) => ({ ...p, quantity: cart[p.id] })),
    [cart]
  );
  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function changeQuantity(id, amount) {
    setCart((current) => {
      const next = { ...current };
      const qty = (next[id] || 0) + amount;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  return (
    <main>
      <div className="topbar">Welcome to your nearby store · Fresh finds, fair prices and keep shopping!</div>
      <header className="header">
        <a className="brand" href="#"><span className="brand-icon">🛒</span><span>Dinkar <b>General Store</b><small>EVERYDAY NEEDS, MADE EASY</small></span></a>
        <nav><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <button className="cart-button" onClick={() => setShowCart(true)}>🛍️ Cart <span>{cartCount}</span></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">YOUR LOCAL SHOP, ONLINE</p>
          <h1>Good things.<br /><em>Everyday.</em></h1>
          <p className="hero-text">Your daily essentials are just a few clicks away. Shop groceries, snacks and household favourites in one simple place.</p>
          <a className="primary-button" href="#shop">Start shopping <span>→</span></a>
          <div className="trust"><span>✓ Carefully selected</span><span>✓ Great everyday value</span></div>
        </div>
        <div className="hero-art"><div className="sun"></div><div className="hero-bag">🛍️</div><div className="float fruit">🍊</div><div className="float leaf">🌿</div><div className="art-note">Fresh picks<br /><b>for your home</b></div></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">THE DAILY EDIT</p><h2>Shop our essentials</h2><p className="muted">Little things that make every day better.</p></div>
          <label className="search"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
        </div>
        <div className="categories">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="product-grid">
          {visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-image"><span>{product.emoji}</span><small>{product.category}</small></div>
            <div className="product-info"><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><div><b>₹{product.price}</b><small> / {product.unit}</small></div><button aria-label={`Add ${product.name} to cart`} onClick={() => changeQuantity(product.id, 1)}>+ Add</button></div></div>
          </article>)}
        </div>
        {visibleProducts.length === 0 && <p className="empty">No products found. Try another search.</p>}
      </section>

      <section className="promise" id="about"><div><span>🌱</span><h3>Simple shopping</h3><p>Find everyday favourites without the fuss.</p></div><div><span>💛</span><h3>Friendly service</h3><p>A neighbourhood-store feeling, online.</p></div><div><span>🧺</span><h3>Everyday essentials</h3><p>Useful picks for your home and family.</p></div></section>
      <footer id="contact"><div><a className="brand footer-brand" href="#">🛒 Dinkar <b>General Store</b></a><p>Your neighbourhood store, now a little closer.</p></div><div><b>Get in touch</b><p>Replace this text with your phone number, address and business hours.</p></div><small>© {new Date().getFullYear()} Dinkar General Store. Demo store website.</small></footer>

      {showCart && <div className="overlay" onClick={() => setShowCart(false)}><aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart-head"><div><p className="eyebrow">YOUR BASKET</p><h2>Shopping cart</h2></div><button className="close" onClick={() => setShowCart(false)}>×</button></div>
        {cartItems.length === 0 ? <div className="empty-cart"><span>🧺</span><h3>Your cart is empty</h3><p>Add a few everyday favourites to get started.</p><button className="primary-button" onClick={() => setShowCart(false)}>Continue shopping</button></div> :
          <><div className="cart-items">{cartItems.map((item) => <div className="cart-item" key={item.id}><span className="cart-emoji">{item.emoji}</span><div className="cart-description"><b>{item.name}</b><small>₹{item.price} / {item.unit}</small><div className="qty"><button onClick={() => changeQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)}>+</button></div></div><b>₹{item.price * item.quantity}</b></div>)}</div><div className="cart-total"><span>Subtotal</span><b>₹{total}</b></div><p className="checkout-note">Demo checkout: connect a payment or order service to accept real orders.</p><button className="checkout" onClick={() => alert("Thanks for shopping at Dinkar General Store! This is a demo checkout.")}>Continue to checkout · ₹{total}</button></>}
      </aside></div>}
    </main>
  );
}
