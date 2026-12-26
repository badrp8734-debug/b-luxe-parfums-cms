const grid = document.getElementById("perfumes-grid");
const statusText = document.getElementById("status-text");
const searchInput = document.getElementById("search-input");
const brandSelect = document.getElementById("brand-select");

let allPerfumes = [];

function normalizeImagePath(imgPath) {
  if (!imgPath) return "/images/placeholder.jpg";
  if (imgPath.startsWith("http")) return imgPath;
  const cleaned = imgPath.replace(/^(\.\.\/)+/, "/");
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

function renderPerfumes(items) {
  grid.innerHTML = "";
  if (!items.length) {
    statusText.textContent = "Aucun parfum trouvé.";
    return;
  }

  statusText.textContent = `${items.length} parfum(s) affiché(s)`;

  for (const p of items) {
    const card = document.createElement("article");
    card.className = "card";
    card.style.cursor = "pointer";

    const imgSrc = normalizeImagePath(p.image);
    const priceText = p.price != null ? `${p.price} MAD` : "";

    card.innerHTML = `
      <img src="${imgSrc}" alt="${p.name || "Parfum"}" loading="lazy" />
      <div class="card-body">
        <span class="brand-label">${p.brand || ""}</span>
        <h2 class="title">${p.name || "Sans nom"}</h2>
        <div class="price">${priceText}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      window.location.href = `/html/product.html?id=${p._id}`;
    });

    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      img.style.objectFit = "contain";
      img.alt = "Image indisponible";
    });

    grid.appendChild(card);
  }
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const brand = brandSelect.value;

  const filtered = allPerfumes.filter((p) => {
    const matchesBrand = !brand || p.brand === brand;
    const matchesText =
      !q ||
      (p.name && p.name.toLowerCase().includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q));
    return matchesBrand && matchesText;
  });

  renderPerfumes(filtered);
}

async function loadPerfumes() {
  try {
    const res = await fetch("/api/perfumes");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    allPerfumes = await res.json();

    const brands = [...new Set(allPerfumes.map((p) => p.brand).filter(Boolean))].sort();
    for (const b of brands) {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b;
      brandSelect.appendChild(opt);
    }

    renderPerfumes(allPerfumes);
  } catch (err) {
    statusText.textContent = `Erreur de chargement : ${err.message}`;
  }
}

searchInput.addEventListener("input", applyFilters);
brandSelect.addEventListener("change", applyFilters);
loadPerfumes();