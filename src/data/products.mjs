// Affiliate product catalogue — every entry needs a `store`.
// store key: meesho | flipkart | myntra | amazon | kdp  (defined in src/data/site.mjs)
//
// HONESTY NOTE: We deliberately do NOT store prices, ratings, review counts or
// "Amazon's Choice"-style badges here — those change constantly and would go stale.
// Every card simply sends the reader to the live listing, where they can see the
// current price, offers and reviews for themselves.
//
// `link` is currently the store's search page. Paste your own affiliate link here
// (Meesho Affiliate, Flipkart Affiliate, EarnKaro, Amazon Associates, Kindle ebook link)
// and run `bun build.mjs` — the whole site updates.

export const PRODUCTS = [
  // ---------------- Meesho ----------------
  {
    store: "meesho",
    name: "Vitamin C Face Serum 30ml",
    category: "Skincare",
    image: "product-serum.jpg",
    link: "https://www.meesho.com/search?q=vitamin%20c%20face%20serum",
    note: "A popular budget pick for dullness and tanning — check the ingredient list before ordering.",
  },
  {
    store: "meesho",
    name: "Niacinamide 10% Serum",
    category: "Skincare",
    image: "product-serum.jpg",
    link: "https://www.meesho.com/search?q=niacinamide%20serum",
    note: "Useful for oily skin, visible pores and excess shine.",
  },
  {
    store: "meesho",
    name: "SPF 50 Sunscreen Gel",
    category: "Skincare",
    image: "meesho.jpg",
    link: "https://www.meesho.com/search?q=spf%2050%20sunscreen%20gel",
    note: "Look for a non-sticky gel finish that sits well under makeup.",
  },
  {
    store: "meesho",
    name: "Matte Liquid Lipstick Set (4 Shades)",
    category: "Makeup",
    image: "makeup.jpg",
    link: "https://www.meesho.com/search?q=matte%20liquid%20lipstick%20set",
    note: "Nude to maroon shades — a budget-friendly option for college and functions.",
  },
  {
    store: "meesho",
    name: "Kajal + Mascara Combo",
    category: "Makeup",
    image: "makeup.jpg",
    link: "https://www.meesho.com/search?q=kajal%20mascara%20combo",
    note: "Waterproof formulas are the ones worth buying in a combo.",
  },
  {
    store: "meesho",
    name: "6-Shade Blush & Highlighter Palette",
    category: "Makeup",
    image: "makeup.jpg",
    link: "https://www.meesho.com/search?q=blush%20highlighter%20palette",
    note: "A beginner-friendly palette for soft glam looks.",
  },
  {
    store: "meesho",
    name: "Onion Hair Oil 200ml",
    category: "Hair Care",
    image: "haircare.jpg",
    link: "https://www.meesho.com/search?q=onion%20hair%20oil",
    note: "One of the most ordered budget options for seasonal hair fall.",
  },
  {
    store: "meesho",
    name: "Frizz Control Hair Serum 100ml",
    category: "Hair Care",
    image: "haircare.jpg",
    link: "https://www.meesho.com/search?q=hair%20serum%20frizz%20control",
    note: "Use two drops on damp ends to keep hair smooth in humidity.",
  },
  {
    store: "meesho",
    name: "Deep Repair Hair Mask 200g",
    category: "Hair Care",
    image: "haircare.jpg",
    link: "https://www.meesho.com/search?q=hair%20mask%20deep%20repair",
    note: "A weekly mask for dry, brittle ends.",
  },
  {
    store: "meesho",
    name: "Georgette Saree with Blouse Piece",
    category: "Ethnic",
    image: "ethnic.jpg",
    link: "https://www.meesho.com/search?q=georgette%20saree%20with%20blouse",
    note: "Light drape that works for functions and office wear alike.",
  },
  {
    store: "meesho",
    name: "Oxidised Jhumka Set",
    category: "Ethnic",
    image: "ethnic.jpg",
    link: "https://www.meesho.com/search?q=oxidised%20jhumka",
    note: "The cheapest way to finish a saree look.",
  },
  {
    store: "meesho",
    name: "Cotton Straight Kurti",
    category: "Ethnic",
    image: "ethnic.jpg",
    link: "https://www.meesho.com/search?q=cotton%20straight%20kurti",
    note: "A comfortable everyday choice for hot and humid weather.",
  },

  // ---------------- Flipkart ----------------
  {
    store: "flipkart",
    name: "SPF 50 Sunscreen Lotion 50ml",
    category: "Skincare",
    image: "meesho.jpg",
    link: "https://www.flipkart.com/search?q=sunscreen%20spf%2050",
    note: "Branded, widely reviewed option — confirm the expiry date on delivery.",
  },
  {
    store: "flipkart",
    name: "Moisturising Cream 200ml",
    category: "Skincare",
    image: "skincare.jpg",
    link: "https://www.flipkart.com/search?q=moisturising%20cream%20200ml",
    note: "A family-size pick for dry skin in winter and monsoon.",
  },
  {
    store: "flipkart",
    name: "Keratin Smooth Shampoo 340ml",
    category: "Hair Care",
    image: "haircare.jpg",
    link: "https://www.flipkart.com/search?q=keratin%20smooth%20shampoo",
    note: "Pair with a conditioner for frizz control.",
  },

  // ---------------- Myntra ----------------
  {
    store: "myntra",
    name: "Anarkali Kurta Set (Kurta + Dupatta)",
    category: "Ethnic",
    image: "ethnic.jpg",
    link: "https://www.myntra.com/anarkali-kurta",
    note: "A festive look that is easier to wear than a saree — check the size chart.",
  },
  {
    store: "myntra",
    name: "Printed Georgette Saree with Blouse",
    category: "Ethnic",
    image: "ethnic.jpg",
    link: "https://www.myntra.com/saree",
    note: "Light drape that photographs well and stays comfortable all day.",
  },
  {
    store: "myntra",
    name: "Kolhapuri Flat Sandals",
    category: "Footwear",
    image: "ethnic.jpg",
    link: "https://www.myntra.com/kolhapuri",
    note: "Works with both ethnic and casual outfits.",
  },

  // ---------------- Amazon ----------------
  {
    store: "amazon",
    name: "Niacinamide 10% Face Serum 30ml",
    category: "Skincare",
    image: "product-serum.jpg",
    link: "https://www.amazon.in/s?k=niacinamide+serum",
    note: "A beginner-safe option for oily skin — read recent reviews before buying.",
  },
  {
    store: "amazon",
    name: "Gentle Skin Cleanser 250ml",
    category: "Skincare",
    image: "skincare.jpg",
    link: "https://www.amazon.in/s?k=gentle+skin+cleanser",
    note: "Fragrance-free, non-foaming cleanser for sensitive skin.",
  },
  {
    store: "amazon",
    name: "Matte Lipstick (12 Shades)",
    category: "Makeup",
    image: "makeup.jpg",
    link: "https://www.amazon.in/s?k=matte+lipstick",
    note: "Long-wear formula for everyday office looks.",
  },

  // ---------------- Kindle / KDP ----------------
  {
    store: "kdp",
    name: "Glow Naturally: 30-Day Skincare Plan (Kindle eBook)",
    category: "Books",
    image: "hero.jpg",
    link: "https://www.amazon.in/s?k=kindle+skincare+ebook",
    note: "A short 30-day routine plan, delivered instantly to your Kindle app.",
  },
  {
    store: "kdp",
    name: "Indian Beauty Secrets: Home Remedies Handbook (Kindle)",
    category: "Books",
    image: "haircare.jpg",
    link: "https://www.amazon.in/s?k=kindle+indian+beauty+ebook",
    note: "A guide to herbs, kitchen ingredients and DIY masks.",
  },
];
