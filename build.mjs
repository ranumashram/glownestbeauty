// Static site builder — run: bun build.mjs
// Content edits ke baad this command dobara chalayein.

import fs from "node:fs";
import path from "node:path";
import { POSTS } from "./src/data/posts.mjs";
import { PRODUCTS } from "./src/data/products.mjs";
import { SITE } from "./src/data/site.mjs";

const OUT = ".";
const POSTS_DIR = path.join(OUT, "posts");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const CAT_META = {
  "Skincare": { emoji: "🌸", blurb: "Routines, ingredients and product picks" },
  "Makeup": { emoji: "💄", blurb: "Quick looks and budget kits" },
  "Hair Care": { emoji: "🌿", blurb: "Hair fall, frizz and growth care" },
  "Meesho Finds": { emoji: "🛍️", blurb: "Budget shopping guides and reviews" },
  "Blogging": { emoji: "✍️", blurb: "Beauty blogs and affiliate tips" },
  "Deals": { emoji: "🏷️", blurb: "Today's affiliate picks" },
  "Shopping Guide": { emoji: "🛒", blurb: "What to buy where" },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtDate = (iso) => {
  const d = new Date(iso + "T00:00:00");
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

const SITE_URL = String(SITE.url).replace(/\/$/, "");
const abs = (p = "") => `${SITE_URL}/${p}`;
const jsonldTag = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const STORE_KEYS = Object.keys(SITE.stores);
const storeCount = (key) => PRODUCTS.filter((p) => p.store === key).length;
// Stores that actually have shop picks — a store used only for deal boxes (e.g. Purality) stays out of the strip.
const shopStores = STORE_KEYS.filter((k) => storeCount(k) > 0);
const sorted = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
const counts = POSTS.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {});
const categories = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

/* ------------------------------------------------------------------ icons */
const ICON = {
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>`,
  menu: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  up: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
  instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>`,
  pinterest: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.9-.2-2.2 0-3.1l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-.9 3.9-.3 1.2.6 2.1 1.7 2.1 2 0 3.5-2.2 3.5-5.3 0-2.7-1.9-4.6-4.6-4.6-3.1 0-4.9 2.3-4.9 4.7"/></svg>`,
  youtube: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" fill="currentColor" stroke="none"/></svg>`,
  facebook: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M14.5 8.5H17V5h-2.5C12.6 5 11 6.6 11 8.5V11H8.5v3.5H11V21h3.5v-6.5H17V11h-2.5V9c0-.3.2-.5.5-.5"/></svg>`,
  whatsapp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L4 20.5l1.4-4a8.4 8.4 0 1 1 15.1-4.8Z"/><path d="M9 9.5c0 3 2.2 5 5 5.2"/></svg>`,
  copy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a2.5 2.5 0 0 0-2.5 2.5V13"/></svg>`,
};

const socialIcons = (base, cls = "social-row") => `
  <div class="${cls}">
    <a href="${SITE.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
    <a href="${SITE.socials.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICON.youtube}</a>
    <a href="${SITE.socials.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.facebook}</a>
  </div>`;

/* ------------------------------------------------------------------ shell */
const NAV = [
  { href: "index.html", label: "Home", key: "home" },
  { href: "blog.html", label: "Blog", key: "blog" },
  { href: "shop.html", label: "Shop", key: "shop" },
  { href: "about.html", label: "About", key: "about" },
  { href: "contact.html", label: "Contact", key: "contact" },
];

function head({ title, desc, base, canonicalPath = "", type = "website", image = "assets/images/glownest-logo.webp", jsonld = [] }) {
  const canonical = abs(canonicalPath);
  const shareImage = /^https?:/.test(image) ? image : abs(image);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#c2546b">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${type}">
<meta property="og:image" content="${shareImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${shareImage}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/css/style.css">
<link rel="icon" type="image/png" sizes="256x256" href="${base}assets/images/glownest-icon.png">
<link rel="apple-touch-icon" sizes="180x180" href="${base}assets/images/glownest-icon-180.png">
${jsonld.map(jsonldTag).join("\n")}
</head>
<body>`;
}

function header({ base, active }) {
  return `<div class="topbar">
  <div class="container">
    <p>✦ Honest beauty reviews and budget finds from five stores</p>
    <div class="topbar-links">
      <a href="${SITE.socials.instagram}" target="_blank" rel="noopener">Instagram</a>
      <a href="${SITE.socials.facebook}" target="_blank" rel="noopener">Facebook</a>
      <a href="${base}contact.html">Work with us</a>
    </div>
  </div>
</div>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${base}index.html" aria-label="${esc(SITE.name)} home">
      <img class="brand-mark" src="${base}assets/images/glownest-icon.png" alt="" width="46" height="46" decoding="async">
      <span class="brand-text">
        <span class="brand-name">${esc(SITE.name)}</span>
        <span class="brand-tag">Beauty · Skincare · Finds</span>
      </span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Main navigation">
      ${NAV.map((n) => `<a href="${base}${n.href}"${n.key === active ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
    </nav>
    <div class="header-actions">
      <button class="icon-btn js-search-toggle" type="button" aria-label="Search">${ICON.search}</button>
      <button class="icon-btn nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Menu">${ICON.menu}</button>
    </div>
  </div>
  <div class="search-panel">
    <div class="container">
      <form class="search-form" action="${base}blog.html" method="get" role="search">
        <label class="sr-only" for="site-search">Search posts</label>
        <input id="site-search" type="search" name="q" placeholder="Search: serum, saree, hair fall…">
        <button class="btn btn-primary" type="submit">Search</button>
      </form>
    </div>
  </div>
</header>

<div class="ticker">
  <div class="container">
    <span class="ticker-label">Trending</span>
    <div class="ticker-viewport">
      <div class="ticker-track">
        ${SITE.trending.map((t) => `<a href="${base}blog.html?q=${encodeURIComponent(t.split(" ").slice(-2).join(" "))}">${esc(t)}</a>`).join("")}
      </div>
    </div>
  </div>
</div>`;
}

function footer({ base }) {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${base}index.html">
          <img class="brand-mark" src="${base}assets/images/glownest-icon.png" alt="" width="46" height="46" loading="lazy" decoding="async">
          <span class="brand-text">
            <span class="brand-name">${esc(SITE.name)}</span>
            <span class="brand-tag">Beauty · Skincare · Finds</span>
          </span>
        </a>
        <p style="margin-top:16px">${esc(SITE.description)}</p>
        <p style="margin-top:10px;font-size:.85rem">Founder &amp; Editor: <strong style="color:#fff">${esc(SITE.owner)}</strong></p>
        ${socialIcons(base)}
      </div>
      <div>
        <h4>Explore</h4>
        <ul class="footer-links">
          <li><a href="${base}index.html">Home</a></li>
          <li><a href="${base}blog.html">All Posts</a></li>
          <li><a href="${base}shop.html">Shop Finds</a></li>
          <li><a href="${base}about.html">About</a></li>
          <li><a href="${base}contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Categories</h4>
        <ul class="footer-links">
          ${categories.map((c) => `<li><a href="${base}blog.html?cat=${encodeURIComponent(c)}">${esc(c)}</a></li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="footer-links">
          <li><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
          <li><a href="${base}affiliate-disclosure.html">Affiliate Disclosure</a></li>
          <li><a href="${base}privacy-policy.html">Privacy Policy</a></li>
        </ul>
        <p style="margin-top:14px;font-size:.82rem">For collaborations and PR, email us — we reply within two days.</p>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span class="js-year">2026</span> ${esc(SITE.name)} · Owned &amp; edited by ${esc(SITE.owner)}. All rights reserved.</span>
      <span>This site uses affiliate links — at no extra cost to you.</span>
    </div>
  </div>
</footer>
<div class="cookie-bar" id="cookie-bar" role="dialog" aria-label="Cookie consent" hidden>
  <div class="cookie-inner">
    <p><strong>Cookies on ${esc(SITE.name)}.</strong> We use essential cookies and local storage to keep the site working. If ads or analytics are switched on, Google and its partners may also use cookies. Read the <a href="${base}privacy-policy.html">Privacy Policy</a>.</p>
    <div class="cookie-actions">
      <button type="button" class="btn btn-primary btn-sm" data-cookie="accept">Accept</button>
      <button type="button" class="btn btn-ghost btn-sm" data-cookie="decline">Decline</button>
    </div>
  </div>
</div>
<button class="to-top" type="button" aria-label="Back to top">${ICON.up}</button>
<script src="${base}assets/js/main.js"></script>
</body>
</html>`;
}

function page({ title, desc, base = "", active = "", body, canonicalPath = "", jsonld = [] }) {
  return head({ title, desc, base, canonicalPath, jsonld }) + header({ base, active }) + body + footer({ base });
}

/* ------------------------------------------------------------------ cards */
function postCard(post, base) {
  return `<article class="post-card js-post-item reveal" data-cat="${esc(post.category)}"
      data-search="${esc([post.title, post.excerpt, post.category, ...post.tags].join(" "))}">
    <a class="post-thumb" href="${base}posts/${post.slug}.html" aria-hidden="true" tabindex="-1">
      <img src="${base}assets/images/${post.image}" alt="${esc(post.title)}" loading="lazy">
      <span class="chip">${esc(post.category)}</span>
    </a>
    <div class="post-body">
      <div class="post-meta"><span>${fmtDate(post.date)}</span><span class="sep"></span><span>${post.readTime}</span></div>
      <h3><a href="${base}posts/${post.slug}.html">${esc(post.title)}</a></h3>
      <p>${esc(post.excerpt)}</p>
      <div class="post-footer">
        <span class="read-link">Read More</span>
        <span class="post-meta" style="margin:0"><span>${esc(SITE.author.split(" ")[0])}</span></span>
      </div>
    </div>
  </article>`;
}

function miniCard(post, base) {
  return `<article class="mini-card">
    <a href="${base}posts/${post.slug}.html" tabindex="-1" aria-hidden="true">
      <img src="${base}assets/images/${post.image}" alt="${esc(post.title)}" loading="lazy">
    </a>
    <div class="mini-body">
      <span class="chip chip-outline" style="margin-bottom:8px">${esc(post.category)}</span>
      <h4><a href="${base}posts/${post.slug}.html">${esc(post.title)}</a></h4>
      <div class="mini-meta">${fmtDate(post.date)} · ${post.readTime}</div>
    </div>
  </article>`;
}

function productCard(p, base) {
  const store = SITE.stores[p.store] || SITE.stores.meesho;
  return `<article class="product-card js-product-item reveal" data-cat="${esc(p.category)}" data-store="${esc(p.store)}">
    <div class="product-thumb">
      <img src="${base}assets/images/${p.image}" alt="${esc(p.name)}" loading="lazy">
      <span class="product-badge store-${esc(p.store)}">${esc(store.label)}</span>
    </div>
    <div class="product-body">
      <div class="product-cat">${esc(p.category)}</div>
      <h3>${esc(p.name)}</h3>
      <p class="product-note">${esc(p.note)}</p>
      <p class="price-hint">Price, offers and reviews change daily — check the live listing.</p>
      <a class="btn btn-store btn-block store-${esc(p.store)}" href="${p.link}" target="_blank" rel="nofollow sponsored noopener">${esc(store.cta)}</a>
    </div>
  </article>`;
}

function sidebar(base, { popular = sorted.slice(0, 5), pick = PRODUCTS[0] } = {}) {
  const pickStore = SITE.stores[pick.store] || SITE.stores.meesho;
  return `<aside class="sidebar">
    <div class="widget author-card">
      <img src="${base}assets/images/author.svg" alt="${esc(SITE.author)}">
      <h4>${esc(SITE.author)}</h4>
      <div class="role">${esc(SITE.authorRole)}</div>
      <p>${esc(SITE.authorBio)}</p>
      ${socialIcons(base)}
    </div>
    <div class="widget">
      <div class="widget-title">Popular Posts</div>
      <ul class="pop-list">
        ${popular.map((p, i) => `<li>
          <span class="pop-num">0${i + 1}</span>
          <div>
            <a href="${base}posts/${p.slug}.html">${esc(p.title)}</a>
            <div class="pop-meta">${esc(p.category)}</div>
          </div>
        </li>`).join("")}
      </ul>
    </div>
    <div class="widget">
      <div class="widget-title">Categories</div>
      <ul class="cat-list">
        ${categories.map((c) => `<li><a href="${base}blog.html?cat=${encodeURIComponent(c)}">${esc(c)}<span>${counts[c]}</span></a></li>`).join("")}
      </ul>
    </div>
    <div class="widget">
      <div class="widget-title">${esc(pickStore.label)} Pick</div>
      <div class="pick-mini">
        <img src="${base}assets/images/${pick.image}" alt="${esc(pick.name)}" loading="lazy">
        <div class="pick-mini-body">
          <h5>${esc(pick.name)}</h5>
          <p class="pick-hint">Live price and offers on the store page.</p>
          <a class="btn btn-store btn-sm btn-block store-${esc(pick.store)}" href="${pick.link}" target="_blank" rel="nofollow sponsored noopener">${esc(pickStore.cta)}</a>
        </div>
      </div>
    </div>
    <div class="widget newsletter">
      <div class="widget-title">Follow Along</div>
      <p>New posts, deals and honest reviews first on Instagram. Send product suggestions by DM.</p>
      <div class="signup-row">
        <a class="btn btn-primary btn-block" href="${SITE.socials.instagram}" target="_blank" rel="noopener">Follow on Instagram</a>
        <a class="btn btn-ghost btn-block" href="${SITE.socials.youtube}" target="_blank" rel="noopener">Watch on YouTube</a>
      </div>
    </div>
  </aside>`;
}

/* ------------------------------------------------------------------ home */
const featuredMain = sorted.find((p) => p.featured) || sorted[0];
const featuredSide = sorted.filter((p) => p.slug !== featuredMain.slug).slice(0, 2);
const latest = sorted.filter((p) => p.slug !== featuredMain.slug).slice(0, 6);
const shopPreview = ["meesho", "flipkart", "amazon"]
  .map((k) => PRODUCTS.find((p) => p.store === k))
  .filter(Boolean);

const homeBody = `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <span class="eyebrow">Beauty • Skincare • Store Finds</span>
      <h1>Glow on every <em>budget</em> — without the guesswork.</h1>
      <p class="hero-lead">Honest beauty reviews, simple skincare routines and the best budget products from Meesho, Flipkart, Myntra, Amazon and Kindle — all in plain English. Only what actually works gets shared.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="blog.html">Read the Blog</a>
        <a class="btn btn-ghost" href="shop.html">Shop Finds</a>
      </div>
      <div class="hero-stats">
        <div><strong>${POSTS.length}</strong><span>Beauty Guides</span></div>
        <div><strong>${shopStores.length}</strong><span>Stores Covered</span></div>
        <div><strong>Weekly</strong><span>New Posts</span></div>
      </div>
    </div>
    <div class="hero-media">
      <img src="assets/images/hero.jpg" alt="Soft pink beauty flatlay with serum and rose petals" width="1184" height="880">
      <div class="hero-badge">
        <span class="dot">🛍️</span>
        <div><strong>Today's Top Pick</strong><span>${esc(PRODUCTS[0].name)}</span></div>
      </div>
      <span class="hero-spark" aria-hidden="true">✦</span>
    </div>
  </div>
</section>

<section class="cat-strip">
  <div class="container">
    <div class="cat-grid">
      ${categories.map((c) => `<a class="cat-card" href="blog.html?cat=${encodeURIComponent(c)}">
        <span class="emoji">${CAT_META[c] ? CAT_META[c].emoji : "✿"}</span>
        <strong>${esc(c)}</strong>
        <span>${counts[c]} post${counts[c] > 1 ? "s" : ""}</span>
      </a>`).join("")}
    </div>
  </div>
</section>

<section class="section" style="padding-bottom:10px">
  <div class="container">
    <div class="store-strip">
      <div class="section-head">
        <div>
          <span class="eyebrow">Where We Shop</span>
          <h2>Five Stores, One Honest Shortlist</h2>
          <p>Every store, one best budget pick — no spam, only what is actually good value.</p>
        </div>
        <a class="link-more" href="shop.html">Shop all</a>
      </div>
      <div class="store-grid">
        ${shopStores.map((k) => `<a class="store-card" href="shop.html?store=${k}">
          <span class="store-dot store-${k}">${esc(SITE.stores[k].label.charAt(0))}</span>
          <strong>${esc(SITE.stores[k].label)}</strong>
          <small>${storeCount(k)} picks</small>
        </a>`).join("")}
      </div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:10px">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Editor's Picks</span>
        <h2>This Week's Featured Stories</h2>
      </div>
      <a class="link-more" href="blog.html">All posts</a>
    </div>
    <div class="featured-grid">
      <article class="feature-main">
        <img src="assets/images/${featuredMain.image}" alt="${esc(featuredMain.title)}">
        <div class="feature-body">
          <span class="chip chip-light" style="margin-bottom:12px">${esc(featuredMain.category)}</span>
          <h3><a href="posts/${featuredMain.slug}.html" style="color:#fff">${esc(featuredMain.title)}</a></h3>
          <p>${esc(featuredMain.excerpt)}</p>
          <div class="feature-meta"><span>${fmtDate(featuredMain.date)}</span><span>·</span><span>${featuredMain.readTime}</span></div>
        </div>
      </article>
      <div class="feature-side">
        ${featuredSide.map((p) => miniCard(p, "")).join("")}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container layout">
    <div>
      <div class="section-head">
        <div>
          <span class="eyebrow">Latest From The Blog</span>
          <h2>New Posts</h2>
        </div>
        <a class="link-more" href="blog.html">View all</a>
      </div>
      <div class="post-grid">
        ${latest.map((p) => postCard(p, "")).join("")}
      </div>
    </div>
    ${sidebar("")}
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head">
      <div>
        <span class="eyebrow">Shop Finds</span>
        <h2>Budget Picks From Every Store</h2>
        <p>Meesho, Flipkart and Amazon picks — each with an honest note.</p>
      </div>
      <a class="link-more" href="shop.html">Full list</a>
    </div>
    <div class="product-grid">
      ${shopPreview.map((p) => productCard(p, "")).join("")}
    </div>
    <p class="disclosure"><strong>Disclosure:</strong> This page contains affiliate links from Meesho, Flipkart, Myntra, Amazon and Kindle. If you buy through them we may earn a small commission — at no extra cost to you. Opinions are always our own.</p>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-inner">
    <div>
      <h2>Your beauty budget, sorted.</h2>
      <p>Two new posts every week: skincare routines, makeup looks and the best finds from every store. Instagram gets them first.</p>
    </div>
    <a class="btn btn-primary" href="blog.html">Start Reading</a>
  </div>
</section>`;

/* ------------------------------------------------------------------ blog */
const blogBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / Blog</div>
    <h1>Beauty, Skincare and Shopping Blog</h1>
    <p>Every post is practical — routines, product picks and honest notes. Pick a category or search for something specific.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="filter-bar">
      <form class="search-form" role="search" onsubmit="return false">
        <label class="sr-only" for="post-search">Search posts</label>
        <input id="post-search" class="js-post-search" type="search" placeholder="Search: serum, saree, hair fall…">
      </form>
      <div class="filter-chips">
        <button class="filter-chip active" type="button" data-cat="all" aria-pressed="true">All</button>
        ${categories.map((c) => `<button class="filter-chip" type="button" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}
      </div>
    </div>
    <div class="post-grid three js-post-list">
      ${sorted.map((p) => postCard(p, "")).join("")}
    </div>
    <div class="empty-note js-empty" style="display:none">No posts match this filter — try a different keyword.</div>
  </div>
</section>`;

/* ------------------------------------------------------------------ shop */
const shopBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / Shop Finds</div>
    <h1>Best Budget Finds From Every Store</h1>
    <p>Meesho, Flipkart, Myntra, Amazon and Kindle — honest picks in one place. Choose a store or a category, then check the live price on the listing.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="filter-bar">
      <div class="filter-chips">
        <button class="filter-chip active js-shop-filter" type="button" data-group="store" data-cat="all">All Stores</button>
        ${shopStores.map((k) => `<button class="filter-chip js-shop-filter" type="button" data-group="store" data-cat="${k}">${esc(SITE.stores[k].label)}</button>`).join("")}
      </div>
      <div class="filter-chips">
        <button class="filter-chip active js-shop-filter" type="button" data-group="category" data-cat="all">All Categories</button>
        ${[...new Set(PRODUCTS.map((p) => p.category))].map((c) => `<button class="filter-chip js-shop-filter" type="button" data-group="category" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
    </div>
    <div class="product-grid js-product-list">
      ${PRODUCTS.map((p) => productCard(p, "")).join("")}
    </div>
    <div class="empty-note js-shop-empty" style="display:none">No products in this combination yet.</div>
    <p class="disclosure"><strong>Affiliate Disclosure:</strong> The links on this page are affiliate links for Meesho, Flipkart, Myntra, Amazon and Kindle. If you buy through them we may earn a small commission at no extra cost to you. We do not publish prices, ratings or review counts here because they change daily — please check the live listing before ordering.</p>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-inner">
    <div>
      <h2>Not sure which product suits you?</h2>
      <p>Our blog posts break things down by skin type — serums, sunscreen and hair care all covered.</p>
    </div>
    <a class="btn btn-primary" href="blog.html">Read the Guides</a>
  </div>
</section>`;

/* ------------------------------------------------------------------ about */
const aboutBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / About</div>
    <h1>About ${esc(SITE.name)}</h1>
    <p>Beauty does not have to be expensive. This is where simple, honest and budget-friendly beauty advice lives.</p>
  </div>
</section>

<section class="brand-showcase">
  <div class="container">
    <figure class="brand-figure">
      <img src="assets/images/glownest-logo.webp" alt="GlowNest Beauty logo — a crowned woman's profile beside a pink rose, with the words GlowNest Beauty and the tagline Glow Naturally, Feel Beautiful" width="1254" height="1254" loading="lazy" decoding="async">
    </figure>
  </div>
</section>

<section class="section">
  <div class="container layout">
    <div class="prose-card">
      <h2>Hello, I'm ${esc(SITE.author)}</h2>
      <p>I'm the owner, founder and editor of ${esc(SITE.name)}. I have been testing beauty products for six years — from drugstore finds to premium launches. The biggest lesson from that time is simple: <strong>expensive does not always mean better</strong>. The right ingredient, the right routine and consistency matter far more.</p>
      <p>I started this blog because most beauty advice was either too complicated or written only to sell a product. Every post here answers three questions: what to buy, how to use it, and what budget makes sense.</p>
      <p>Everything you read here is written and reviewed by me. No outsourced content, no paid reviews.</p>

      <h2>What you will find here</h2>
      <ul>
        <li><strong>Skincare routines</strong> — monsoon, winter and separate plans for oily and dry skin.</li>
        <li><strong>Store finds</strong> — Meesho, Flipkart, Myntra, Amazon and Kindle picks with honest pros and cons.</li>
        <li><strong>Makeup guides</strong> — five-minute college looks and complete kits under ₹500.</li>
        <li><strong>Hair care</strong> — hair fall, frizz and DIY masks that are actually safe.</li>
        <li><strong>Blogging tips</strong> — how to build affiliate income in the beauty niche.</li>
      </ul>

      <h2>How the content is made</h2>
      <p>I try products and routines myself first, usually for at least two to three weeks. Only then does a post go up. Where I have not used something personally, the post says clearly that it is research-based.</p>
      <p>No brand can pay for a positive review. Affiliate links earn a commission, which is why every page carries a disclosure. Your trust matters more than any commission.</p>

      <div class="callout">
        <strong>One small request</strong>
        <p>If a post helped you, share it on Instagram. It is a small thing, but it is how new readers find the blog.</p>
      </div>

      <h2>Publisher details</h2>
      <div class="contact-item">
        <span class="dot">👤</span>
        <div><strong>Owner, Founder &amp; Editor</strong><span>${esc(SITE.owner)}</span></div>
      </div>
      <div class="contact-item">
        <span class="dot">✉️</span>
        <div><strong>Business email</strong><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></div>
      </div>
      <div class="contact-item">
        <span class="dot">📝</span>
        <div><strong>Editorial focus</strong><span>Skincare, makeup, hair care and honest budget finds</span></div>
      </div>
      <div class="contact-item">
        <span class="dot">🛍️</span>
        <div><strong>Affiliate partners</strong><span>Meesho, Flipkart, Myntra, Amazon and Kindle</span></div>
      </div>

      <h2>Collaborations and PR</h2>
      <p>For brand collaborations, product reviews and guest posts, write to <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>. I only accept products I could genuinely recommend.</p>
    </div>
    ${sidebar("", { popular: sorted.slice(0, 4) })}
  </div>
</section>`;

/* ------------------------------------------------------------------ contact */
const contactBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / Contact</div>
    <h1>We Would Love to Hear From You</h1>
    <p>Product suggestions, collaboration requests or a general question — all welcome. ${esc(SITE.owner)} replies within two days.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <div class="prose-card">
      <h2 style="font-size:1.3rem">Get in Touch</h2>
      <div class="contact-item">
        <span class="dot">✉️</span>
        <div><strong>Email</strong><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></div>
      </div>
      <div class="contact-item">
        <span class="dot">📸</span>
        <div><strong>Instagram DM</strong><a href="${SITE.socials.instagram}" target="_blank" rel="noopener">Message us for business</a></div>
      </div>
      <div class="contact-item">
        <span class="dot">▶️</span>
        <div><strong>YouTube</strong><a href="${SITE.socials.youtube}" target="_blank" rel="noopener">Watch our beauty videos</a></div>
      </div>
      <div class="contact-item">
        <span class="dot">👍</span>
        <div><strong>Facebook</strong><a href="${SITE.socials.facebook}" target="_blank" rel="noopener">Follow the page</a></div>
      </div>
      <div class="contact-item">
        <span class="dot">🤝</span>
        <div><strong>Brand Collaborations</strong><span>Use "Collab" in the subject line and ${esc(SITE.owner)} will send the media kit.</span></div>
      </div>
      <p style="margin-top:20px;font-size:.85rem;color:var(--muted)">Note: we do not respond to "free product" WhatsApp messages or mystery boxes.</p>
    </div>

    <div class="prose-card">
      <h2 style="font-size:1.3rem">Send a Message</h2>
      <form class="js-contact-form" data-mail="${SITE.email}">
        <div class="field">
          <label for="c-name">Your Name</label>
          <input id="c-name" name="name" type="text" required autocomplete="name">
        </div>
        <div class="field">
          <label for="c-email">Email</label>
          <input id="c-email" name="email" type="email" required autocomplete="email">
        </div>
        <div class="field">
          <label for="c-subject">Subject</label>
          <input id="c-subject" name="subject" type="text" required>
        </div>
        <div class="field">
          <label for="c-message">Message</label>
          <textarea id="c-message" name="message" required></textarea>
        </div>
        <button class="btn btn-primary btn-block" type="submit">Send Message</button>
        <p style="font-size:.78rem;color:var(--muted);margin-top:12px">This form opens your email app with the message ready — you send it yourself.</p>
      </form>
    </div>
  </div>
</section>`;

/* ------------------------------------------------------------------ disclosure */
const disclosureBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / Affiliate Disclosure</div>
    <h1>Affiliate Disclosure &amp; Privacy</h1>
    <p>Transparency is the foundation of this site. Here is exactly how we earn and how your data is handled.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="prose-card">
      <h2>Affiliate Disclosure</h2>
      <p>Many posts and pages on ${esc(SITE.name)} contain affiliate links for Meesho, Flipkart, Myntra, Amazon and Kindle. If you click one of those links and make a purchase, we may earn a small commission. <strong>You never pay anything extra</strong> — the price stays the same.</p>
      <p>Commission does not influence our opinion. If a product is not good, we say so. We only recommend products that make sense for the budget and the purpose.</p>
      <p>We deliberately do not publish prices, star ratings, review counts or badges such as "Amazon's Choice" on this site. Those details change daily and vary by account and region, so every product card links to the live listing instead.</p>
      <p>Affiliate links carry the <code>rel="sponsored nofollow"</code> attribute, as search engines expect.</p>

      <h2 id="privacy">Privacy Policy</h2>
      <p>This is a static informational website. We do not ask you to create an account and we never request payment details.</p>
      <ul>
        <li><strong>Personal data:</strong> The contact form opens your email app with a prepared message — nothing is stored on a server. If you email us, that is your choice.</li>
        <li><strong>Cookies:</strong> This site does not set tracking cookies itself. Affiliate partners such as Amazon may set their own cookies after you click through; their policies apply on their sites. The full <a href="privacy-policy.html">Privacy Policy</a> covers the cookie banner, advertising cookies and your opt-out choices.</li>
        <li><strong>Analytics:</strong> If analytics are added in future, this page will be updated first.</li>
        <li><strong>Third-party links:</strong> We are not responsible for the privacy practices of external sites.</li>
      </ul>

      <h2>Content &amp; Copyright</h2>
      <p>All text on this site is original. Images are illustrative. Please do not republish content without permission. Short quotes are welcome with a link back to the source.</p>

      <h2>Medical Disclaimer</h2>
      <p>Everything here is general beauty care information, not medical advice. For acne, allergies, pigmentation or hair loss, consult a dermatologist. Patch test every new product.</p>

      <h2>Who runs this site</h2>
      <p>${esc(SITE.name)} is owned and operated by <strong>${esc(SITE.owner)}</strong>, who also writes and edits every post. For any question about this site, the content or this policy, write to <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>.</p>

      <h2>Contact</h2>
      <p>For questions about this policy, write to <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>.</p>
    </div>
  </div>
</section>`;

/* ------------------------------------------------------------------ privacy policy */
const privacyBody = `
<section class="page-head">
  <div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / Privacy Policy</div>
    <h1>Privacy Policy</h1>
    <p>How ${esc(SITE.name)} handles cookies, advertising, affiliate links and anything you choose to send us.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="prose-card">
      <p style="font-size:.82rem;color:var(--muted);margin-top:0">Last updated: 27 November 2026</p>

      <h2>Who we are</h2>
      <p>${esc(SITE.name)} is a beauty blog written and edited by <strong>${esc(SITE.owner)}</strong>. You can reach us any time at <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>. This policy explains what happens to your data when you read a page here.</p>

      <h2>What we collect</h2>
      <p>We do not ask you to create an account and we never ask for payment details. What we may receive is:</p>
      <ul>
        <li><strong>Email you send us:</strong> if you write to us, we see your email address and whatever you include in the message. We use it only to reply and to keep track of the conversation.</li>
        <li><strong>Your cookie choice:</strong> your answer to the cookie banner is saved in your own browser storage, not on our server.</li>
        <li><strong>Technical data from hosts and ad partners:</strong> like every website, our host may log the request (page, time, browser type) for security and reliability. Advertising partners, if enabled, process data as described below.</li>
      </ul>

      <h2>Cookies and similar technologies</h2>
      <p>A cookie is a small file a site stores in your browser. We keep our own use minimal:</p>
      <ul>
        <li><strong>Essential:</strong> remembering your cookie choice and basic page behaviour. The site works without these only in a limited way.</li>
        <li><strong>Affiliate partners:</strong> when you click a product link to Meesho, Flipkart, Myntra, Amazon or Kindle, that store or its affiliate network may set its own cookie to credit the sale. Those cookies are governed by that company's policy, not ours.</li>
        <li><strong>Advertising:</strong> covered in the next section.</li>
      </ul>

      <h2>Advertising and Google AdSense</h2>
      <p>This site is being prepared to display advertising through Google AdSense. Once ads are live, the following applies:</p>
      <ul>
        <li>Google, as a third-party vendor, uses cookies to serve ads on this site.</li>
        <li>Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and other sites on the internet.</li>
        <li>Third-party vendors and ad networks may also use cookies to serve ads based on your prior visits to this or other websites.</li>
        <li>These cookies may include the DoubleClick cookie, used for interest-based advertising.</li>
      </ul>
      <p>We do not control those cookies and we never receive your personal data from Google. If you are in the EEA, the UK or Switzerland, the banner asks for your choice before any non-essential cookie is used, and personalised ads depend on that choice.</p>

      <h2>Your advertising choices</h2>
      <p>You can limit or switch off personalised advertising at any time:</p>
      <ul>
        <li><strong>Google Ads Settings:</strong> <a href="https://adssettings.google.com" target="_blank" rel="noopener">adssettings.google.com</a> — opt out of personalised Google ads.</li>
        <li><strong>Industry opt-out:</strong> <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">aboutads.info/choices</a> and, in Europe, <a href="https://www.youronlinechoices.eu" target="_blank" rel="noopener">youronlinechoices.eu</a>.</li>
        <li><strong>Your browser:</strong> every major browser lets you block or delete cookies; blocking all cookies may affect how some pages behave.</li>
      </ul>

      <h2>Analytics</h2>
      <p>We do not currently run an analytics service. If one is added, this page will be updated first and the banner will ask for your consent where the law requires it.</p>

      <h2>Affiliate links</h2>
      <p>Some links earn a small commission at no extra cost to you. Every affiliate button carries <code>rel="nofollow sponsored noopener"</code>, and the full arrangement is described on the <a href="affiliate-disclosure.html">Affiliate Disclosure</a> page. We never publish prices, ratings or badges that we cannot verify.</p>

      <h2>Your rights</h2>
      <p>You can ask us what personal data we hold about you, ask for a copy, ask for a correction or ask us to delete it. Email <a href="mailto:${SITE.email}">${esc(SITE.email)}</a> and we will respond. We keep emails only while the conversation is useful and never sell data to anyone.</p>

      <h2>Children</h2>
      <p>This site is written for an adult audience and is not directed at children under 13. We do not knowingly collect data from children.</p>

      <h2>Changes to this policy</h2>
      <p>If the site adds a new tool, ad network or analytics service, this page is updated on the same day and the date at the top changes. Continuing to use the site after an update means you accept the revised policy.</p>

      <h2>Contact</h2>
      <p>Questions about privacy, cookies or advertising: <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>. Owner and editor: <strong>${esc(SITE.owner)}</strong>.</p>
    </div>
  </div>
</section>`;

/* ------------------------------------------------------------------ deal box */
function dealBox(deal, base) {
  const store = SITE.stores[deal.store] || SITE.stores.meesho;
  return `<div class="affiliate-box deal-box">
    <img src="${base}assets/images/${deal.image}" alt="${esc(deal.title)}" loading="lazy">
    <div>
      <div class="aff-label"><span class="store-dot store-${esc(deal.store)}"></span> ${esc(store.label)} Pick</div>
      <h4>${esc(deal.title)}</h4>
      ${deal.note ? `<p style="font-size:.85rem;margin-bottom:10px">${esc(deal.note)}</p>` : ""}
      <a class="btn btn-store store-${esc(deal.store)} btn-sm" href="${deal.link}" target="_blank" rel="nofollow sponsored noopener">${esc(store.cta)}</a>
      <p class="deal-note">Prices change daily — check the live price and offers on the store page.</p>
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ post pages */
function postPage(post) {
  const base = "../";
  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : 0) - (b.category === post.category ? -1 : 0))
    .slice(0, 2);
  const body = post.body
    .replaceAll('src="assets/', `src="${base}assets/`)
    .replace(/href="(?!https?:|mailto:|tel:|#|\/|\.\.\/)([^"]*)"/g, `href="${base}$1"`);

  const content = `
<main class="article-wrap">
  <div class="container layout">
    <article class="article">
      <div class="breadcrumb"><a href="${base}index.html">Home</a> / <a href="${base}blog.html?cat=${encodeURIComponent(post.category)}">${esc(post.category)}</a></div>
      <span class="chip">${esc(post.category)}</span>
      <h1>${esc(post.title)}</h1>
      <div class="article-meta">
        <img src="${base}assets/images/author.svg" alt="${esc(SITE.author)}">
        <span>${esc(SITE.author)}</span>
        <span class="sep">·</span>
        <span>${fmtDate(post.date)}</span>
        <span class="sep">·</span>
        <span>${post.readTime}</span>
      </div>
      <div class="article-hero">
        <img src="${base}assets/images/${post.image}" alt="${esc(post.title)}">
      </div>
      ${post.deal ? dealBox(post.deal, base) : ""}
      <div class="article-body">
        ${body}
      </div>
      <div class="tag-row">
        ${post.tags.map((t) => `<a href="${base}blog.html?q=${encodeURIComponent(t)}">#${esc(t.replace(/\s+/g, ""))}</a>`).join("")}
      </div>
      <div class="share-row">
        <span>Share</span>
        <a href="#" class="js-share" data-net="whatsapp" aria-label="Share on WhatsApp">${ICON.whatsapp}</a>
        <a href="#" class="js-share" data-net="facebook" aria-label="Share on Facebook">${ICON.facebook}</a>
        <a href="#" class="js-share" data-net="pinterest" aria-label="Save to Pinterest">${ICON.pinterest}</a>
        <a href="#" class="js-share" data-net="copy" aria-label="Copy link">${ICON.copy}</a>
      </div>
      <div class="author-box">
        <img src="${base}assets/images/author.svg" alt="${esc(SITE.author)}">
        <div>
          <h4>${esc(SITE.author)}</h4>
          <p>${esc(SITE.authorBio)}</p>
        </div>
      </div>
    </article>
    ${sidebar(base, { popular: sorted.filter((p) => p.slug !== post.slug).slice(0, 5) })}
  </div>
</main>

<section class="section" style="padding-top:0">
  <div class="container">
    <div class="section-head">
      <div><span class="eyebrow">Keep Reading</span><h2>Related Posts</h2></div>
      <a class="link-more" href="${base}blog.html">All posts</a>
    </div>
    <div class="post-grid">
      ${related.map((p) => postCard(p, base)).join("")}
    </div>
  </div>
</section>`;

  return head({
    title: post.seoTitle || `${post.title} | ${SITE.name}`,
    desc: post.excerpt,
    base,
    canonicalPath: `posts/${post.slug}.html`,
    type: "article",
    image: `assets/images/${post.image}`,
    jsonld: [{
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: [abs(`assets/images/${post.image}`)],
      datePublished: post.date,
      dateModified: post.date,
      keywords: post.tags.join(", "),
      articleSection: post.category,
      inLanguage: "en",
      isAccessibleForFree: true,
      author: { "@type": "Person", name: SITE.author, url: abs("about.html") },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: abs("assets/images/glownest-logo.webp") },
        sameAs: Object.values(SITE.socials),
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": abs(`posts/${post.slug}.html`) },
    }],
  }) +
    header({ base, active: "blog" }) + content + footer({ base });
}

/* ------------------------------------------------------------------ write */
fs.mkdirSync(POSTS_DIR, { recursive: true });

const write = (file, html) => {
  fs.writeFileSync(file, html);
  console.log("✓", file);
};

/* Short structured-data helper for the utility pages. */
const pageLd = (type, canonicalPath, name, description) => ({
  "@context": "https://schema.org",
  "@type": type,
  name,
  url: abs(canonicalPath),
  description,
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", name: SITE.name, url: abs("") },
  publisher: {
    "@type": "Organization",
    name: SITE.name,
    logo: { "@type": "ImageObject", url: abs("assets/images/glownest-logo.webp") },
    sameAs: Object.values(SITE.socials),
  },
});

const HOME_DESC = "Honest beauty reviews, simple skincare routines and budget finds from Meesho, Flipkart, Myntra, Amazon and Kindle — written in plain English by Ranu Mashram.";

write("index.html", page({
  title: `GlowNest Beauty | Honest Skincare, Makeup & Store Finds`,
  desc: HOME_DESC,
  active: "home",
  body: homeBody,
  canonicalPath: "",
  jsonld: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: abs(""),
      description: SITE.description,
      inLanguage: "en",
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: abs("assets/images/glownest-logo.webp") },
        sameAs: Object.values(SITE.socials),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: SITE.name,
      url: abs("blog.html"),
      description: "Honest beauty, skincare and budget shopping posts, written in plain English.",
      author: { "@type": "Person", name: SITE.author, url: abs("about.html") },
    },
  ],
}));
write("blog.html", page({
  title: "Beauty Blog: Skincare, Makeup & Budget Finds | GlowNest",
  desc: "Every GlowNest post in one place: skincare routines, quick makeup looks, hair care and budget store finds — practical guides you can follow today.",
  active: "blog",
  body: blogBody,
  canonicalPath: "blog.html",
  jsonld: [pageLd("CollectionPage", "blog.html", "Beauty, Skincare and Shopping Blog", "All GlowNest posts on skincare, makeup, hair care and budget store finds.")],
}));
write("shop.html", page({
  title: "Shop Budget Beauty Finds: Meesho, Myntra & More | GlowNest",
  desc: "Budget beauty and ethnic picks from Meesho, Flipkart, Myntra, Amazon and Kindle, each with an honest note and a live link to check today's price.",
  active: "shop",
  body: shopBody,
  canonicalPath: "shop.html",
  jsonld: [pageLd("CollectionPage", "shop.html", "Best Budget Finds From Every Store", "Budget beauty and ethnic picks with honest notes and live store links.")],
}));
write("about.html", page({
  title: `About GlowNest Beauty — ${SITE.owner}, Founder & Editor`,
  desc: `Meet ${SITE.owner}, owner, founder and editor of ${SITE.name} — the testing process behind every post, our affiliate policy and how to work with us.`,
  active: "about",
  body: aboutBody,
  canonicalPath: "about.html",
  jsonld: [{
    ...pageLd("AboutPage", "about.html", `About ${SITE.name}`, `Who writes ${SITE.name} and how the content is made.`),
    mainEntity: { "@type": "Person", name: SITE.owner, jobTitle: SITE.authorRole, description: SITE.authorBio, url: abs("about.html") },
  }],
}));
write("contact.html", page({
  title: "Contact GlowNest Beauty: Collabs & Product Enquiries",
  desc: `Product suggestions, collaboration requests or a question about a post? Email ${SITE.owner} at ${SITE.name} — every message gets a reply within two days.`,
  active: "contact",
  body: contactBody,
  canonicalPath: "contact.html",
  jsonld: [pageLd("ContactPage", "contact.html", `Contact ${SITE.name}`, "How to reach the editor for questions, collaborations and product suggestions.")],
}));
write("affiliate-disclosure.html", page({
  title: "Affiliate Disclosure & Privacy Policy | GlowNest Beauty",
  desc: "How affiliate links work on GlowNest Beauty, which stores we partner with, how your data is handled in our privacy policy, and our full medical disclaimer.",
  active: "",
  body: disclosureBody,
  canonicalPath: "affiliate-disclosure.html",
  jsonld: [pageLd("WebPage", "affiliate-disclosure.html", "Affiliate Disclosure & Privacy", "Affiliate disclosure, privacy policy, copyright and medical disclaimer.")],
}));

write("privacy-policy.html", page({
  title: "Privacy Policy: Cookies & Ads | GlowNest Beauty",
  desc: "How GlowNest Beauty uses cookies, how Google AdSense advertising cookies work once ads are live, how to opt out of personalised ads, and how to reach us.",
  active: "",
  body: privacyBody,
  canonicalPath: "privacy-policy.html",
  jsonld: [pageLd("WebPage", "privacy-policy.html", "Privacy Policy", "Cookies, Google AdSense advertising cookies, opt-out choices and data rights on GlowNest Beauty.")],
}));

POSTS.forEach((post) => write(path.join(POSTS_DIR, `${post.slug}.html`), postPage(post)));

/* ------------------------------------------------------------------ sitemap + robots */
const sitemapPages = [
  { loc: "", changefreq: "daily", priority: "1.0" },
  { loc: "blog.html", changefreq: "daily", priority: "0.9" },
  { loc: "shop.html", changefreq: "weekly", priority: "0.8" },
  { loc: "about.html", changefreq: "monthly", priority: "0.6" },
  { loc: "contact.html", changefreq: "yearly", priority: "0.5" },
  { loc: "affiliate-disclosure.html", changefreq: "yearly", priority: "0.3" },
  { loc: "privacy-policy.html", changefreq: "yearly", priority: "0.3" },
];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapPages
    .map((p) => `  <url><loc>${abs(p.loc)}</loc><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`)
    .join("\n") +
  "\n" +
  sorted
    .map(
      (p) =>
        `  <url><loc>${abs(`posts/${p.slug}.html`)}</loc><lastmod>${p.date}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`
    )
    .join("\n") +
  "\n</urlset>\n";
write("sitemap.xml", sitemap);

write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${abs("sitemap.xml")}\n`);

/* ------------------------------------------------------------------ github pages */
// GitHub Pages custom domain + Jekyll off. Domain sirf SITE.url se aata hai.
const CNAME_HOST = SITE_URL.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
write("CNAME", `${CNAME_HOST}\n`);
write(".nojekyll", "");

console.log(`\nDone — ${POSTS.length} posts, ${PRODUCTS.length} products.`);
