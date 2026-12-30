const STATUS_LABELS = {
  pending: "En attente",
  en_attente: "En attente",
  confirmee: "Confirmée",
  expediee: "Expédiée",
  annulee: "Annulée"
};

function formatMAD(value) {
  return `${Number(value || 0).toLocaleString("fr-FR")} MAD`;
}

function getOrdersContainer() {
  return (
    document.getElementById("orders-list") ||
    document.getElementById("orders-table-body") ||
    document.querySelector("#orders-section tbody") ||
    document.querySelector("[data-orders-body]")
  );
}

function ensureOrdersSectionVisible() {
  const catalogSection =
    document.getElementById("catalog-section") ||
    document.getElementById("catalogue-section") ||
    document.querySelector("[data-section='catalog']");

  const seoSection =
    document.getElementById("seo-section") ||
    document.querySelector("[data-section='seo']");

  let ordersSection =
    document.getElementById("orders-section") ||
    document.getElementById("commandes-section") ||
    document.querySelector("[data-section='orders']");

  const ordersContainer = getOrdersContainer();

  if (!ordersSection && ordersContainer) {
    ordersSection = ordersContainer.closest("section, .card, .panel, div");
  }

  // Ila l-HTML ma fihch bloc dyal commandes, n-créiw wa7ed automatique ta7t main
  if (!ordersSection) {
    const main = document.querySelector("main") || document.body;
    ordersSection = document.createElement("section");
    ordersSection.id = "orders-section";
    ordersSection.style.marginTop = "24px";
    ordersSection.innerHTML = `
      <div style="background:#151519;border:1px solid rgba(212,175,55,0.45);border-radius:12px;padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
          <h2 style="margin:0;color:#d4af37;">Commandes clients</h2>
          <button id="refresh-orders-btn" type="button" style="padding:8px 14px;border-radius:8px;border:none;background:#d9ad55;color:#111;font-weight:700;cursor:pointer;">Actualiser</button>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;color:#f5f2eb;">
            <thead>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.15);text-align:left;">
                <th style="padding:8px;">Code</th>
                <th style="padding:8px;">Client</th>
                <th style="padding:8px;">Tél</th>
                <th style="padding:8px;">Ville</th>
                <th style="padding:8px;">Article</th>
                <th style="padding:8px;">Total</th>
                <th style="padding:8px;">Statut</th>
                <th style="padding:8px;">Actions</th>
              </tr>
            </thead>
            <tbody id="orders-table-body"></tbody>
          </table>
        </div>
      </div>
    `;
    main.appendChild(ordersSection);

    const refreshBtn = document.getElementById("refresh-orders-btn");
    if (refreshBtn) refreshBtn.addEventListener("click", loadOrders);
  }

  if (catalogSection) catalogSection.style.display = "none";
  if (seoSection) seoSection.style.display = "none";
  ordersSection.style.display = "block";
}

function showCatalogSection() {
  const catalogSection =
    document.getElementById("catalog-section") ||
    document.getElementById("catalogue-section") ||
    document.querySelector("[data-section='catalog']");
  const ordersSection =
    document.getElementById("orders-section") ||
    document.getElementById("commandes-section") ||
    document.querySelector("[data-section='orders']");
  const seoSection =
    document.getElementById("seo-section") ||
    document.querySelector("[data-section='seo']");

  if (ordersSection) ordersSection.style.display = "none";
  if (seoSection) seoSection.style.display = "none";
  if (catalogSection) catalogSection.style.display = "block";
}

async function loadStatsAndPerfumes() {
  try {
    const res = await fetch("/api/perfumes");
    if (!res.ok) return;
    const data = await res.json();
    const perfumes = Array.isArray(data) ? data : data.perfumes || [];

    const totalPerfumes = perfumes.length;
    const totalStock = perfumes.reduce((sum, p) => sum + Number(p.stock || 0), 0);
    const totalValue = perfumes.reduce(
      (sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0),
      0
    );
    const totalViews = perfumes.reduce((sum, p) => sum + Number(p.views || 0), 0);

    const statCards = document.querySelectorAll(".stat-value, .kpi-value, [data-stat]");
    if (statCards.length >= 4) {
      statCards[0].textContent = String(totalPerfumes);
      statCards[1].textContent = String(totalStock);
      statCards[2].textContent = formatMAD(totalValue);
      statCards[3].textContent = String(totalViews);
    }
  } catch (err) {
    console.error("Erreur chargement stats/catalogue:", err);
  }
}

async function loadOrders() {
  ensureOrdersSectionVisible();
  const container = getOrdersContainer();
  if (!container) return;

  container.innerHTML = `<tr><td colspan="8" style="padding:12px;">Chargement des commandes...</td></tr>`;

  try {
    const res = await fetch("/api/orders");
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    const orders = Array.isArray(data) ? data : data.orders || [];

    if (!orders.length) {
      container.innerHTML = `<tr><td colspan="8" style="padding:12px;">Aucune commande trouvée.</td></tr>`;
      return;
    }

    container.innerHTML = orders
      .map((o) => {
        const code = String(o._id || "").slice(-6).toUpperCase();
        const itemsList = Array.isArray(o.items) ? o.items : [];
        const firstItem = itemsList.length
          ? itemsList
              .map((it) => `${it.brand ? it.brand + " " : ""}${it.name || "Parfum"} (x${it.quantity || 1})`)
              .join(", ")
          : "Article non précisé";
        const label = STATUS_LABELS[o.status] || o.status || "En attente";

        return `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
            <td style="padding:10px;">#${code}</td>
            <td style="padding:10px;">${o.customerName || "-"}</td>
            <td style="padding:10px;">${o.phone || "-"}</td>
            <td style="padding:10px;">${o.city || "-"}</td>
            <td style="padding:10px;">${firstItem}</td>
            <td style="padding:10px;">${formatMAD(o.total)}</td>
            <td style="padding:10px;">${label}</td>
            <td style="padding:10px;display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" onclick="updateOrderStatus('${o._id}', 'confirmee')">Confirmer</button>
              <button type="button" onclick="updateOrderStatus('${o._id}', 'expediee')">Expédier</button>
              <button type="button" onclick="updateOrderStatus('${o._id}', 'annulee')">Annuler</button>
            </td>
          </tr>
        `;
      })
      .join("");
  } catch (err) {
    console.error("Erreur chargement commandes:", err);
    container.innerHTML = `<tr><td colspan="8" style="padding:12px;color:#f87171;">Erreur de chargement des commandes (${err.message}).</td></tr>`;
  }
}

async function updateOrderStatus(id, status) {
  const res = await fetch(`/api/orders/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  if (res.ok) {
    await loadOrders();
  }
}

function bindSidebarNavigation() {
  const navItems = document.querySelectorAll("aside a, aside button, nav a, nav button, .sidebar a, .sidebar button");
  navItems.forEach((el) => {
    const text = (el.textContent || "").trim().toLowerCase();
    if (text.includes("commande")) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        loadOrders();
      });
    } else if (text.includes("catalogue")) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showCatalogSection();
        loadStatsAndPerfumes();
      });
    }
  });
}

window.updateOrderStatus = updateOrderStatus;
window.loadOrders = loadOrders;

document.addEventListener("DOMContentLoaded", () => {
  bindSidebarNavigation();
  loadStatsAndPerfumes();
});