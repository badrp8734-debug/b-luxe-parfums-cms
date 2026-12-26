const nodemailer = require("nodemailer");

function createTransporter() {
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass }
  });
}

async function sendOrderEmail(order) {
  const transporter = createTransporter();
  if (!transporter) {
    throw new Error("SMTP_USER ou SMTP_PASS manquant dans backend/.env");
  }

  const to = (process.env.ORDER_NOTIFY_EMAIL || process.env.SMTP_USER).trim();
  const code = String(order._id || "").slice(-6).toUpperCase();
  const items = order.items || [];

  const textLines = [
    `NEW ORDER — B-LUXE PARFUMS (#${code})`,
    `Client : ${order.customerName}`,
    `Téléphone : ${order.phone}`,
    `Email client : ${order.customerEmail || "-"}`,
    `Ville : ${order.city || "Fès"}`,
    `Adresse : ${order.address || "-"}`,
    `Total : ${Number(order.total || 0).toLocaleString("fr-FR")} MAD`,
    `Statut : ${order.status || "en_attente"}`,
    "",
    "Articles :",
    ...items.map((it) => `- ${it.brand ? it.brand + " " : ""}${it.name} x${it.quantity} (${it.price} MAD)`)
  ];

  const rowsHtml = items
    .map(
      (it) => `
      <tr>
        <td style="padding:6px 8px;border-bottom:1px solid #2a2822;">${it.brand ? it.brand + " " : ""}${it.name}</td>
        <td style="padding:6px 8px;border-bottom:1px solid #2a2822;text-align:center;">${it.quantity}</td>
        <td style="padding:6px 8px;border-bottom:1px solid #2a2822;text-align:right;">${Number(it.price || 0).toLocaleString("fr-FR")} MAD</td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;background:#0d0d0d;color:#f5f2eb;padding:20px;border-radius:10px;border:1px solid #d9ad55;">
      <h2 style="margin:0 0 12px;color:#d9ad55;">New Order #${code} — B-LUXE PARFUMS</h2>
      <p style="margin:4px 0;"><strong>Client :</strong> ${order.customerName}</p>
      <p style="margin:4px 0;"><strong>Téléphone :</strong> ${order.phone}</p>
      <p style="margin:4px 0;"><strong>Ville :</strong> ${order.city || "Fès"}</p>
      <p style="margin:4px 0;"><strong>Adresse :</strong> ${order.address || "-"}</p>
      <p style="margin:4px 0 14px;"><strong>Statut :</strong> ${order.status || "en_attente"}</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr>
            <th style="text-align:left;padding:6px 8px;border-bottom:1px solid #d9ad55;color:#e8d3a5;">Article</th>
            <th style="text-align:center;padding:6px 8px;border-bottom:1px solid #d9ad55;color:#e8d3a5;">Qté</th>
            <th style="text-align:right;padding:6px 8px;border-bottom:1px solid #d9ad55;color:#e8d3a5;">Prix</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <p style="margin:14px 0 0;font-size:16px;color:#d9ad55;"><strong>Total : ${Number(order.total || 0).toLocaleString("fr-FR")} MAD</strong></p>
    </div>
  `;

  await transporter.sendMail({
    from: `"B-Luxe Parfums" <${process.env.SMTP_USER.trim()}>`,
    to,
    subject: `New Order #${code} — ${order.customerName} (${order.total} MAD)`,
    text: textLines.join("\n"),
    html
  });
}

module.exports = { sendOrderEmail };