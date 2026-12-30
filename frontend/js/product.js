const params = new URLSearchParams(window.location.search);
const perfumeId = params.get("id");
const ADMIN_WHATSAPP = "212616090772";

const containerEl = document.getElementById("product-detail") || document.querySelector("main");

const MOROCCO_CITIES = [
  "Fès", "Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", "Meknès",
  "Oujda", "Kénitra", "Tétouan", "Safi", "El Jadida", "Nador", "Beni Mellal",
  "Mohammedia", "Khémisset", "Khouribga", "Settat", "Berkane", "Taza",
  "Larache", "Guelmim", "Laâyoune", "Dakhla", "Errachidia", "Ouarzazate",
  "Ifrane", "Sefrou", "Midelt", "Azrou", "Taounate", "Chefchaouen",
  "Al Hoceïma", "Essaouira", "Taroudant", "Tiznit", "Inzegane", "Aït Melloul",
  "Salé", "Témara", "Skhirat", "Bouskoura", "Berrechid", "Ksar El Kébir",
  "Fnideq", "M'diq", "Martil", "Sidi Kacem", "Sidi Slimane", "Fquih Ben Salah",
  "Azilal", "Khenifra", "Guercif", "Taourirt", "Jerada", "Figuig",
  "Zagora", "Tinghir", "Tan-Tan", "Smara", "Boujdour", "Es-Semara"
];

let currentPerfume = null;

function formatPrice(price) {
  return `${Number(price || 0).toLocaleString("fr-FR")} MAD`;
}

