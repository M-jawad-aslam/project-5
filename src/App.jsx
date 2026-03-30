import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Single-file E-commerce demo (App.jsx)
// - TailwindCSS for styling
// - Framer Motion for small animations
// - LocalStorage persistence for cart
// - Simple product list, search, category filter, cart drawer, checkout stub

// Sample product data
const sampleProducts = [
  {
    id: 'p1',
    title: 'Minimal Leather Wallet',
    category: 'Accessories',
    price: 29.0,
    rating: 4.6,
    img: 'https://picsum.photos/seed/p1/600/400',
    description: 'Slim leather wallet with 6 card slots and a coin pocket.'
  },
  {
    id: 'p2',
    title: 'Classic White Sneakers',
    category: 'Shoes',
    price: 79.0,
    rating: 4.4,
    img: 'https://picsum.photos/seed/p2/600/400',
    description: 'Comfort-first sneakers with breathable fabric and rubber sole.'
  },
  {
    id: 'p3',
    title: 'Travel Backpack 22L',
    category: 'Bags',
    price: 59.0,
    rating: 4.5,
    img: 'https://picsum.photos/seed/p3/600/400',
    description: 'Lightweight backpack with anti-theft pocket and padded straps.'
  },
  {
    id: 'p4',
    title: 'The Everyday Tee',
    category: 'Apparel',
    price: 19.0,
    rating: 4.2,
    img: 'https://picsum.photos/seed/p4/600/400',
    description: 'Soft cotton tee, relaxed fit. Available in multiple colors.'
  },
  {
    id: 'p5',
    title: 'Wireless Earbuds',
    category: 'Electronics',
    price: 49.0,
    rating: 4.7,
    img: 'https://picsum.photos/seed/p5/600/400',
    description: 'Noise-cancelling earbuds with 24h total battery life.'
  },
  {
    id: 'p6',
    title: 'Ceramic Coffee Mug',
    category: 'Home',
    price: 12.0,
    rating: 4.1,
    img: 'https://picsum.photos/seed/p6/600/400',
    description: '12oz ceramic mug — dishwasher safe.'
  },
  {
    id: 'p7',
    title: 'Desk Lamp',
    category: 'Home',
    price: 39.0,
    rating: 4.3,
    img: 'https://picsum.photos/seed/p7/600/400',
    description: 'Adjustable LED desk lamp with touch controls.'
  },
  {
    id: 'p8',
    title: 'Performance Joggers',
    category: 'Apparel',
    price: 34.0,
    rating: 4.0,
    img: 'https://picsum.photos/seed/p8/600/400',
    description: 'Breathable joggers with tapered ankle.'
  }
];

// Utilities
const formatCurrency = (n) => `/$${n.toFixed(2)}`;

