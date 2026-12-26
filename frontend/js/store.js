const CART_KEY = "bluxe_cart_v1";
const API = "/api";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartBadge();
}

function addToCart(perfume, quantity = 1) {
  const cart = getCart();
  const qty = Math.max(1, Number(quantity) || 1);
  const idx = cart.findIndex((item) => item._id === perfume._id);

  if (idx >= 0) {
    cart[idx].quantity += qty;
  } else {
    cart.push({
      _id: perfume._id,
      name: perfume.name,
      brand: perfume.brand,
      price: Number(perfume.price) || 0,
      image: perfume.image || "",
      quantity: qty,
    });
  }

  saveCart(cart);
}

function removeFromCart(id) {
  saveCart(getCart().filter((item) => item._id !== id));
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  badge.textContent = String(count);
}

async function submitOrder({ customerName, phone, city = "Fès", address = "" }) {
  const cart = getCart();
  if (!cart.length) {
    return { ok: false, error: "Le panier est vide." };
  }

  const payload = {
    customerName: customerName.trim(),
    phone: phone.trim(),
    city: city.trim(),
    address: address.trim(),
    items: cart.map((item) => ({
      perfume: item._id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total: getCartTotal(),
  };

  try {
    const res = await fetch(`${API}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return { ok: false, error: `Erreur API (${res.status})` };
    }

    const data = await res.json().catch(() => ({}));
    clearCart();
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

window.BLuxeStore = {
  getCart,
  saveCart,
  addToCart,
  removeFromCart,
  clearCart,
  getCartTotal,
  updateCartBadge,
  submitOrder,
};

document.addEventListener("DOMContentLoaded", updateCartBadge);