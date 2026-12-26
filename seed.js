const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "backend", ".env") });
const connectDB = require("./backend/config/db");
const Perfume = require("./backend/models/Perfume");

const perfumes = [
  // Azzaro
  { name: "Azzaro Pour Homme Intense", brand: "Azzaro", price: 890, image: "../images/azzaro/azzaro-pour-homme-intense.jpg" },
  { name: "Azzaro Sport", brand: "Azzaro", price: 690, image: "../images/azzaro/azzaro-sport.jpg" },
  { name: "Chrome Extreme", brand: "Azzaro", price: 780, image: "../images/azzaro/chrome-extreme.jpg" },
  { name: "The Most Wanted Eau de Parfum", brand: "Azzaro", price: 1120, image: "../images/azzaro/the-most-wanted-eau-de-parfum.jpg" },
  { name: "Wanted by Night", brand: "Azzaro", price: 990, image: "../images/azzaro/wanted-by-night.jpg" },

  // Chanel
  { name: "Bleu de Chanel L'Exclusif", brand: "Chanel", price: 2250, image: "../images/chanel/bleu-de-chanel-lexclusif.jpg" },
  { name: "Allure Homme Sport", brand: "Chanel", price: 1580, image: "../images/chanel/allure-homme-sport.jpg" },
  { name: "Bleu de Chanel EDP", brand: "Chanel", price: 1690, image: "../images/chanel/bleu-de-chanel-edp.jpg" },

  // Creed (UrPerfume / ForYou)
  { name: "Absolu Aventus", brand: "Creed", price: 3600, image: "../images/creed/absolu-aventus.jpg" },
  { name: "Aventus", brand: "Creed", price: 3350, image: "../images/creed/aventus.jpg" },
  { name: "Original Santal", brand: "Creed", price: 3300, image: "../images/creed/original-santal.jpg" },
  { name: "Silver Mountain Water", brand: "Creed", price: 2900, image: "../images/creed/silver-mountain-water.jpg" },
  { name: "Viking", brand: "Creed", price: 3100, image: "../images/creed/viking.jpg" },

  // Dior (Dior MA / Palmarosa)
  { name: "Dior Homme Sport", brand: "Dior", price: 1143, image: "../images/dior/dior-homme-sport.jpg" },
  { name: "Dior Fahrenheit", brand: "Dior", price: 1041, image: "../images/dior/dior-fahrenheit.jpg" },
  { name: "Dior Homme Intense", brand: "Dior", price: 1177, image: "../images/dior/dior-homme-intense.jpg" },
  { name: "Dior Sauvage EDT", brand: "Dior", price: 996, image: "../images/dior/dior-sauvage-edt.jpg" },
  { name: "Dior Sauvage Elixir", brand: "Dior", price: 1969, image: "../images/dior/dior-sauvage-elixir.jpg" },

  // Dolce&Gabbana
  { name: "Devotion Pour Homme", brand: "Dolce&Gabbana", price: 1180, image: "../images/dolce-gabbana/devotion-pour-homme.jpg" },
  { name: "K Intense", brand: "Dolce&Gabbana", price: 1150, image: "../images/dolce-gabbana/k-intense.jpg" },
  { name: "Light Blue Intense", brand: "Dolce&Gabbana", price: 980, image: "../images/dolce-gabbana/light-blue-intense.jpg" },
  { name: "Pour Homme Intenso", brand: "Dolce&Gabbana", price: 940, image: "../images/dolce-gabbana/pour-homme-intenso.jpg" },
  { name: "The One EDP", brand: "Dolce&Gabbana", price: 1120, image: "../images/dolce-gabbana/the-one-edp.jpg" },

  // Giorgio Armani (Palmarosa — prix catalogue)
  { name: "Acqua di Giò Parfum", brand: "Giorgio Armani", price: 1320, image: "../images/giorgio-armani/acqua-di-gio-parfum.jpg" },
  { name: "Acqua di Giò Profondo", brand: "Giorgio Armani", price: 1100, image: "../images/giorgio-armani/acqua-di-gio-profondo.jpg" },
  { name: "Armani Code EDP", brand: "Giorgio Armani", price: 1320, image: "../images/giorgio-armani/armani-code-edp.jpg" },
  { name: "Stronger With You Amber", brand: "Giorgio Armani", price: 1260, image: "../images/giorgio-armani/stronger-with-you-amber.jpg" },
  { name: "Stronger With You Intensely", brand: "Giorgio Armani", price: 1280, image: "../images/giorgio-armani/stronger-with-you-intensely.jpg" },

  // Jean Paul Gaultier (Faces / Marionnaud Maroc)
  { name: "Le Beau", brand: "Jean Paul Gaultier", price: 1190, image: "../images/jean-paul-gaultier/jpg-le-beau.jpg" },
  { name: "Le Male Elixir", brand: "Jean Paul Gaultier", price: 1390, image: "../images/jean-paul-gaultier/jpg-le-male-elixir.jpg" },
  { name: "Le Male Le Parfum", brand: "Jean Paul Gaultier", price: 1320, image: "../images/jean-paul-gaultier/jpg-le-male-le-parfum.jpg" },
  { name: "Scandal Pour Homme", brand: "Jean Paul Gaultier", price: 955, image: "../images/jean-paul-gaultier/jpg-scandal.jpg" },
  { name: "Ultra Male", brand: "Jean Paul Gaultier", price: 944, image: "../images/jean-paul-gaultier/jpg-ultra-male.jpg" },

  // Lacoste (Marionnaud Maroc)
  { name: "L.12.12 Blanc", brand: "Lacoste", price: 727, image: "../images/lacoste/l-12-12-blanc.jpg" },
  { name: "L.12.12 French Panache", brand: "Lacoste", price: 780, image: "../images/lacoste/l-12-12-french-panache.jpg" },
  { name: "L.12.12 Magnetic", brand: "Lacoste", price: 770, image: "../images/lacoste/l-12-12-magnetic.jpg" },
  { name: "L.12.12 Noir", brand: "Lacoste", price: 704, image: "../images/lacoste/l-12-12-noir.jpg" },

  // Lattafa (Lattafa Maroc)
  { name: "Asad Bourbon", brand: "Lattafa", price: 420, image: "../images/lattafa/asad-bourbon.jpg" },
  { name: "Khamrah Waha", brand: "Lattafa", price: 519, image: "../images/lattafa/khamrah-waha.jpg" },
  { name: "Khamrah", brand: "Lattafa", price: 461, image: "../images/lattafa/khamrah.jpg" },
  { name: "Qaed Al Fursan", brand: "Lattafa", price: 360, image: "../images/lattafa/qaed-al-fursan.jpg" },

  // Paco Rabanne (Marionnaud / ForYou Maroc)
  { name: "1 Million EDT", brand: "Paco Rabanne", price: 850, image: "../images/paco-rabanne/1-million-edt.jpg" },
  { name: "1 Million Lucky", brand: "Paco Rabanne", price: 1050, image: "../images/paco-rabanne/1-million-lucky.jpg" },
  { name: "Invictus Victory Elixir", brand: "Paco Rabanne", price: 850, image: "../images/paco-rabanne/invictus-victory-elixir.jpg" },
  { name: "Invictus Victory", brand: "Paco Rabanne", price: 968, image: "../images/paco-rabanne/invictus-victory.jpg" },
  { name: "Phantom Parfum", brand: "Paco Rabanne", price: 945, image: "../images/paco-rabanne/phantom-parfum.jpg" },

  // Valentino (Faces Maroc)
  { name: "Born in Roma Coral Fantasy", brand: "Valentino", price: 1270, image: "../images/valentino/born-in-roma-coral-fantasy.jpg" },
  { name: "Born in Roma Green Stravaganza", brand: "Valentino", price: 950, image: "../images/valentino/born-in-roma-green-stravaganza.jpg" },
  { name: "Uomo Born in Roma", brand: "Valentino", price: 950, image: "../images/valentino/uomo-born-in-roma.jpg" },
  { name: "Uomo Intense", brand: "Valentino", price: 1050, image: "../images/valentino/uomo-intense.jpg" },

  // Yves Saint Laurent (Faces Maroc)
  { name: "La Nuit de L'Homme", brand: "Yves Saint Laurent", price: 1140, image: "../images/yves-saint-laurent/la-nuit-de-lhomme.jpg" },
  { name: "MYSLF Le Parfum", brand: "Yves Saint Laurent", price: 1420, image: "../images/yves-saint-laurent/myslf-le-parfum.jpg" },
  { name: "Y Elixir", brand: "Yves Saint Laurent", price: 1680, image: "../images/yves-saint-laurent/y-elixir.jpg" },
  { name: "La Nuit de L'Homme Bleu Électrique", brand: "Yves Saint Laurent", price: 1240, image: "../images/yves-saint-laurent/la-nuit-de-lhomme-bleu-electrique.jpg" },
  { name: "Y Eau de Parfum", brand: "Yves Saint Laurent", price: 1050, image: "../images/yves-saint-laurent/y-eau-de-parfum.jpg" }
].map((p) => ({
  ...p,
  stock: 10,
  seoDescription: `${p.brand} ${p.name} — parfum authentique disponible sur B-Luxe Parfums.`
}));

async function runSeed() {
  try {
    await connectDB();
    for (const p of perfumes) {
      await Perfume.updateOne(
        { name: p.name, brand: p.brand },
        { $set: p },
        { upsert: true }
      );
    }
    console.log(`Seed terminé : ${perfumes.length} parfums synchronisés.`);
    process.exit(0);
  } catch (err) {
    console.error("Erreur seed :", err.message);
    process.exit(1);
  }
}

runSeed();