function buildWhatsAppOrderUrl(order) {
  const code = String(order._id || "").slice(-6).toUpperCase();
  const itemsText = (order.items || [])
    .map((it) => `- ${it.brand ? it.brand + " " : ""}${it.name} x${it.quantity} (${it.price} MAD)`)
    .join("\n");

  const message = [
    `Nouvelle commande B-LUXE PARFUMS (#${code})`,
    `Client: ${order.customerName}`,
    `Tél: ${order.phone}`,
    `Ville: ${order.city || "Fès"}`,
    `Adresse: ${order.address || "-"}`,
    `Articles:\n${itemsText}`,
    `Total: ${order.total} MAD`,
    `Statut: ${order.status}`
  ].join("\n");

  return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function renderPerfume(perfume) {
  currentPerfume = perfume;
  const imgSrc = perfume.image || "/images/b-luxe-logo.png";

  const cityOptions = MOROCCO_CITIES.map(
    (city) => `<option value="${city}"${city === "Fès" ? " selected" : ""}>${city}</option>`
  ).join("");

  containerEl.innerHTML = `
    <div class="product-layout" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;margin-top:20px;">
      <div style="background:#fff;border-radius:12px;padding:24px;display:flex;align-items:center;justify-content:center;">
        <img
          src="${imgSrc}"
          alt="${perfume.brand} ${perfume.name}"
          style="max-width:100%;max-height:380px;object-fit:contain;"
          onerror="this.onerror=null;this.src='/images/b-luxe-logo.png';"
        />
      </div>
      <div style="background:#151519;border:1px solid rgba(212,175,55,0.45);border-radius:12px;padding:24px;">
        <div style="color:#d4af37;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;">${perfume.brand || ""}</div>
        <h1 style="margin:6px 0 10px;">${perfume.name || ""}</h1>
        <div style="color:#d4af37;font-size:26px;font-weight:700;margin-bottom:14px;">${formatPrice(perfume.price)}</div>
        <p style="color:#b5afa3;margin:0 0 12px;">${perfume.description || `${perfume.brand} ${perfume.name} — parfum authentique disponible sur B-Luxe Parfums.`}</p>
        <p style="margin:0 0 6px;"><strong>Notes olfactives :</strong> ${perfume.notes || "Non précisées"}</p>
        <p style="margin:0 0 18px;"><strong>Disponibilité :</strong> ${perfume.stock > 0 ? `En stock (${perfume.stock})` : "Rupture de stock"}</p>

        <form id="order-form" style="display:flex;flex-direction:column;gap:10px;">
          <input id="customer-name" type="text" placeholder="Nom complet" required style="padding:10px 12px;border-radius:8px;border:1px solid #333;background:#fff;color:#111;" />
          <input id="customer-email" type="email" placeholder="Email (optionnel)" style="padding:10px 12px;border-radius:8px;border:1px solid #333;background:#fff;color:#111;" />
          <input id="customer-phone" type="tel" placeholder="Téléphone (ex: 0616090772)" required style="padding:10px 12px;border-radius:8px;border:1px solid #333;background:#fff;color:#111;" />
          <select id="customer-city" required style="padding:10px 12px;border-radius:8px;border:1px solid #d4af37;background:#0c0c0f;color:#f5f2eb;">
            ${cityOptions}
          </select>
          <input id="customer-address" type="text" placeholder="Adresse de livraison" required style="padding:10px 12px;border-radius:8px;border:1px solid #333;background:#fff;color:#111;" />
          <input id="order-qty" type="number" min="1" max="${Math.max(1, perfume.stock || 1)}" value="1" required style="padding:10px 12px;border-radius:8px;border:1px solid #333;background:#0c0c0f;color:#fff;" />
          <button
            type="submit"
            ${perfume.stock <= 0 ? "disabled" : ""}
            style="padding:12px 18px;border-radius:8px;border:none;background:#d9ad55;color:#111;font-weight:700;cursor:pointer;"
          >
            Commander maintenant
          </button>
        </form>
        <div id="order-feedback" style="margin-top:12px;"></div>
      </div>
    </div>
  `;

  const form = document.getElementById("order-form");
  const feedbackEl = document.getElementById("order-feedback");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentPerfume) return;

    const customerName = document.getElementById("customer-name").value.trim();
    const customerEmail = document.getElementById("customer-email").value.trim() || "client@b-luxe.ma";
    const phone = document.getElementById("customer-phone").value.trim();
    const city = document.getElementById("customer-city").value;
    const address = document.getElementById("customer-address").value.trim();
    const quantity = Math.max(1, Number(document.getElementById("order-qty").value) || 1);
    const unitPrice = Number(currentPerfume.price || 0);
    const total = unitPrice * quantity;

    const items = [
      {
        perfumeId: currentPerfume._id,
        brand: currentPerfume.brand || "",
        name: currentPerfume.name || "",
        price: unitPrice,
        quantity
      }
    ];

    feedbackEl.innerHTML = `<p style="color:#e8d3a5;margin:0;">Envoi de la commande...</p>`;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          phone,
          city,
          address,
          perfumeId: currentPerfume._id,
          quantity,
          items,
          total
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur commande");

      const orderData = {
        ...data,
        items: Array.isArray(data.items) && data.items.length ? data.items : items,
        phone: data.phone || phone,
        city: data.city || city,
        address: data.address || address,
        total: data.total ?? total,
        status: data.status || "pending"
      };

      const orderCode = String(orderData._id || "").slice(-6).toUpperCase();
      const waUrl = buildWhatsAppOrderUrl(orderData);

      feedbackEl.innerHTML = `
        <p style="color:#6ee7b7;margin:0 0 10px;">Commande enregistrée (#${orderCode}) — ${city} — En attente de confirmation.</p>
        <a
          href="${waUrl}"
          target="_blank"
          rel="noopener noreferrer"
          style="display:inline-block;padding:10px 16px;border-radius:8px;background:#25d366;color:#0b1410;font-weight:700;text-decoration:none;"
        >
          Envoyer sur WhatsApp (0616090772)
        </a>
      `;

      const waWin = window.open(waUrl, "_blank", "noopener,noreferrer");
      if (!waWin) {
        feedbackEl.insertAdjacentHTML(
          "beforeend",
          `<p style="color:#e8d3a5;margin:8px 0 0;">Pop-up bloquée : clique sur le bouton WhatsApp ci-dessus.</p>`
        );
      }

      form.reset();
      document.getElementById("customer-city").value = "Fès";
      loadPerfume();
    } catch (err) {
      feedbackEl.innerHTML = `<p style="color:#f87171;margin:0;">${err.message || "Erreur lors de l'envoi (vérifie la route POST /api/orders)."}</p>`;
    }
  });
}

async function loadPerfume() {
  if (!perfumeId) {
    containerEl.innerHTML = "<p>Produit introuvable.</p>";
    return;
  }

  try {
    const res = await fetch(`/api/perfumes/${encodeURIComponent(perfumeId)}`);
    if (!res.ok) throw new Error("Parfum introuvable");
    const perfume = await res.json();
    renderPerfume(perfume);
  } catch (err) {
    containerEl.innerHTML = `<p>${err.message}</p>`;
  }
}

loadPerfume();