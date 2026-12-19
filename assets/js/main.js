/* GlowNest Beauty — interactions */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- mobile nav ---------- */
  var navToggle = $(".nav-toggle");
  var nav = $(".nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- header search ---------- */
  var searchToggle = $(".js-search-toggle");
  var searchPanel = $(".search-panel");
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener("click", function () {
      searchPanel.classList.toggle("open");
      var input = $("input", searchPanel);
      if (searchPanel.classList.contains("open") && input) input.focus();
    });
  }

  /* ---------- ticker: duplicate for seamless loop ---------- */
  var track = $(".ticker-track");
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- back to top ---------- */
  var toTop = $(".to-top");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 520);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- share buttons ---------- */
  $$(".js-share").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      var url = encodeURIComponent(window.location.href);
      var title = encodeURIComponent(document.title);
      var net = btn.getAttribute("data-net");
      var target;
      if (net === "whatsapp") target = "https://wa.me/?text=" + title + "%20" + url;
      else if (net === "facebook") target = "https://www.facebook.com/sharer/sharer.php?u=" + url;
      else if (net === "twitter") target = "https://twitter.com/intent/tweet?text=" + title + "&url=" + url;
      else if (net === "pinterest") target = "https://pinterest.com/pin/create/button/?url=" + url + "&description=" + title;
      else if (net === "copy") {
        if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
        btn.classList.add("copied");
        setTimeout(function () { btn.classList.remove("copied"); }, 1500);
        return;
      } else return;
      window.open(target, "_blank", "noopener,noreferrer");
    });
  });

  /* ---------- blog filters + search ---------- */
  var list = $(".js-post-list");
  if (list) {
    var cards = $$(".js-post-item", list);
    var empty = $(".js-empty");
    var chips = $$(".filter-chip");
    var input = $(".js-post-search");
    var params = new URLSearchParams(window.location.search);
    var activeCat = params.get("cat") || "all";
    var query = params.get("q") || "";

    if (input && query) input.value = query;

    var apply = function () {
      var q = (input ? input.value : "").trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var text = (card.getAttribute("data-search") || "").toLowerCase();
        var cat = card.getAttribute("data-cat") || "";
        var okCat = activeCat === "all" || cat === activeCat;
        var okQuery = !q || text.indexOf(q) !== -1;
        var visible = okCat && okQuery;
        card.style.display = visible ? "" : "none";
        if (visible) shown++;
      });
      if (empty) empty.style.display = shown ? "none" : "";
      chips.forEach(function (chip) {
        var on = chip.getAttribute("data-cat") === activeCat;
        chip.classList.toggle("active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeCat = chip.getAttribute("data-cat");
        apply();
        var scrollTarget = $(".js-post-list");
        if (scrollTarget) {
          var y = scrollTarget.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });

    if (input) {
      input.addEventListener("input", apply);
      var form = input.closest("form");
      if (form) form.addEventListener("submit", function (e) { e.preventDefault(); apply(); });
    }

    apply();
  }

  /* ---------- shop filters (store + category) ---------- */
  var shopList = $(".js-product-list");
  if (shopList) {
    var items = $$(".js-product-item", shopList);
    var shopChips = $$(".js-shop-filter");
    var shopEmpty = $(".js-shop-empty");
    var shopParams = new URLSearchParams(window.location.search);
    var state = {
      store: shopParams.get("store") || "all",
      category: shopParams.get("cat") || "all",
    };

    var applyShop = function () {
      var shown = 0;
      items.forEach(function (item) {
        var okStore = state.store === "all" || item.getAttribute("data-store") === state.store;
        var okCat = state.category === "all" || item.getAttribute("data-cat") === state.category;
        var visible = okStore && okCat;
        item.style.display = visible ? "" : "none";
        if (visible) shown++;
      });
      if (shopEmpty) shopEmpty.style.display = shown ? "none" : "";
      shopChips.forEach(function (chip) {
        var on = state[chip.getAttribute("data-group")] === chip.getAttribute("data-cat");
        chip.classList.toggle("active", on);
        chip.setAttribute("aria-pressed", on ? "true" : "false");
      });
    };

    shopChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        state[chip.getAttribute("data-group")] = chip.getAttribute("data-cat");
        applyShop();
      });
    });

    applyShop();
  }

  /* ---------- contact form -> mailto ---------- */
  var contactForm = $(".js-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(contactForm);
      var to = contactForm.getAttribute("data-mail");
      var subject = encodeURIComponent("Website enquiry: " + (data.get("subject") || "Hello"));
      var body = encodeURIComponent(
        "Name: " + (data.get("name") || "") + "\nEmail: " + (data.get("email") || "") + "\n\n" + (data.get("message") || "")
      );
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }

  /* ---------- cookie consent ---------- */
  var cookieBar = $("#cookie-bar") || $(".cookie-bar");
  if (cookieBar) {
    var savedChoice = null;
    try { savedChoice = window.localStorage.getItem("gn-cookie-choice"); } catch (e) {}
    if (!savedChoice) {
      cookieBar.hidden = false;
      document.body.classList.add("has-cookie-bar");
    }
    $$("[data-cookie]", cookieBar).forEach(function (btn) {
      btn.addEventListener("click", function () {
        try { window.localStorage.setItem("gn-cookie-choice", btn.getAttribute("data-cookie")); } catch (e) {}
        cookieBar.hidden = true;
        document.body.classList.remove("has-cookie-bar");
      });
    });
    $$(".js-cookie-settings").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        try { window.localStorage.removeItem("gn-cookie-choice"); } catch (e) {}
        cookieBar.hidden = false;
        document.body.classList.add("has-cookie-bar");
      });
    });
  }

  /* ---------- year ---------- */
  $$(".js-year").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
