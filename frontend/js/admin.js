const STATUS_LABELS = {
  pending: "En attente",
  en_attente: "En attente",
  confirmee: "Confirmée",
  expediee: "Expédiée",
  annulee: "Annulée"
};

async function loadOrders() {
  const container = document.getElementById("orders-list") || document.getElementById("orders-table-body");
  if (!container) return;

  const res = await fetch("/api/orders");
  const orders = await res.json();

  container.innerHTML = orders
    .map((o) => {
      const code = String(o._id || "").slice(-6).toUpperCase();
      const firstItem = o.items && o.items[0] ? `${o.items[0].name} (x${o.items[0].quantity})` : "";
      const label = STATUS_LABELS[o.status] || o.status;
      return `
        <tr>
          <td>#${code}</td>
          <td>${o.customerName}</td>
          <td>${o.phone}</td>
          <td>${o.city || ""}</td>
          <td>${firstItem}</td>
          <td>${Number(o.total || 0).toLocaleString("fr-FR")} MAD</td>
          <td>${label}</td>
          <td>
            <button onclick="updateOrderStatus('${o._id}', 'confirmee')">Confirmer</button>
            <button onclick="updateOrderStatus('${o._id}', 'expediee')">Expédier</button>
            <button onclick="updateOrderStatus('${o._id}', 'annulee')">Annuler</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

async function updateOrderStatus(id, status) {
  const res = await fetch(`/api/orders/${encodeURIComponent(id)}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  if (res.ok) loadOrders();
}

window.updateOrderStatus = updateOrderStatus;
loadOrders();