// Header with search + cart toggle
function Header({ query, setQuery, cartCount, onToggleCart }) {
  return (
    <header className="w-full bg-white shadow px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold">Shoply  @ </h1>
        <div className="hidden md:flex items-center bg-gray-100 rounded overflow-hidden">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="px-3 py-2 bg-transparent outline-none w-72"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="block md:hidden w-48">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="px-3 py-2 rounded border w-full"
          />
        </div>
        <button
          onClick={onToggleCart}
          className="relative px-3 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}

function ProductCard({ p, onOpen, onAdd }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col"
    >
      <div className="h-40 md:h-48 w-full overflow-hidden">
        <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-3 flex-1 flex flex-col">
        <div className="flex items-start justify-between">
          <h3 className="font-medium">{p.title}</h3>
          <div className="text-sm text-gray-500">{formatCurrency(p.price)}</div>
        </div>
        <p className="text-sm text-gray-600 mt-2 flex-1">{p.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-gray-500">{p.category} • ⭐ {p.rating}</div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpen(p)}
              className="px-2 py-1 text-sm border rounded hover:bg-gray-50"
            >
              View
            </button>
            <button
              onClick={() => onAdd(p)}
              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CartDrawer({ open, onClose, cart, onChangeQty, onRemove, onCheckout }) {
  const items = Object.values(cart);
  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-xl z-50 p-4 flex flex-col"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Cart</h2>
            <button onClick={onClose} className="text-gray-600">Close</button>
          </div>

          <div className="mt-4 flex-1 overflow-auto">
            {items.length === 0 && <div className="text-gray-500">Cart is empty.</div>}
            <div className="space-y-3">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-3 p-2 border rounded">
                  <img src={it.img} alt={it.title} className="w-16 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{it.title}</div>
                      <div className="text-sm text-gray-600">{formatCurrency(it.price * it.qty)}</div>
                    </div>
                    <div className="text-sm text-gray-500">{it.category}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => onChangeQty(it.id, it.qty - 1)} className="px-2 py-1 border rounded">-</button>
                      <div className="px-3">{it.qty}</div>
                      <button onClick={() => onChangeQty(it.id, it.qty + 1)} className="px-2 py-1 border rounded">+</button>
                      <button onClick={() => onRemove(it.id)} className="ml-auto text-sm text-red-600">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 border-t pt-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <div>Subtotal</div>
              <div>{formatCurrency(subtotal)}</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={onCheckout} className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded">Checkout</button>
              <button onClick={onClose} className="px-3 py-2 border rounded">Continue</button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
      >
        <motion.div className="bg-white rounded-lg max-w-3xl w-full overflow-hidden shadow-lg" layout>
          <div className="md:flex">
            <img src={product.img} alt={product.title} className="w-full md:w-1/2 h-64 object-cover" />
            <div className="p-4 md:p-6 flex-1">
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold">{product.title}</h3>
                <div className="text-lg text-gray-700">{formatCurrency(product.price)}</div>
              </div>
              <p className="text-sm text-gray-600 mt-3">{product.description}</p>
              <div className="mt-4 flex items-center gap-2">
                <button onClick={() => onAdd(product)} className="px-3 py-2 bg-green-600 text-white rounded">Add to cart</button>
                <button onClick={onClose} className="px-3 py-2 border rounded">Close</button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [products] = useState(sampleProducts);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shoply_cart') || '{}');
    } catch (e) {
      return {};
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    localStorage.setItem('shoply_cart', JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map((p) => p.category)))], [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    });
  }, [products, query, category]);

  const cartCount = Object.values(cart).reduce((s, it) => s + it.qty, 0);

  function handleAdd(p) {
    setCart((prev) => {
      const existing = prev[p.id];
      const next = {
        ...prev,
        [p.id]: {
          id: p.id,
          title: p.title,
          price: p.price,
          qty: existing ? existing.qty + 1 : 1,
          img: p.img,
          category: p.category
        }
      };
      return next;
    });
  }

  function handleChangeQty(id, qty) {
    setCart((prev) => {
      const entry = prev[id];
      if (!entry) return prev;
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: { ...entry, qty } };
    });
  }

  function handleRemove(id) {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  function handleCheckout() {
    setCartOpen(false);
    setShowCheckout(true);
  }

  function confirmOrder() {
    // Simple demo: clear cart and show success
    setCart({});
    setShowCheckout(false);
    alert('Order placed! Thank you — this is a demo flow.');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header query={query} setQuery={setQuery} cartCount={cartCount} onToggleCart={() => setCartOpen(true)} />

      <main className="max-w-7xl mx-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-2 py-1 border rounded">
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600">Showing {filtered.length} products</div>
        </div>

        <section>
          {filtered.length === 0 ? (
            <div className="text-center text-gray-500 py-12">No products matched your search.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <AnimatePresence>
                {filtered.map((p) => (
                  <ProductCard key={p.id} p={p} onOpen={(prod) => setSelected(prod)} onAdd={handleAdd} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>
      </main>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />

      <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={(p) => { handleAdd(p); setSelected(null); }} />

      <AnimatePresence>
        {showCheckout && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="bg-white rounded-lg w-full max-w-lg p-6">
              <h3 className="text-lg font-semibold">Checkout</h3>
              <p className="text-sm text-gray-600 mt-2">This demo uses a simple checkout form (no payment gateway).</p>
              <div className="mt-4 space-y-3">
                <input placeholder="Full name" className="w-full px-3 py-2 border rounded" />
                <input placeholder="Email" className="w-full px-3 py-2 border rounded" />
                <input placeholder="Shipping address" className="w-full px-3 py-2 border rounded" />
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={confirmOrder} className="flex-1 px-3 py-2 bg-green-600 text-white rounded">Place order</button>
                <button onClick={() => setShowCheckout(false)} className="px-3 py-2 border rounded">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="text-center text-sm text-gray-500 p-4">© Shoply — Demo e-commerce app</footer>
    </div>
  );
}
