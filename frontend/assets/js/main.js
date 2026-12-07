/* ==========================================================================
   P Chinnakannu Nadar Firm . Interactions
   ========================================================================== */
(async function () {
  "use strict";

  const SITE = window.SITE;
  const PRODUCTS = window.PRODUCTS || [];
  try {
    const res = await fetch("/api/products");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.products)) {
        PRODUCTS.splice(0, PRODUCTS.length, ...data.products);
      }
    }
  } catch (_) {}
  const CATEGORIES = window.CATEGORIES || [];
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const page = body.dataset.page || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const yearsSince = new Date().getFullYear() - SITE.founded;

  /* ------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------ */
  const ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 5h21M17 1l4 4-4 4"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    up: '<svg viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M7 18V1M1 7l6-6 6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 5.5c-1.8 4.3-9.3 9-9.3 9z"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.3-4 4.1-6 7.5-6s6.2 2 7.5 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>'
  };
  window.ICON = ICON;
  const fmtPrice = n => "\u20B9" + Number(n || 0).toLocaleString("en-IN");

  const NAV = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "collections.html", label: "Collections", id: "collections" },
    { href: "about.html", label: "Heritage", id: "about" },
    { href: "sleep-finder.html", label: "Sleep Finder", id: "finder" },
    { href: "contact.html", label: "Contact", id: "contact" }
  ];

  const addressText = `${SITE.address.line1}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.pin}`;
  const waLink = (text) => `https://wa.me/${SITE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  window.waLink = waLink;

  /* ------------------------------------------------------------------
     Layout injection (header, menu, footer, drawers, utilities)
     ------------------------------------------------------------------ */
  function renderLayout() {
    const navLinks = NAV.map(n => `<li><a href="${n.href}"${n.id === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");

    const header = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header${body.dataset.header === "light" ? " is-light" : ""}" id="siteHeader">
        <div class="container wide header-inner">
          <a class="brand" href="index.html" aria-label="${SITE.name} home">
            <span class="brand-mark">Pc</span>
            <span class="brand-text">
              <span class="brand-name">P Chinnakannu Nadar</span>
              <span class="brand-sub">Firm . Since ${SITE.founded}</span>
            </span>
          </a>
          <nav class="main-nav" aria-label="Primary"><ul>${navLinks}</ul></nav>
          <div class="header-actions">
            <button class="icon-btn" type="button" data-open-search aria-label="Search collections" aria-expanded="false" aria-controls="navSearch">
              ${ICON.search}
            </button>
            <button class="icon-btn" type="button" data-open-wishlist aria-label="Open wishlist">
              ${ICON.heart}<span class="badge" data-wishlist-count>0</span>
            </button>
            <button class="icon-btn" type="button" data-open-cart aria-label="Open cart">
              ${ICON.bag}<span class="badge" data-cart-count>0</span>
            </button>
            <button class="icon-btn profile-btn" type="button" data-open-profile aria-label="Account and profile">
              ${ICON.user}<span class="profile-dot" aria-hidden="true"></span>
            </button>
            <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menuPanel"><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="nav-search-sheet" id="navSearch" aria-hidden="true">
        <div class="nav-search-backdrop" data-close-search></div>
        <div class="nav-search-inner">
          <div class="container wide">
            <form class="nav-search-form" data-home-search role="search" autocomplete="off">
              <div class="hero-search-bar">
                ${ICON.search}
                <label class="sr-only" for="navSearchInput">Search mattresses, sofas, beds, wardrobes</label>
                <input id="navSearchInput" type="search" name="q" placeholder="Search mattresses, sofas, beds, wardrobes..." data-home-search-input>
                <button class="hs-clear" type="button" data-home-search-clear aria-label="Clear search" hidden>&times;</button>
                <button class="hs-submit" type="submit">Search</button>
                <button class="nav-search-close" type="button" data-close-search aria-label="Close search">${ICON.close}</button>
              </div>
              <div class="hs-panel" data-home-search-panel hidden></div>
            </form>
          </div>
        </div>
      </div>
      <div class="menu-panel" id="menuPanel" aria-hidden="true">
        <nav aria-label="Mobile"><ol>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ol></nav>
        <div class="menu-quick-actions">
          <button type="button" class="menu-pill" data-menu-open-wishlist>${ICON.heart}<span>Wishlist</span></button>
          <button type="button" class="menu-pill" data-menu-open-profile>${ICON.user}<span>Profile</span></button>
          <a class="menu-pill" href="${waLink("Hello, I would like to enquire about your collections.")}" target="_blank" rel="noopener">${ICON.whatsapp}<span>WhatsApp</span></a>
        </div>
        <div class="menu-panel-foot">
          <div><strong>Visit</strong>${addressText}</div>
          <div><strong>Call</strong><a href="tel:${SITE.phoneLinks[0]}">${SITE.phones[0]}</a><br><a href="tel:${SITE.phoneLinks[1]}">${SITE.phones[1]}</a></div>
          <div><strong>Follow</strong><a href="${SITE.instagram}" target="_blank" rel="noopener">${SITE.instagramHandle}</a></div>
        </div>
      </div>`;

    const footer = `
      <footer class="site-footer on-dark">
        <div class="container wide">
          <div class="footer-top">
            <div class="footer-brand">
              <a class="brand" href="index.html">
                <span class="brand-mark">Pc</span>
                <span class="brand-text"><span class="brand-name">P Chinnakannu Nadar</span><span class="brand-sub">Firm . Since ${SITE.founded}</span></span>
              </a>
              <p>A Thoothukudi institution since ${SITE.founded}. Home of the Sleepwell Gallery and Godrej Interio, furnishing homes with quiet confidence for over seven decades.</p>
              <div class="socials">
                <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
                <a href="${waLink("Hello, I would like to know more about your collections.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.whatsapp}</a>
                <a href="${SITE.mapsLink}" target="_blank" rel="noopener" aria-label="Google Maps">${ICON.map}</a>
                <a href="tel:${SITE.phoneLinks[0]}" aria-label="Call">${ICON.phone}</a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Explore</h4>
              <ul>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
            </div>
            <div class="footer-col">
              <h4>Collections</h4>
              <ul>${CATEGORIES.map(c => `<li><a href="collections.html?cat=${c.id}">${c.label}</a></li>`).join("")}</ul>
            </div>
            <div class="footer-col">
              <h4>Visit the Showroom</h4>
              <address>${SITE.address.line1}<br>${SITE.address.city} ${SITE.address.pin}<br>${SITE.address.state}, India</address>
              <ul class="mt-1">
                <li><a href="tel:${SITE.phoneLinks[0]}">${SITE.phones[0]}</a></li>
                <li><a href="tel:${SITE.phoneLinks[1]}">${SITE.phones[1]}</a></li>
              </ul>
              <div class="newsletter mt-2">
                <p>Receive new arrivals and seasonal offers, quietly and rarely.</p>
                <form data-newsletter novalidate>
                  <label class="sr-only" for="nl-email">Email address</label>
                  <input id="nl-email" type="email" placeholder="Your email address" required>
                  <button type="submit" aria-label="Subscribe">${ICON.arrow}</button>
                </form>
                <div class="form-note" aria-live="polite"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-word" aria-hidden="true">Since 1947</div>
        <div class="container wide">
          <div class="footer-bottom">
            <span>&copy; <span data-year></span> ${SITE.name}. All rights reserved.</span>
            <nav aria-label="Legal">
              <a href="privacy.html">Privacy Policy</a>
              <a href="terms.html">Terms of Use</a>
              <a href="contact.html#faq">FAQ</a>
            </nav>
          </div>
        </div>
      </footer>`;

    const utilities = `
      <div class="float-actions">
        <button class="float-btn to-top" type="button" aria-label="Back to top">${ICON.up}</button>
        <a class="float-btn whatsapp" href="${waLink("Hello, I would like to know more about your collections.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.whatsapp}</a>
      </div>
      <div class="overlay" data-overlay></div>
      <aside class="drawer" id="wishlistDrawer" aria-label="Wishlist" aria-hidden="true">
        <div class="drawer-head">
          <h3>Wishlist <small data-wishlist-count-text>0 items</small></h3>
          <button class="circle-btn" type="button" data-close-drawer aria-label="Close wishlist" style="width:46px;height:46px;border-color:var(--line)">${ICON.close}</button>
        </div>
        <div class="drawer-body" data-wishlist-body></div>
        <div class="drawer-foot" data-wishlist-foot>
          <button class="btn solid block" type="button" data-wishlist-move-all>Move All to Cart ${ICON.arrow}</button>
        </div>
      </aside>
      <aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true">
        <div class="drawer-head">
          <h3>Your Cart <small data-cart-count-text>0 items</small></h3>
          <button class="circle-btn" type="button" data-close-drawer aria-label="Close cart" style="width:46px;height:46px;border-color:var(--line)">${ICON.close}</button>
        </div>
        <div class="drawer-body" data-cart-body></div>
        <div class="drawer-foot" data-cart-foot>
          <div class="drawer-total"><span>Subtotal</span><strong data-cart-total>\u20B90</strong></div>
          <p>Complimentary showroom delivery and setup across Thoothukudi.</p>
          <button class="btn solid block" type="button" data-open-checkout>Proceed to Checkout ${ICON.arrow}</button>
          <a class="btn block" data-send-cart href="#" target="_blank" rel="noopener">Order via WhatsApp</a>
        </div>
      </aside>
      <div class="modal" id="quickView" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="qvTitle">
        <div class="modal-backdrop" data-close-modal></div>
        <div class="modal-dialog">
          <button class="circle-btn modal-close" type="button" data-close-modal aria-label="Close">${ICON.close}</button>
          <div class="qv-media"><img alt="" data-qv-img></div>
          <div class="qv-body">
            <span class="eyebrow" data-qv-brand></span>
            <h3 class="h3" id="qvTitle" data-qv-name></h3>
            <div class="qv-price-row">
              <span class="qv-price" data-qv-price></span>
              <span class="qv-tax">Inclusive of all taxes</span>
            </div>
            <div class="body-copy"><p data-qv-summary></p></div>
            <ul class="spec-list" data-qv-specs></ul>
            <div class="option-label">Select size</div>
            <div class="option-row" data-qv-sizes></div>
            <div class="qv-actions mt-3">
              <div class="qv-actions-grid">
                <button class="btn block" type="button" data-qv-add>Add to Cart</button>
                <button class="btn solid block" type="button" data-qv-buy>Buy Now ${ICON.arrow}</button>
              </div>
              <button class="btn block" type="button" data-qv-wish>Add to Wishlist</button>
            </div>
          </div>
        </div>
      </div>
      <div class="modal" id="authModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <div class="modal-backdrop" data-close-auth></div>
        <div class="auth-dialog">
          <button class="circle-btn modal-close" type="button" data-close-auth aria-label="Close account dialog">${ICON.close}</button>
          <span class="eyebrow">Patron Account</span>
          <h3 class="h3 mt-1" id="authTitle">Welcome <em>back.</em></h3>
          <div class="auth-tabs" role="tablist">
            <button type="button" class="is-active" data-auth-tab="login" role="tab" aria-selected="true">Log In</button>
            <button type="button" data-auth-tab="signup" role="tab" aria-selected="false">Sign Up</button>
          </div>
          <form data-login-form novalidate>
            <div class="form-grid">
              <div class="field full"><label for="li-id">Phone or Email</label><input id="li-id" name="contact" type="text" placeholder="e.g. +91 98421 00000 or name@email.com" required><span class="bar"></span><span class="error"></span></div>
              <div class="field full"><label for="li-pass">Password</label><input id="li-pass" name="password" type="password" placeholder="Enter your password" required><span class="bar"></span><span class="error"></span></div>
              <div class="full"><button class="btn solid block" type="submit">Log In ${ICON.arrow}</button></div>
            </div>
          </form>
          <form data-signup-form hidden novalidate>
            <div class="form-grid">
              <div class="field full"><label for="su-name">Full name</label><input id="su-name" name="name" type="text" autocomplete="name" required><span class="bar"></span><span class="error"></span></div>
              <div class="field"><label for="su-phone">Phone number</label><input id="su-phone" name="phone" type="tel" autocomplete="tel" required><span class="bar"></span><span class="error"></span></div>
              <div class="field"><label for="su-email">Email</label><input id="su-email" name="email" type="email" autocomplete="email" required><span class="bar"></span><span class="error"></span></div>
              <div class="field full"><label for="su-pass">Create password</label><input id="su-pass" name="password" type="password" placeholder="Minimum 4 characters" required><span class="bar"></span><span class="error"></span></div>
              <div class="full"><button class="btn solid block" type="submit">Create Account ${ICON.arrow}</button></div>
            </div>
          </form>
          <div class="auth-divider">or</div>
          <button class="btn block" type="button" data-demo-login>Explore as Demo Patron</button>
        </div>
      </div>
      <div class="modal" id="profileModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="profTitle">
        <div class="modal-backdrop" data-close-profile></div>
        <div class="profile-dialog">
          <button class="circle-btn modal-close" type="button" data-close-profile aria-label="Close profile">${ICON.close}</button>
          <aside class="profile-side">
            <div class="profile-user">
              <span class="profile-avatar" data-prof-initials>P</span>
              <div>
                <strong id="profTitle" data-prof-name>Patron</strong>
                <small data-prof-tier>Showroom Member</small>
              </div>
            </div>
            <nav class="profile-nav" aria-label="Profile sections">
              <button type="button" class="is-active" data-prof-tab="info">Profile Info</button>
              <button type="button" data-prof-tab="orders">My Orders <span data-prof-orders-count>0</span></button>
              <button type="button" data-prof-tab="recent">Recently Viewed <span data-prof-recent-count>0</span></button>
              <button type="button" data-prof-tab="coupons">Coupons and Offers <span data-prof-coupons-count>4</span></button>
              <button type="button" data-prof-tab="wishlist">Saved Wishlist <span data-prof-wish-count>0</span></button>
            </nav>
            <button class="profile-signout" type="button" data-signout>Sign Out</button>
          </aside>
          <div class="profile-content">
            <div class="profile-pane is-active" data-prof-pane="info">
              <span class="eyebrow">Member Overview</span>
              <h3 class="h3 mt-1">Your <em>profile</em></h3>
              <div class="profile-kpis">
                <div class="profile-kpi"><strong data-kpi-orders>0</strong><span>Orders</span></div>
                <div class="profile-kpi"><strong data-kpi-wish>0</strong><span>Wishlist</span></div>
                <div class="profile-kpi"><strong data-kpi-coupons>4</strong><span>Coupons</span></div>
              </div>
              <form data-profile-form novalidate>
                <div class="form-grid">
                  <div class="field"><label for="pf-name">Full name</label><input id="pf-name" name="name" type="text" required><span class="bar"></span><span class="error"></span></div>
                  <div class="field"><label for="pf-phone">Phone</label><input id="pf-phone" name="phone" type="tel" required><span class="bar"></span><span class="error"></span></div>
                  <div class="field full"><label for="pf-email">Email</label><input id="pf-email" name="email" type="email"><span class="bar"></span><span class="error"></span></div>
                  <div class="field full"><label for="pf-address">Saved delivery address</label><input id="pf-address" name="address" type="text" placeholder="House number, street, locality"><span class="bar"></span><span class="error"></span></div>
                  <div class="field"><label for="pf-city">City</label><input id="pf-city" name="city" type="text"><span class="bar"></span><span class="error"></span></div>
                  <div class="field"><label for="pf-pin">Pincode</label><input id="pf-pin" name="pin" type="text"><span class="bar"></span><span class="error"></span></div>
                  <div class="full" style="display:flex;gap:12px;flex-wrap:wrap">
                    <button class="btn solid sm" type="submit">Save Details</button>
                    <button class="btn sm" type="button" data-signout>Sign Out</button>
                  </div>
                </div>
              </form>
            </div>
            <div class="profile-pane" data-prof-pane="orders">
              <span class="eyebrow">Order History</span>
              <h3 class="h3 mt-1 mb-3">Your <em>orders</em></h3>
              <div data-prof-orders-list></div>
            </div>
            <div class="profile-pane" data-prof-pane="recent">
              <span class="eyebrow">Browsing History</span>
              <h3 class="h3 mt-1">Recently <em>viewed</em></h3>
              <div class="recent-grid" data-prof-recent-list></div>
            </div>
            <div class="profile-pane" data-prof-pane="coupons">
              <span class="eyebrow">Exclusive Privileges</span>
              <h3 class="h3 mt-1">Coupons <em>and</em> offers</h3>
              <p class="small muted mt-1">Apply any code directly to your checkout or copy it for showroom use.</p>
              <div class="coupon-list" data-prof-coupons-list></div>
            </div>
            <div class="profile-pane" data-prof-pane="wishlist">
              <span class="eyebrow">Saved Pieces</span>
              <h3 class="h3 mt-1">Your <em>wishlist</em></h3>
              <div class="recent-grid" data-prof-wish-list></div>
            </div>
          </div>
        </div>
      </div>
      <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
        <button class="circle-btn lb-close" type="button" aria-label="Close">${ICON.close}</button>
        <button class="circle-btn lb-prev prev" type="button" aria-label="Previous image">${ICON.arrow}</button>
        <figure><img alt=""><figcaption></figcaption></figure>
        <button class="circle-btn lb-next" type="button" aria-label="Next image">${ICON.arrow}</button>
      </div>
      <div class="toast" role="status" aria-live="polite"><i>${ICON.check}</i><span data-toast-text></span><button type="button" data-toast-action hidden></button></div>
      <div class="page-curtain" aria-hidden="true"></div>`;

    body.insertAdjacentHTML("afterbegin", header);
    const main = $("main");
    if (main) main.insertAdjacentHTML("afterend", footer);
    body.insertAdjacentHTML("beforeend", utilities);

    if (!isTouch && !reduceMotion) {
      body.insertAdjacentHTML("beforeend", '<div class="cursor-dot" aria-hidden="true"></div><div class="cursor-ring" aria-hidden="true"><span>View</span></div>');
    }
  }

  /* ------------------------------------------------------------------
     Dynamic content helpers
     ------------------------------------------------------------------ */
  function fillDynamic() {
    $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
    $$("[data-years]").forEach(el => (el.textContent = yearsSince));
    $$("[data-count-years]").forEach(el => (el.dataset.count = yearsSince));
    $$("[data-address]").forEach(el => (el.innerHTML = `${SITE.address.line1}<br>${SITE.address.city} ${SITE.address.pin}, ${SITE.address.state}`));
    $$("[data-phone]").forEach(el => {
      const i = Number(el.dataset.phone || 0);
      el.textContent = SITE.phones[i];
      el.setAttribute("href", "tel:" + SITE.phoneLinks[i]);
    });
    $$("[data-wa]").forEach(el => el.setAttribute("href", waLink(el.dataset.wa || "Hello, I would like to know more about your collections.")));
    $$("[data-maps]").forEach(el => el.setAttribute("href", SITE.mapsLink));
    $$("[data-insta]").forEach(el => el.setAttribute("href", SITE.instagram));
    $$("[data-map-embed]").forEach(el => {
      el.innerHTML = `<iframe title="Map to ${SITE.name}" loading="lazy" decoding="async" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed"></iframe>`;
    });
    renderHours();
  }

  function istNow() {
    const s = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    return new Date(s);
  }
  function fmtTime(t) {
    const [h, m] = t.split(":").map(Number);
    const ap = h >= 12 ? "PM" : "AM";
    const hh = ((h + 11) % 12) + 1;
    return `${hh}:${String(m).padStart(2, "0")} ${ap}`;
  }
  function renderHours() {
    const now = istNow();
    const d = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const today = SITE.hours[d];
    let open = false;
    if (today && today.open) {
      const [oh, om] = today.open.split(":").map(Number);
      const [ch, cm] = today.close.split(":").map(Number);
      open = mins >= oh * 60 + om && mins < ch * 60 + cm;
    }
    $$("[data-open-status]").forEach(el => {
      el.classList.toggle("closed", !open);
      el.innerHTML = `<i></i>${open ? `Open now . until ${fmtTime(today.close)}` : "Closed now . " + nextOpening(d, mins)}`;
    });
    $$("[data-hours-table]").forEach(tb => {
      const order = [1, 2, 3, 4, 5, 6, 0];
      tb.innerHTML = order.map(i => {
        const h = SITE.hours[i];
        const val = h && h.open ? `${fmtTime(h.open)} to ${fmtTime(h.close)}` : "Closed";
        return `<tr class="${i === d ? "is-today" : ""}"><td>${h.day}${i === d ? " (Today)" : ""}</td><td>${val}</td></tr>`;
      }).join("");
    });
    $$("[data-hours-short]").forEach(el => {
      const wk = SITE.hours[1], su = SITE.hours[0];
      el.innerHTML = `Monday to Saturday, ${fmtTime(wk.open)} to ${fmtTime(wk.close)}<br>Sunday, ${su && su.open ? fmtTime(su.open) + " to " + fmtTime(su.close) : "Closed"}`;
    });
  }
  function nextOpening(d, mins) {
    for (let k = 0; k < 7; k++) {
      const i = (d + k) % 7;
      const h = SITE.hours[i];
      if (!h || !h.open) continue;
      const [oh, om] = h.open.split(":").map(Number);
      if (k === 0 && mins >= oh * 60 + om) continue;
      return `opens ${k === 0 ? "today" : k === 1 ? "tomorrow" : h.day} at ${fmtTime(h.open)}`;
    }
    return "";
  }

  /* ------------------------------------------------------------------
     Instant load and link prefetching (zero latency navigation)
     ------------------------------------------------------------------ */
  function intro(done) {
    const pre = $(".preloader");
    if (pre) pre.remove();
    done();
  }

  function pageTransitions() {
    const prefetched = new Set();
    const prefetch = a => {
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || a.target === "_blank" || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      const key = url.pathname + url.search;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "document";
      link.href = key;
      document.head.appendChild(link);
    };
    document.addEventListener("pointerenter", e => prefetch(e.target.closest("a")), { capture: true, passive: true });
    document.addEventListener("touchstart", e => prefetch(e.target.closest("a")), { capture: true, passive: true });
  }

  /* ------------------------------------------------------------------
     Header behaviour and menu
     ------------------------------------------------------------------ */
  function headerBehaviour() {
    const h = $("#siteHeader");
    const toTop = $(".float-btn.to-top");
    let last = 0, ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      h.classList.toggle("is-scrolled", y > 40);
      if (!body.classList.contains("menu-open")) h.classList.toggle("is-hidden", y > last && y > 500);
      toTop.classList.toggle("is-visible", y > 900);
      last = y;
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    const toggle = $(".menu-toggle");
    const panel = $("#menuPanel");
    const setMenu = open => {
      body.classList.toggle("menu-open", open);
      body.classList.toggle("is-locked", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      panel.setAttribute("aria-hidden", !open);
      if (open) h.classList.remove("is-hidden");
    };
    toggle.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
    panel.addEventListener("click", e => {
      if (e.target.closest("a")) { setMenu(false); return; }
      if (e.target.closest("[data-menu-open-wishlist]")) { setMenu(false); openWishlistDrawer(); return; }
      if (e.target.closest("[data-menu-open-profile]")) { setMenu(false); openProfileModal("info"); return; }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && body.classList.contains("menu-open")) setMenu(false); });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll, counters, parallax
     ------------------------------------------------------------------ */
  function reveals() {
    const els = $$(".reveal, .reveal-fade, .split-lines, .img-reveal, .t-item, [data-count]").filter(el => !el.hasAttribute("data-hero-reveal"));
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("is-in");
        if (el.hasAttribute("data-count")) countUp(el);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    els.forEach(el => io.observe(el));
  }
  function revealHero() {
    $$("[data-hero-reveal]").forEach(el => el.classList.add("is-in"));
  }
  function countUp(el) {
    const target = Number(el.dataset.count);
    const span = el.querySelector("[data-count-num]") || el;
    if (reduceMotion) { span.textContent = target.toLocaleString("en-IN"); return; }
    const dur = 900; const start = performance.now();
    const step = t => {
      const p = clamp((t - start) / dur, 0, 1);
      const e = 1 - Math.pow(1 - p, 4);
      span.textContent = Math.round(target * e).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function parallax() {
    const items = $$("[data-parallax]");
    if (!items.length || reduceMotion || isTouch || window.innerWidth < 961) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      items.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Hero slider
     ------------------------------------------------------------------ */
  function heroSlider() {
    const hero = $(".hero");
    const slides = $$(".hero-slide");
    const dotsWrap = $(".hero-dots");
    if (slides.length < 2 || !dotsWrap) return;
    let i = 0, timer = null, active = true;
    dotsWrap.innerHTML = slides.map((_, k) => `<button type="button" aria-label="Show slide ${k + 1}"></button>`).join("");
    const dots = $$("button", dotsWrap);
    const schedule = () => {
      clearTimeout(timer);
      if (active && !document.hidden && !reduceMotion) timer = setTimeout(() => go(i + 1), 2800);
    };
    const go = n => {
      slides[i].classList.remove("is-active"); dots[i].classList.remove("is-active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-active");
      void dots[i].offsetWidth;
      dots[i].classList.add("is-active");
      schedule();
    };
    dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
    slides.forEach(s => s.classList.remove("is-active"));
    i = 0; slides[0].classList.add("is-active"); dots[0].classList.add("is-active");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        active = entries[0].isIntersecting;
        if (active) schedule(); else clearTimeout(timer);
      }, { threshold: 0.1 }).observe(hero);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else schedule(); });
    schedule();
  }

  /* ------------------------------------------------------------------
     Horizontal scroll section
     ------------------------------------------------------------------ */
  function horizontalScroll() {
    const sec = $(".hscroll");
    if (!sec) return;
    const track = $(".hscroll-track", sec);
    const bar = $(".hscroll-progress i", sec);
    const mq = window.matchMedia("(min-width: 961px)");
    let max = 0, ticking = false;
    const measure = () => {
      if (!mq.matches || reduceMotion || isTouch) { sec.style.height = ""; track.style.transform = ""; sec.classList.add("is-native"); return; }
      sec.classList.remove("is-native");
      max = Math.max(0, track.scrollWidth - window.innerWidth + 40);
      sec.style.height = window.innerHeight + max + "px";
      update();
    };
    const update = () => {
      ticking = false;
      if (!mq.matches || reduceMotion || isTouch) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom < -120 || r.top > window.innerHeight + 120) return;
      const p = clamp(-r.top / (sec.offsetHeight - window.innerHeight || 1), 0, 1);
      track.style.transform = `translate3d(${-p * max}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);
    measure();
  }

  /* ------------------------------------------------------------------
     Testimonials slideshow
     ------------------------------------------------------------------ */
  function testimonials() {
    const wrap = $("[data-testimonials]");
    if (!wrap || !window.TESTIMONIALS) return;
    const list = window.TESTIMONIALS;
    const vp = $(".t-viewport", wrap);
    const stars5 = ICON.star.repeat(5);
    vp.innerHTML = `<div class="t-track">${list.map((t, k) => `
      <article class="t-slide" role="group" aria-roledescription="slide" aria-label="${k + 1} of ${list.length}">
        <div>
          <div class="t-slide-stars" aria-label="5 out of 5 stars">${stars5}</div>
          <blockquote>"${t.quote}"</blockquote>
        </div>
        <cite>${t.name}<span>${t.meta}</span></cite>
      </article>`).join("")}</div>`;

    const track = $(".t-track", vp);
    const slides = $$(".t-slide", track);
    const count = $(".t-count", wrap);
    let i = 0, timer = null, paused = false, inView = true, rzTimer = null;

    const perView = () => (window.innerWidth <= 680 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    const maxIndex = () => Math.max(0, slides.length - perView());

    const position = () => {
      const gap = parseFloat(getComputedStyle(track).gap) || 22;
      const cardW = slides[0] ? slides[0].getBoundingClientRect().width : 0;
      const maxI = maxIndex();
      if (i > maxI) i = maxI;
      track.style.transform = `translate3d(${-(i * (cardW + gap)).toFixed(1)}px, 0, 0)`;
      if (count) count.innerHTML = `<b>${String(i + 1).padStart(2, "0")}</b> / ${String(maxI + 1).padStart(2, "0")}`;
    };

    const startTimer = () => {
      clearInterval(timer);
      if (reduceMotion || !inView || document.hidden) return;
      timer = setInterval(() => { if (!paused && inView && !document.hidden) go(i + 1); }, 2400);
    };

    const go = n => {
      const maxI = maxIndex();
      if (n > maxI) i = 0;
      else if (n < 0) i = maxI;
      else i = n;
      position();
      startTimer();
    };

    $(".prev", wrap).addEventListener("click", () => go(i - 1));
    $(".next", wrap).addEventListener("click", () => go(i + 1));
    wrap.addEventListener("mouseenter", () => (paused = true));
    wrap.addEventListener("mouseleave", () => (paused = false));
    window.addEventListener("resize", () => { clearTimeout(rzTimer); rzTimer = setTimeout(position, 120); }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
        if (inView) { position(); startTimer(); } else clearInterval(timer);
      }, { threshold: 0.05 }).observe(wrap);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); else startTimer(); });

    let sx = 0;
    vp.addEventListener("touchstart", e => { sx = e.touches[0].clientX; paused = true; }, { passive: true });
    vp.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx;
      paused = false;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    }, { passive: true });

    position();
    startTimer();
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  function lightbox() {
    const lb = $("#lightbox");
    const img = $("img", lb), cap = $("figcaption", lb);
    let group = [], idx = 0;
    const show = n => {
      const visible = group.filter(el => el.offsetParent !== null);
      if (!visible.length) return;
      idx = (n + visible.length) % visible.length;
      const el = visible[idx];
      const im = $("img", el);
      img.style.opacity = 0;
      setTimeout(() => {
        img.src = el.dataset.full || im.currentSrc || im.src;
        img.alt = im.alt;
        cap.textContent = ($("figcaption", el) || {}).textContent || im.alt || "";
        img.onload = () => (img.style.opacity = 1);
      }, 150);
    };
    const open = el => {
      group = $$("[data-lightbox]");
      const visible = group.filter(g => g.offsetParent !== null);
      lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); body.classList.add("is-locked");
      show(visible.indexOf(el));
      $(".lb-close", lb).focus();
    };
    const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); body.classList.remove("is-locked"); };
    document.addEventListener("click", e => {
      const el = e.target.closest("[data-lightbox]");
      if (el) { e.preventDefault(); open(el); }
    });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    let lbStartX = 0;
    lb.addEventListener("touchstart", e => { lbStartX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - lbStartX;
      if (Math.abs(dx) > 48) show(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  /* ------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------ */
  let toastTimer;
  function toast(msg, actionLabel, action) {
    const t = $(".toast");
    $("[data-toast-text]", t).textContent = msg;
    const b = $("[data-toast-action]", t);
    if (actionLabel) { b.hidden = false; b.textContent = actionLabel; b.onclick = () => { action(); t.classList.remove("is-visible"); }; }
    else b.hidden = true;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 4200);
  }
  window.toast = toast;

  /* ------------------------------------------------------------------
     Cart, Wishlist and Checkout
     ------------------------------------------------------------------ */
  const Cart = {
    key: "pcn-cart",
    items: [],
    load() { try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; } },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {} this.render(); },
    count() { return this.items.reduce((a, b) => a + b.qty, 0); },
    total() {
      return this.items.reduce((sum, it) => {
        const p = PRODUCTS.find(x => x.id === it.id);
        return sum + ((p && p.price) || 0) * it.qty;
      }, 0);
    },
    add(id, size, silent) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      size = size || (p.sizes && p.sizes[0]) || "Standard";
      const ex = this.items.find(x => x.id === id && x.size === size);
      if (ex) ex.qty += 1; else this.items.push({ id, size, qty: 1 });
      this.save();
      const badge = $("[data-cart-count]");
      if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
      if (!silent) toast(`${p.name} added to cart`, "View Cart", openCartDrawer);
    },
    remove(i) { this.items.splice(i, 1); this.save(); },
    qty(i, d) { const it = this.items[i]; if (!it) return; it.qty = Math.max(1, it.qty + d); this.save(); },
    clear() { this.items = []; this.save(); },
    message() {
      const lines = this.items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0 };
        return `${k + 1}. ${p.name} (${p.brand}), Size: ${it.size}, Qty: ${it.qty} . ${fmtPrice(p.price * it.qty)}`;
      });
      return `Hello ${SITE.name}, I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${fmtPrice(this.total())}\nPlease confirm delivery details. Thank you.`;
    },
    render() {
      const n = this.count();
      $$("[data-cart-count]").forEach(b => { b.textContent = n; b.classList.toggle("is-visible", n > 0); });
      $$("[data-cart-count-text]").forEach(b => (b.textContent = `${n} ${n === 1 ? "item" : "items"}`));
      const bodyEl = $("[data-cart-body]"), foot = $("[data-cart-foot]");
      if (!bodyEl) return;
      if (!this.items.length) {
        bodyEl.innerHTML = `<div class="drawer-empty"><p class="serif">Your cart is empty</p><p>Explore our Sleepwell and Godrej Interio collections to add pieces to your cart.</p><a class="btn sm mt-3" href="collections.html">Shop Collections ${ICON.arrow}</a></div>`;
        foot.style.display = "none";
      } else {
        bodyEl.innerHTML = this.items.map((it, k) => {
          const p = PRODUCTS.find(x => x.id === it.id) || { price: 0 };
          return `<div class="drawer-item">
            <img src="${p.image}" alt="${p.name}">
            <div><h4>${p.name}</h4><p>${p.brand} . ${it.size}</p>
              <div class="drawer-item-price">${fmtPrice(p.price * it.qty)}</div>
              <div class="qty"><button type="button" data-qty="${k}" data-d="-1" aria-label="Decrease quantity">&minus;</button><span>${it.qty}</span><button type="button" data-qty="${k}" data-d="1" aria-label="Increase quantity">+</button></div>
            </div>
            <button class="remove-btn" type="button" data-remove="${k}" aria-label="Remove ${p.name}">${ICON.close}</button>
          </div>`;
        }).join("");
        foot.style.display = "";
        $("[data-cart-total]").textContent = fmtPrice(this.total());
        $("[data-send-cart]").setAttribute("href", waLink(this.message()));
      }
      $$("[data-add]").forEach(b => {
        const added = this.items.some(x => x.id === b.dataset.add);
        b.classList.toggle("is-added", added);
        b.textContent = added ? "Added to Cart" : "Add to Cart";
      });
    }
  };
  window.Cart = Cart;

  const Wishlist = {
    key: "pcn-wishlist",
    items: [],
    load() { try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; } },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {} this.render(); },
    has(id) { return this.items.includes(id); },
    toggle(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;
      const idx = this.items.indexOf(id);
      if (idx >= 0) {
        this.items.splice(idx, 1);
        this.save();
        toast(`${p.name} removed from wishlist`);
      } else {
        this.items.push(id);
        this.save();
        const badge = $("[data-wishlist-count]");
        if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
        toast(`${p.name} saved to wishlist`, "View Wishlist", openWishlistDrawer);
      }
    },
    remove(id) {
      const idx = this.items.indexOf(id);
      if (idx >= 0) { this.items.splice(idx, 1); this.save(); }
    },
    render() {
      const n = this.items.length;
      $$("[data-wishlist-count]").forEach(b => { b.textContent = n; b.classList.toggle("is-visible", n > 0); });
      $$("[data-wishlist-count-text]").forEach(b => (b.textContent = `${n} ${n === 1 ? "item" : "items"}`));
      const bodyEl = $("[data-wishlist-body]"), foot = $("[data-wishlist-foot]");
      if (bodyEl) {
        if (!n) {
          bodyEl.innerHTML = `<div class="drawer-empty"><p class="serif">Your wishlist is empty</p><p>Tap the heart icon on any piece to save it here for later.</p><a class="btn sm mt-3" href="collections.html">Explore Collections ${ICON.arrow}</a></div>`;
          if (foot) foot.style.display = "none";
        } else {
          bodyEl.innerHTML = this.items.map(id => {
            const p = PRODUCTS.find(x => x.id === id);
            if (!p) return "";
            return `<div class="drawer-item">
              <img src="${p.image}" alt="${p.name}">
              <div>
                <h4>${p.name}</h4>
                <p>${p.brand}</p>
                <div class="drawer-item-price">${fmtPrice(p.price)}</div>
                <div class="wishlist-item-actions">
                  <button class="mini-btn" type="button" data-wish-to-cart="${p.id}">Add to Cart</button>
                  <button class="mini-btn solid" type="button" data-buy="${p.id}">Buy Now</button>
                </div>
              </div>
              <button class="remove-btn" type="button" data-wish-remove="${p.id}" aria-label="Remove ${p.name}">${ICON.close}</button>
            </div>`;
          }).join("");
          if (foot) foot.style.display = "";
        }
      }
      $$("[data-wishlist]").forEach(b => {
        const active = this.has(b.dataset.wishlist);
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active);
      });
    }
  };
  window.Wishlist = Wishlist;

  function closeDrawers() {
    $$("#cartDrawer, #wishlistDrawer").forEach(d => {
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    });
    $("[data-overlay]").classList.remove("is-open");
    body.classList.remove("is-locked");
  }
  function openCartDrawer() {
    closeDrawers();
    $("#cartDrawer").classList.add("is-open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    $("[data-overlay]").classList.add("is-open");
    body.classList.add("is-locked");
  }
  function openWishlistDrawer() {
    closeDrawers();
    $("#wishlistDrawer").classList.add("is-open");
    $("#wishlistDrawer").setAttribute("aria-hidden", "false");
    $("[data-overlay]").classList.add("is-open");
    body.classList.add("is-locked");
  }

  const COUPONS = window.COUPONS || [];
  let activeCouponCode = "";

  const Recent = {
    key: "pcn-recent",
    items: [],
    load() {
      try { this.items = JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { this.items = []; }
      if (!this.items.length && PRODUCTS.length) {
        this.items = PRODUCTS.slice(0, 4).map(p => p.id);
      }
    },
    add(id) {
      if (!id || !PRODUCTS.some(p => p.id === id)) return;
      this.items = [id].concat(this.items.filter(x => x !== id)).slice(0, 8);
      try { localStorage.setItem(this.key, JSON.stringify(this.items)); } catch (e) {}
    }
  };
  window.Recent = Recent;

  const Account = {
    key: "pcn-user",
    usersKey: "pcn-users",
    user: null,
    load() { try { this.user = JSON.parse(localStorage.getItem(this.key)) || null; } catch (e) { this.user = null; } },
    save(u) {
      this.user = u;
      try {
        if (u) localStorage.setItem(this.key, JSON.stringify(u));
        else localStorage.removeItem(this.key);
      } catch (e) {}
      this.syncHeader();
      window.dispatchEvent(new CustomEvent("pcn-account-change"));
    },
    getUsers() { try { return JSON.parse(localStorage.getItem(this.usersKey)) || []; } catch (e) { return []; } },
    saveUsers(list) { try { localStorage.setItem(this.usersKey, JSON.stringify(list)); } catch (e) {} },
    initials(name) {
      const parts = String(name || "P").trim().split(/\s+/);
      return ((parts[0] || "P")[0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
    },
    syncHeader() {
      $$("[data-open-profile]").forEach(b => {
        b.classList.toggle("is-signed-in", !!this.user);
        b.setAttribute("aria-label", this.user ? `Profile (${this.user.name})` : "Log in or Sign up");
      });
    },
    orders() {
      let list = [];
      try { list = JSON.parse(localStorage.getItem("pcn-orders") || "[]"); } catch (e) {}
      if (!list.length && this.user && this.user.demo) {
        return [{
          orderId: "PCN-194782",
          status: "Delivered",
          items: [{ id: "ortho-pro-spring", size: "Queen", qty: 1 }, { id: "contour-pillow", size: "Contour", qty: 2 }],
          total: 20300,
          discount: 1500,
          coupon: "WELCOME1947",
          customer: { payment: "UPI / QR on Delivery" },
          at: new Date(Date.now() - 86400000 * 12).toISOString()
        }];
      }
      return list.slice().reverse();
    }
  };
  window.Account = Account;

  function calcCoupon(code, subtotal) {
    const clean = String(code || "").trim().toUpperCase();
    if (!clean) return { valid: false, discount: 0, msg: "" };
    const c = COUPONS.find(x => x.code === clean);
    if (!c) return { valid: false, discount: 0, msg: "Coupon code not recognised." };
    if (subtotal < c.min) return { valid: false, discount: 0, msg: `Minimum order of ${fmtPrice(c.min)} required for ${c.code}.` };
    let discount = c.type === "percent" ? Math.round((subtotal * c.value) / 100) : c.value;
    if (c.max) discount = Math.min(discount, c.max);
    return { valid: true, discount, code: c.code, msg: `${c.code} applied . You save ${fmtPrice(discount)}.` };
  }

  function openAuthModal(tab = "login") {
    closeDrawers();
    closeQuickView();
    closeProfileModal();
    const m = $("#authModal");
    setAuthTab(tab);
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
  }
  function closeAuthModal() {
    const m = $("#authModal");
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }
  function setAuthTab(tab) {
    const m = $("#authModal");
    if (!m) return;
    $$("[data-auth-tab]", m).forEach(b => {
      const on = b.dataset.authTab === tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    $("[data-login-form]", m).hidden = tab !== "login";
    $("[data-signup-form]", m).hidden = tab !== "signup";
    $("#authTitle", m).innerHTML = tab === "login" ? "Welcome <em>back.</em>" : "Create <em>your account.</em>";
  }

  function openProfileModal(tab = "info") {
    if (!Account.user) { openAuthModal("login"); return; }
    closeDrawers();
    closeQuickView();
    closeAuthModal();
    renderProfile();
    setProfileTab(tab);
    const m = $("#profileModal");
    m.classList.add("is-open");
    m.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
  }
  function closeProfileModal() {
    const m = $("#profileModal");
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }
  function setProfileTab(tab) {
    const m = $("#profileModal");
    if (!m) return;
    $$("[data-prof-tab]", m).forEach(b => b.classList.toggle("is-active", b.dataset.profTab === tab));
    $$("[data-prof-pane]", m).forEach(p => p.classList.toggle("is-active", p.dataset.profPane === tab));
  }
  function renderProfile() {
    const u = Account.user;
    const m = $("#profileModal");
    if (!u || !m) return;
    const orders = Account.orders();
    $("[data-prof-initials]", m).textContent = Account.initials(u.name);
    $("[data-prof-name]", m).textContent = u.name;
    $("[data-prof-tier]", m).textContent = u.tier || "Showroom Member";
    $("[data-prof-orders-count]", m).textContent = orders.length;
    $("[data-prof-recent-count]", m).textContent = Recent.items.length;
    $("[data-prof-coupons-count]", m).textContent = COUPONS.length;
    $("[data-prof-wish-count]", m).textContent = Wishlist.items.length;
    $("[data-kpi-orders]", m).textContent = orders.length;
    $("[data-kpi-wish]", m).textContent = Wishlist.items.length;
    $("[data-kpi-coupons]", m).textContent = COUPONS.length;

    const pf = $("[data-profile-form]", m);
    if (pf) {
      pf.name.value = u.name || "";
      pf.phone.value = u.phone || "";
      pf.email.value = u.email || "";
      pf.address.value = u.address || "";
      pf.city.value = u.city || "Thoothukudi";
      pf.pin.value = u.pin || "628002";
    }

    const oWrap = $("[data-prof-orders-list]", m);
    if (!orders.length) {
      oWrap.innerHTML = `<div class="drawer-empty"><p class="serif">No orders yet</p><p>Once you place an order, it will appear here for easy tracking.</p><a class="btn sm mt-3" href="collections.html">Explore Collections ${ICON.arrow}</a></div>`;
    } else {
      oWrap.innerHTML = orders.map(o => {
        const dt = new Date(o.at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        const rows = (o.items || []).map(it => {
          const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, price: 0 };
          return `<div class="order-item-row"><span>${p.name} (${it.size}) x ${it.qty}</span><span>${fmtPrice((p.price || 0) * it.qty)}</span></div>`;
        }).join("");
        return `<div class="order-card">
          <div class="order-head">
            <div><strong>Order #${o.orderId}</strong><div class="small muted">${dt} . ${(o.customer && o.customer.payment) || "Showroom Order"}</div></div>
            <span class="order-status">${o.status || "Confirmed"}</span>
          </div>
          <div class="order-items">${rows}</div>
          <div class="order-foot">
            <span>${o.coupon ? `Coupon ${o.coupon} applied` : "Complimentary showroom delivery"}</span>
            <div style="display:flex;align-items:center;gap:12px">
              <b>Total: ${fmtPrice(o.total)}</b>
              <a class="mini-btn" href="checkout.html?order=${encodeURIComponent(o.orderId)}">Receipt</a>
            </div>
          </div>
        </div>`;
      }).join("");
    }

    const cardHtml = id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return "";
      return `<div class="recent-card">
        <img src="${p.image}" alt="${p.name}" data-quickview="${p.id}" loading="lazy" decoding="async">
        <div>
          <h4 data-quickview="${p.id}">${p.name}</h4>
          <div class="meta">${p.brand}</div>
          <div class="price">${fmtPrice(p.price)}</div>
          <div class="wishlist-item-actions">
            <button class="mini-btn" type="button" data-add="${p.id}">Add to Cart</button>
            <button class="mini-btn solid" type="button" data-buy="${p.id}">Buy Now</button>
          </div>
        </div>
      </div>`;
    };

    const rWrap = $("[data-prof-recent-list]", m);
    rWrap.innerHTML = Recent.items.length ? Recent.items.map(cardHtml).join("") : `<p class="muted mt-2">Browse our collections to see your recently viewed pieces here.</p>`;

    const wWrap = $("[data-prof-wish-list]", m);
    wWrap.innerHTML = Wishlist.items.length ? Wishlist.items.map(cardHtml).join("") : `<p class="muted mt-2">No saved items yet. Tap the heart icon on any product to save it here.</p>`;

    const cWrap = $("[data-prof-coupons-list]", m);
    cWrap.innerHTML = COUPONS.map(c => `
      <div class="coupon-card">
        <div>
          <span class="coupon-code">${c.code}</span>
          <h4>${c.title}</h4>
          <p>${c.desc}</p>
        </div>
        <div class="coupon-actions">
          <button class="mini-btn" type="button" data-copy-coupon="${c.code}">Copy Code</button>
          <button class="mini-btn solid" type="button" data-use-coupon="${c.code}">Apply to Cart</button>
        </div>
      </div>`).join("");
  }

  let checkoutItems = [];
  let checkoutFromCart = false;
  function updateCheckoutTotals() {
    const m = $("#checkoutModal");
    if (!m) return;
    let sum = 0;
    checkoutItems.forEach(it => {
      const p = PRODUCTS.find(x => x.id === it.id);
      sum += ((p && p.price) || 0) * it.qty;
    });
    const res = calcCoupon(activeCouponCode, sum);
    const discRow = $("[data-co-discount-row]", m);
    const msgEl = $("[data-coupon-msg]", m);
    $("[data-co-sub]", m).textContent = fmtPrice(sum);
    if (res.valid) {
      discRow.hidden = false;
      $("[data-co-discount]", m).textContent = "-" + fmtPrice(res.discount);
      $("[data-co-total]", m).textContent = fmtPrice(Math.max(0, sum - res.discount));
      msgEl.textContent = res.msg;
    } else {
      discRow.hidden = true;
      $("[data-co-total]", m).textContent = fmtPrice(sum);
      msgEl.textContent = activeCouponCode ? res.msg : "";
    }
    return { sum, discount: res.valid ? res.discount : 0, coupon: res.valid ? res.code : "" };
  }

  function openCheckout(directItems) {
    closeDrawers();
    closeQuickView();
    closeProfileModal();
    let items, fromCart;
    if (directItems && directItems.length) {
      items = directItems;
      fromCart = false;
    } else {
      items = Cart.items.map(x => ({ ...x }));
      fromCart = true;
    }
    if (!items.length) {
      toast("Your cart is empty");
      return;
    }
    try {
      sessionStorage.setItem("pcn-checkout", JSON.stringify({ items, fromCart, coupon: activeCouponCode }));
    } catch (e) {}
    location.href = "checkout.html";
  }
  function closeCheckout() {
    const m = $("#checkoutModal");
    if (!m) return;
    m.classList.remove("is-open");
    m.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }

  function enquiryEvents() {
    Cart.load();
    Wishlist.load();
    Recent.load();
    Account.load();
    Cart.render();
    Wishlist.render();
    Account.syncHeader();

    document.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("[data-open-cart]")) { openCartDrawer(); return; }
      if (t.closest("[data-open-wishlist]")) { openWishlistDrawer(); return; }
      if (t.closest("[data-open-profile]")) { openProfileModal("info"); return; }
      if (t.closest("[data-close-drawer]") || t.closest("[data-overlay]")) { closeDrawers(); return; }
      if (t.closest("[data-open-checkout]")) { openCheckout(); return; }
      if (t.closest("[data-close-checkout]")) { closeCheckout(); return; }
      if (t.closest("[data-close-auth]")) { closeAuthModal(); return; }
      if (t.closest("[data-close-profile]")) { closeProfileModal(); return; }

      const authTab = t.closest("[data-auth-tab]");
      if (authTab) { setAuthTab(authTab.dataset.authTab); return; }
      const profTab = t.closest("[data-prof-tab]");
      if (profTab) { setProfileTab(profTab.dataset.profTab); return; }

      if (t.closest("[data-demo-login]")) {
        Account.save({
          name: "Karthik Sundaram",
          phone: "+91 98421 47194",
          email: "karthik@example.com",
          address: "42, Great Cotton Road, Shanmugapuram",
          city: "Thoothukudi",
          pin: "628002",
          tier: "Heritage Patron",
          demo: true
        });
        closeAuthModal();
        if (body.dataset.page !== "checkout") openProfileModal("info");
        toast("Signed in as Demo Patron");
        return;
      }
      if (t.closest("[data-signout]")) {
        Account.save(null);
        closeProfileModal();
        toast("You have been signed out");
        return;
      }

      const copyC = t.closest("[data-copy-coupon]");
      if (copyC) {
        const code = copyC.dataset.copyCoupon;
        if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
        toast(`Coupon ${code} copied`);
        return;
      }
      const useC = t.closest("[data-use-coupon]");
      if (useC) {
        activeCouponCode = useC.dataset.useCoupon;
        toast(`Coupon ${activeCouponCode} ready for checkout`);
        if (Cart.items.length) openCheckout();
        else { closeProfileModal(); location.href = "collections.html"; }
        return;
      }
      if (t.closest("[data-apply-coupon]")) {
        const inp = $("[data-coupon-input]");
        activeCouponCode = (inp ? inp.value : "").trim().toUpperCase();
        updateCheckoutTotals();
        return;
      }

      const wish = t.closest("[data-wishlist]");
      if (wish) { e.preventDefault(); e.stopPropagation(); Recent.add(wish.dataset.wishlist); Wishlist.toggle(wish.dataset.wishlist); if ($("#profileModal").classList.contains("is-open")) renderProfile(); return; }
      const wRemove = t.closest("[data-wish-remove]");
      if (wRemove) { Wishlist.remove(wRemove.dataset.wishRemove); return; }
      const wToCart = t.closest("[data-wish-to-cart]");
      if (wToCart) {
        const id = wToCart.dataset.wishToCart;
        Cart.add(id);
        Wishlist.remove(id);
        return;
      }
      if (t.closest("[data-wishlist-move-all]")) {
        Wishlist.items.slice().forEach(id => Cart.add(id, null, true));
        Wishlist.items = [];
        Wishlist.save();
        openCartDrawer();
        toast("All wishlist items moved to cart");
        return;
      }
      const add = t.closest("[data-add]");
      if (add) { e.preventDefault(); e.stopPropagation(); Recent.add(add.dataset.add); Cart.add(add.dataset.add, add.dataset.size); return; }
      const buy = t.closest("[data-buy]");
      if (buy) {
        e.preventDefault();
        e.stopPropagation();
        const id = buy.dataset.buy;
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        Recent.add(id);
        const size = buy.dataset.size || (p.sizes && p.sizes[0]) || "Standard";
        openCheckout([{ id, size, qty: 1 }]);
        return;
      }
      const q = t.closest("[data-qty]");
      if (q) { Cart.qty(Number(q.dataset.qty), Number(q.dataset.d)); return; }
      const r = t.closest("[data-remove]");
      if (r) { Cart.remove(Number(r.dataset.remove)); return; }
      const qv = t.closest("[data-quickview]");
      if (qv) { e.preventDefault(); closeProfileModal(); openQuickView(qv.dataset.quickview); }
    });

    const loginForm = $("[data-login-form]");
    if (loginForm) {
      loginForm.addEventListener("submit", async e => {
        e.preventDefault();
        const ok = $$(".field", loginForm).map(validateField).every(Boolean);
        if (!ok) return;
        const contact = loginForm.contact.value.trim();
        const password = loginForm.password ? loginForm.password.value : "";

        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: contact, password })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            toast(data.error || "Unable to sign in");
            return;
          }
          if (data.user?.role === "admin") {
            window.location.href = "admin.html";
            return;
          }
          Account.save({ ...data.user, city: "Thoothukudi", pin: "628002", tier: "Patron Member" });
          loginForm.reset();
          closeAuthModal();
          if (body.dataset.page !== "checkout") openProfileModal("info");
          toast(`Welcome back, ${data.user.name.split(" ")[0]}`);
        } catch (_) {
          toast("Unable to connect to server");
        }
      });
    }

    const signupForm = $("[data-signup-form]");
    if (signupForm) {
      signupForm.addEventListener("submit", async e => {
        e.preventDefault();
        const ok = $$(".field", signupForm).map(validateField).every(Boolean);
        if (!ok) return;
        const payload = {
          name: signupForm.name.value.trim(),
          phone: signupForm.phone.value.trim(),
          email: signupForm.email.value.trim(),
          password: signupForm.password ? signupForm.password.value : ""
        };

        try {
          const res = await fetch("/api/auth/signup", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            toast(data.error || "Unable to create account");
            return;
          }
          Account.save({ ...data.user, city: "Thoothukudi", pin: "628002", tier: "Patron Member" });
          signupForm.reset();
          closeAuthModal();
          if (body.dataset.page !== "checkout") openProfileModal("info");
          toast(`Account created. Welcome, ${data.user.name.split(" ")[0]}`);
        } catch (_) {
          toast("Unable to connect to server");
        }
      });
    }

    const profForm = $("[data-profile-form]");
    if (profForm) {
      profForm.addEventListener("submit", e => {
        e.preventDefault();
        const ok = $$(".field", profForm).map(validateField).every(Boolean);
        if (!ok || !Account.user) return;
        Account.save({
          ...Account.user,
          name: profForm.name.value.trim(),
          phone: profForm.phone.value.trim(),
          email: profForm.email.value.trim(),
          address: profForm.address.value.trim(),
          city: profForm.city.value.trim(),
          pin: profForm.pin.value.trim()
        });
        renderProfile();
        toast("Profile details saved");
      });
    }

    const coForm = $("[data-checkout-form]");
    if (coForm) {
      $$(".field", coForm).forEach(f => {
        const i = $("input, select, textarea", f);
        if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
        if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
      });
      coForm.addEventListener("submit", e => {
        e.preventDefault();
        const ok = $$(".field", coForm).map(validateField).every(Boolean);
        if (!ok) { const first = $(".has-error input", coForm); if (first) first.focus(); return; }
        const data = Object.fromEntries(new FormData(coForm).entries());
        const orderId = "PCN-" + Math.floor(100000 + Math.random() * 900000);
        const totals = updateCheckoutTotals();
        const finalTotal = Math.max(0, totals.sum - totals.discount);
        const lines = checkoutItems.map((it, k) => {
          const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0 };
          return `${k + 1}. ${p.name} (${p.brand}), Size: ${it.size}, Qty: ${it.qty} . ${fmtPrice((p.price || 0) * it.qty)}`;
        });
        const waMsg = `Hello ${SITE.name}, my order ${orderId} has been placed.\n\nItems:\n${lines.join("\n")}${totals.coupon ? `\nCoupon: ${totals.coupon} (-${fmtPrice(totals.discount)})` : ""}\nTotal: ${fmtPrice(finalTotal)}\nPayment: ${data.payment}\n\nDelivery to:\n${data.name}\n${data.phone}\n${data.address}, ${data.city} ${data.pin}`;
        try {
          const orders = JSON.parse(localStorage.getItem("pcn-orders") || "[]");
          orders.push({ orderId, status: "Confirmed", items: checkoutItems, total: finalTotal, discount: totals.discount, coupon: totals.coupon, customer: data, at: new Date().toISOString() });
          localStorage.setItem("pcn-orders", JSON.stringify(orders.slice(-20)));
        } catch (err) {}
        if (checkoutFromCart) Cart.clear();
        activeCouponCode = "";
        const m = $("#checkoutModal");
        $("[data-co-form-wrap]", m).hidden = true;
        $("[data-co-aside]", m).hidden = true;
        const done = $("[data-co-done]", m);
        done.hidden = false;
        $("[data-co-order-id]", m).textContent = `Order #${orderId}`;
        $("[data-co-done-name]", m).textContent = data.name.split(" ")[0];
        $("[data-co-wa]", m).setAttribute("href", waLink(waMsg));
        coForm.reset();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      if ($("#cartDrawer").classList.contains("is-open") || $("#wishlistDrawer").classList.contains("is-open")) closeDrawers();
      if ($("#quickView").classList.contains("is-open")) closeQuickView();
      if ($("#checkoutModal").classList.contains("is-open")) closeCheckout();
      if ($("#authModal").classList.contains("is-open")) closeAuthModal();
      if ($("#profileModal").classList.contains("is-open")) closeProfileModal();
      if (body.classList.contains("menu-open")) $(".menu-toggle").click();
    });
    window.addEventListener("storage", e => {
      if (e.key === Cart.key) { Cart.load(); Cart.render(); }
      if (e.key === Wishlist.key) { Wishlist.load(); Wishlist.render(); }
      if (e.key === Account.key) { Account.load(); Account.syncHeader(); }
    });
  }

  /* ------------------------------------------------------------------
     Quick view
     ------------------------------------------------------------------ */
  let lastFocus = null;
  function openQuickView(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    Recent.add(id);
    const m = $("#quickView");
    lastFocus = document.activeElement;
    $("[data-qv-img]", m).src = p.image;
    $("[data-qv-img]", m).alt = p.name;
    $("[data-qv-brand]", m).textContent = `${p.brand} . ${(CATEGORIES.find(c => c.id === p.category) || {}).label || ""}`;
    $("[data-qv-name]", m).textContent = p.name;
    $("[data-qv-price]", m).textContent = fmtPrice(p.price);
    $("[data-qv-summary]", m).textContent = p.summary;
    $("[data-qv-specs]", m).innerHTML = Object.entries(p.specs || {}).map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join("");
    const sizes = p.sizes || ["Standard"];
    let chosen = sizes[0];
    const sWrap = $("[data-qv-sizes]", m);
    sWrap.innerHTML = sizes.map((s, k) => `<button type="button" class="size-opt${k === 0 ? " is-active" : ""}" data-size="${s}">${s}</button>`).join("");
    sWrap.onclick = e => {
      const b = e.target.closest(".size-opt"); if (!b) return;
      $$(".size-opt", sWrap).forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active"); chosen = b.dataset.size;
    };
    const wishBtn = $("[data-qv-wish]", m);
    const syncWish = () => {
      const inW = Wishlist.has(p.id);
      wishBtn.textContent = inW ? "Saved in Wishlist" : "Add to Wishlist";
    };
    syncWish();
    wishBtn.onclick = () => { Wishlist.toggle(p.id); syncWish(); };
    $("[data-qv-add]", m).onclick = () => { Cart.add(p.id, chosen); closeQuickView(); };
    $("[data-qv-buy]", m).onclick = () => { openCheckout([{ id: p.id, size: chosen, qty: 1 }]); };
    m.classList.add("is-open"); m.setAttribute("aria-hidden", "false"); body.classList.add("is-locked");
    setTimeout(() => $(".modal-close", m).focus(), 50);
  }
  function closeQuickView() {
    const m = $("#quickView");
    m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true"); body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }
  function quickViewEvents() {
    $$("[data-close-modal]").forEach(b => b.addEventListener("click", closeQuickView));
  }

  /* ------------------------------------------------------------------
     Product cards
     ------------------------------------------------------------------ */
  function productCard(p, k) {
    const cat = CATEGORIES.find(c => c.id === p.category) || {};
    const wished = Wishlist.has(p.id);
    return `<article class="product reveal" data-delay="${(k % 3) + 1}" data-cat="${p.category}" data-brand="${p.brand}" data-name="${p.name.toLowerCase()} ${p.brand.toLowerCase()} ${cat.label ? cat.label.toLowerCase() : ""}">
      <div class="product-media" data-quickview="${p.id}" data-cursor="view" role="button" tabindex="0" aria-label="View details for ${p.name}">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="wishlist-btn${wished ? " is-active" : ""}" type="button" data-wishlist="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${wished}">${ICON.heart}</button>
        <img src="${p.image}" alt="${p.name} by ${p.brand}" loading="lazy" decoding="async">
        <div class="product-actions">
          <button type="button" data-add="${p.id}">Add to Cart</button>
          <button type="button" class="buy-btn" data-buy="${p.id}">Buy Now</button>
        </div>
      </div>
      <div class="product-info">
        <div><h3 data-quickview="${p.id}">${p.name}</h3><p>${p.brand} . ${cat.label || ""}</p></div>
        <span class="price">${fmtPrice(p.price)}</span>
      </div>
    </article>`;
  }
  window.productCard = productCard;

  function featuredProducts() {
    const wrap = $("[data-featured]");
    if (!wrap) return;
    const list = PRODUCTS.filter(p => p.featured).sort((a, b) => a.featured - b.featured).slice(0, Number(wrap.dataset.featured) || 6);
    wrap.innerHTML = list.map(productCard).join("");
  }

  /* Navbar live search */
  function homeSearch() {
    const sheet = $("#navSearch");
    const form = $("[data-home-search]", sheet || document);
    if (!sheet || !form) return;
    const input = $("[data-home-search-input]", form);
    const clearBtn = $("[data-home-search-clear]", form);
    const panel = $("[data-home-search-panel]", form);
    const trigger = $("[data-open-search]");
    const trending = ["Mattress", "Sofa", "Almirah", "Bed", "Pillow", "Dining", "Luggage"];

    const open = () => {
      closeDrawers();
      closeAuthModal();
      closeProfileModal();
      sheet.classList.add("is-open");
      sheet.setAttribute("aria-hidden", "false");
      if (trigger) trigger.setAttribute("aria-expanded", "true");
      $("#siteHeader").classList.remove("is-hidden");
      render();
      setTimeout(() => input.focus(), 40);
    };
    const close = () => {
      sheet.classList.remove("is-open");
      sheet.setAttribute("aria-hidden", "true");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    };
    const render = () => {
      const q = input.value.trim();
      clearBtn.hidden = !q;
      if (!q) {
        panel.innerHTML = `<div class="hs-label">Popular Searches</div><div class="hs-chips">${
          trending.map(t => `<button type="button" class="hs-chip" data-hs-term="${t}">${t}</button>`).join("")
        }</div>`;
        panel.hidden = false;
        return;
      }
      const ql = q.toLowerCase();
      const matches = PRODUCTS.filter(p => {
        const cat = CATEGORIES.find(c => c.id === p.category);
        const hay = `${p.name} ${p.brand} ${p.category} ${cat ? cat.label : ""} ${p.summary} ${Object.values(p.specs || {}).join(" ")}`.toLowerCase();
        return hay.includes(ql);
      });
      if (!matches.length) {
        panel.innerHTML = `<div class="hs-empty">No pieces matched "${q}". Try searching for Sleepwell, Sofa, Bed or Almirah.</div>`;
      } else {
        const top = matches.slice(0, 6);
        panel.innerHTML = `<div class="hs-label">${matches.length} ${matches.length === 1 ? "Match" : "Matches"}</div>` +
          top.map(p => `<div class="hs-item">
            <img src="${p.image}" alt="${p.name}" data-quickview="${p.id}" loading="lazy" decoding="async">
            <div class="hs-item-info" data-quickview="${p.id}">
              <strong>${p.name}</strong>
              <small>${p.brand}</small>
            </div>
            <div class="hs-item-right">
              <span class="hs-price">${fmtPrice(p.price)}</span>
              <button type="button" class="hs-buy" data-buy="${p.id}">Buy</button>
            </div>
          </div>`).join("") +
          `<a class="hs-all" href="collections.html?q=${encodeURIComponent(q)}">View all ${matches.length} results in Collections <span>&rarr;</span></a>`;
      }
      panel.hidden = false;
    };

    let deb;
    document.addEventListener("click", e => {
      if (e.target.closest("[data-open-search]")) {
        if (sheet.classList.contains("is-open")) close(); else open();
        return;
      }
      if (e.target.closest("[data-close-search]")) { close(); return; }
    });
    input.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(render, 90); });
    clearBtn.addEventListener("click", () => { input.value = ""; input.focus(); render(); });
    panel.addEventListener("click", e => {
      const chip = e.target.closest("[data-hs-term]");
      if (chip) { input.value = chip.dataset.hsTerm; input.focus(); render(); return; }
      if (e.target.closest("[data-quickview]")) close();
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const q = input.value.trim();
      location.href = q ? `collections.html?q=${encodeURIComponent(q)}` : "collections.html";
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && sheet.classList.contains("is-open")) close();
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName))) {
        e.preventDefault();
        open();
      }
    });
  }

  /* Collections page */
  function collectionsPage() {
    const grid = $("[data-products]");
    if (!grid) return;
    const params = new URLSearchParams(location.search);
    let state = { cat: params.get("cat") || "all", brand: params.get("brand") || "all", q: (params.get("q") || "").trim(), sort: "featured" };
    const chips = $("[data-cat-chips]");
    chips.innerHTML = [`<button class="chip" type="button" data-cat="all">All</button>`]
      .concat(CATEGORIES.map(c => `<button class="chip" type="button" data-cat="${c.id}">${c.label}</button>`)).join("");

    const draw = () => {
      let list = PRODUCTS.slice();
      if (state.cat !== "all") list = list.filter(p => p.category === state.cat);
      if (state.brand !== "all") list = list.filter(p => p.brand === state.brand);
      if (state.q) {
        const q = state.q.toLowerCase();
        list = list.filter(p => (p.name + " " + p.brand + " " + p.summary + " " + p.category).toLowerCase().includes(q));
      }
      if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
      else if (state.sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));
      else if (state.sort === "price-asc") list.sort((a, b) => (a.price || 0) - (b.price || 0));
      else if (state.sort === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));
      else list.sort((a, b) => (a.featured || 99) - (b.featured || 99));
      grid.innerHTML = list.length ? list.map(productCard).join("") :
        `<div class="no-results"><p class="serif">Nothing matches that search yet.</p><p class="muted mt-1">Our showroom holds far more than we can show online. Ask us directly.</p><a class="btn mt-3" href="${waLink("Hello, I am looking for a specific product. Can you help?")}" target="_blank" rel="noopener">Ask on WhatsApp ${ICON.arrow}</a></div>`;
      $$(".chip", chips).forEach(c => c.classList.toggle("is-active", c.dataset.cat === state.cat));
      Cart.render();
      Wishlist.render();
      requestAnimationFrame(() => $$(".product.reveal", grid).forEach((el, k) => setTimeout(() => el.classList.add("is-in"), 40 * k)));
      const title = $("[data-cat-title]");
      if (title) {
        const c = CATEGORIES.find(x => x.id === state.cat);
        title.innerHTML = c ? `${c.label.replace(" and ", " <em>and</em> ")}` : "The full <em>collection</em>";
      }
    };
    chips.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      state.cat = c.dataset.cat;
      const u = new URL(location.href);
      if (state.cat === "all") u.searchParams.delete("cat"); else u.searchParams.set("cat", state.cat);
      history.replaceState(null, "", u);
      draw();
    });
    const brandSel = $("[data-brand-select]");
    if (brandSel) { brandSel.value = state.brand; brandSel.addEventListener("change", () => { state.brand = brandSel.value; draw(); }); }
    $("[data-sort]").addEventListener("change", e => { state.sort = e.target.value; draw(); });
    let deb;
    const searchEl = $("[data-search]");
    if (searchEl) {
      if (state.q) searchEl.value = state.q;
      searchEl.addEventListener("input", e => { clearTimeout(deb); deb = setTimeout(() => { state.q = e.target.value.trim(); draw(); }, 180); });
    }
    draw();
    grid.addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-media")) { e.preventDefault(); openQuickView(e.target.dataset.quickview); }
    });
  }

  /* ------------------------------------------------------------------
     Sleep finder
     ------------------------------------------------------------------ */
  function sleepFinder() {
    const root = $("[data-finder]");
    if (!root) return;
    const steps = $$(".finder-step", root);
    const prog = $(".finder-progress", root);
    const back = $("[data-finder-back]", root);
    const next = $("[data-finder-next]", root);
    const answers = {};
    let i = 0;
    prog.innerHTML = steps.map(() => "<i></i>").join("");
    const bars = $$("i", prog);
    const asideImgs = $$(".finder-aside img");

    const show = (n, scroll = true) => {
      steps[i].classList.remove("is-active");
      i = n;
      steps[i].classList.add("is-active");
      bars.forEach((b, k) => b.classList.toggle("is-done", k < i || (k === i && steps[i].dataset.result !== undefined)));
      back.disabled = i === 0 || steps[i].dataset.result !== undefined;
      const isResult = steps[i].dataset.result !== undefined;
      next.style.display = isResult ? "none" : "";
      next.disabled = !isResult && !answers[steps[i].dataset.q];
      next.innerHTML = i === steps.length - 2 ? `See my match ${ICON.arrow}` : `Continue ${ICON.arrow}`;
      asideImgs.forEach((im, k) => (im.style.opacity = k === Math.min(i, asideImgs.length - 1) ? ".75" : "0"));
      if (isResult) renderResult();
      if (scroll) root.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    };

    root.addEventListener("click", e => {
      const o = e.target.closest(".option"); if (!o) return;
      const step = o.closest(".finder-step");
      $$(".option", step).forEach(x => { x.classList.remove("is-selected"); x.setAttribute("aria-pressed", "false"); });
      o.classList.add("is-selected"); o.setAttribute("aria-pressed", "true");
      answers[step.dataset.q] = o.dataset.v;
      next.disabled = false;
      setTimeout(() => { if (steps[i] === step && i < steps.length - 1) show(i + 1); }, 420);
    });
    next.addEventListener("click", () => { if (i < steps.length - 1) show(i + 1); });
    back.addEventListener("click", () => { if (i > 0) show(i - 1); });
    $("[data-finder-restart]", root).addEventListener("click", () => {
      Object.keys(answers).forEach(k => delete answers[k]);
      $$(".option", root).forEach(x => x.classList.remove("is-selected"));
      show(0);
    });

    function score(p) {
      let s = 50;
      const pos = answers.position, feel = answers.feel, share = answers.share, need = answers.need;
      if (feel === "soft") s += p.firmness === "soft" ? 22 : p.firmness === "medium" ? 8 : -8;
      if (feel === "medium") s += p.firmness === "medium" ? 22 : 6;
      if (feel === "firm") s += p.firmness === "firm" ? 22 : p.firmness === "medium" ? 6 : -10;
      if (feel === "unsure") s += p.firmness === "medium" ? 14 : 6;
      if (pos === "side") s += p.firmness === "soft" ? 12 : p.firmness === "medium" ? 8 : 0;
      if (pos === "back") s += p.firmness === "firm" ? 12 : p.firmness === "medium" ? 8 : 2;
      if (pos === "stomach") s += p.firmness === "firm" ? 12 : p.firmness === "medium" ? 5 : -6;
      if (pos === "combo") s += p.type === "spring" ? 10 : p.id === "dignity-duo" ? 12 : 4;
      if (share !== "alone") s += p.id === "nexa-pocket-spring" ? 14 : p.type === "foam" ? 6 : 0;
      if (need === "back") s += ["ortho-pro-spring", "spinekare"].includes(p.id) ? 16 : 0;
      if (need === "cool") s += p.type === "spring" ? 10 : p.id === "starlite-profiled" ? 12 : 0;
      if (need === "motion") s += p.id === "nexa-pocket-spring" ? 14 : p.id === "impressions-memory" ? 12 : 0;
      if (need === "value") s += ["starlite-profiled", "dignity-duo"].includes(p.id) ? 16 : 0;
      return clamp(Math.round(s), 40, 98);
    }
    function renderResult() {
      const out = $("[data-finder-results]", root);
      const list = PRODUCTS.filter(p => p.category === "mattresses").map(p => ({ p, s: score(p) })).sort((a, b) => b.s - a.s).slice(0, 3);
      const size = answers.size || "Queen";
      out.innerHTML = list.map(({ p, s }, k) => {
        const chosenSize = p.sizes.includes(size) ? size : p.sizes[0];
        return `
        <div class="result-card">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <span class="match">${k === 0 ? "Your closest match" : "Also suited to you"} . ${s}% match . ${fmtPrice(p.price)}</span>
            <h3>Sleepwell ${p.name}</h3>
            <p>${p.summary}</p>
            <div class="meter"><i style="--w:${s / 100}"></i></div>
            <div class="option-row">
              <button class="btn sm light" type="button" data-add="${p.id}" data-size="${chosenSize}">Add to Cart</button>
              <button class="btn sm brass" type="button" data-buy="${p.id}" data-size="${chosenSize}">Buy Now</button>
              <button class="btn sm light" type="button" data-wishlist="${p.id}">Wishlist</button>
            </div>
          </div>
        </div>`;
      }).join("");
      requestAnimationFrame(() => setTimeout(() => $$(".meter i", out).forEach(m => (m.style.transform = `scaleX(${m.style.getPropertyValue("--w")})`)), 200));
      const summary = `Hello ${SITE.name}, I used the Sleep Finder on your website. My preferences: sleeping position ${answers.position}, feel ${answers.feel}, sharing ${answers.share}, priority ${answers.need}, size ${size}. Suggested: ${list.map(x => x.p.name).join(", ")}. I would like to try these at the showroom.`;
      $("[data-finder-wa]", root).setAttribute("href", waLink(summary));
      Cart.render();
      Wishlist.render();
    }
    show(0, false);
  }

  /* ------------------------------------------------------------------
     Forms
     ------------------------------------------------------------------ */
  function validateField(f) {
    const input = $("input, select, textarea", f);
    if (!input) return true;
    let msg = "";
    const v = input.value.trim();
    if (input.required && !v) msg = "This field is required.";
    else if (input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Please enter a valid email address.";
    else if (input.type === "tel" && v && !/^[+]?[\d\s-]{10,15}$/.test(v)) msg = "Please enter a valid phone number.";
    else if (input.type === "date" && v) {
      const d = new Date(v + "T00:00:00"); const t = new Date(); t.setHours(0, 0, 0, 0);
      if (d < t) msg = "Please choose a date from today onwards.";
    }
    f.classList.toggle("has-error", !!msg);
    const err = $(".error", f); if (err) err.textContent = msg;
    return !msg;
  }

  function forms() {
    /* Tabs */
    const tabs = $$("[data-tab]");
    const activate = id => {
      tabs.forEach(t => { const on = t.dataset.tab === id; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on); });
      $$(".form-panel").forEach(p => p.classList.toggle("is-active", p.id === "panel-" + id));
      $$(".form-success").forEach(s => s.classList.remove("is-visible"));
    };
    tabs.forEach(t => t.addEventListener("click", () => activate(t.dataset.tab)));
    const qp = new URLSearchParams(location.search).get("tab");
    if (qp && tabs.some(t => t.dataset.tab === qp)) activate(qp);

    $$("input[type=date]").forEach(d => (d.min = new Date().toISOString().split("T")[0]));

    $$("form[data-form]").forEach(form => {
      $$(".field", form).forEach(f => {
        const i = $("input, select, textarea", f);
        if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
        if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
      });
      form.addEventListener("submit", e => {
        e.preventDefault();
        const ok = $$(".field", form).map(validateField).every(Boolean);
        const consent = $("input[name=consent]", form);
        if (consent && !consent.checked) { toast("Please agree to be contacted so we can respond."); return; }
        if (!ok) { const first = $(".has-error input, .has-error select, .has-error textarea", form); if (first) first.focus(); return; }
        const data = Object.fromEntries(new FormData(form).entries());
        const type = form.dataset.form;
        let msg;
        if (type === "visit") {
          msg = `Hello ${SITE.name}, I would like to book a showroom visit.\n\nName: ${data.name}\nPhone: ${data.phone}\nPreferred date: ${data.date}\nPreferred time: ${data.time}\nInterested in: ${data.interest}\nGuests: ${data.guests || "1"}\n${data.notes ? "Notes: " + data.notes : ""}`;
        } else {
          msg = `Hello ${SITE.name},\n\nName: ${data.name}\nPhone: ${data.phone}\n${data.email ? "Email: " + data.email + "\n" : ""}Topic: ${data.topic}\n\n${data.message}`;
        }
        try {
          const log = JSON.parse(localStorage.getItem("pcn-submissions") || "[]");
          log.push({ type, data, at: new Date().toISOString() });
          localStorage.setItem("pcn-submissions", JSON.stringify(log.slice(-20)));
        } catch (err) {}
        const success = $(`[data-success="${type}"]`);
        form.closest(".form-panel").classList.remove("is-active");
        if (success) {
          $("[data-success-wa]", success).setAttribute("href", waLink(msg.trim()));
          $("[data-success-name]", success).textContent = data.name.split(" ")[0];
          success.classList.add("is-visible");
          success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
        form.reset();
      });
    });
    $$("[data-form-reset]").forEach(b => b.addEventListener("click", () => {
      const s = b.closest(".form-success"); s.classList.remove("is-visible");
      const p = $("#panel-" + s.dataset.success); if (p) p.classList.add("is-active");
    }));

    /* Newsletter */
    $$("[data-newsletter]").forEach(f => f.addEventListener("submit", e => {
      e.preventDefault();
      const i = $("input", f), note = f.parentElement.querySelector(".form-note");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim())) { note.textContent = "Please enter a valid email address."; return; }
      try { const l = JSON.parse(localStorage.getItem("pcn-newsletter") || "[]"); l.push(i.value.trim()); localStorage.setItem("pcn-newsletter", JSON.stringify(l)); } catch (err) {}
      note.textContent = "Thank you. You are on the list.";
      i.value = "";
    }));
  }

  /* ------------------------------------------------------------------
     FAQ, gallery filters, cursor, magnetic
     ------------------------------------------------------------------ */
  function faq() {
    $$(".faq-q").forEach(q => q.addEventListener("click", () => {
      const it = q.closest(".faq-item");
      const open = !it.classList.contains("is-open");
      $$(".faq-item.is-open", it.parentElement).forEach(x => { x.classList.remove("is-open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); });
      it.classList.toggle("is-open", open);
      q.setAttribute("aria-expanded", open);
    }));
  }

  function galleryFilter() {
    const bar = $("[data-gallery-filter]");
    if (!bar) return;
    const items = $$("[data-gallery] [data-cat]");
    bar.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      $$(".chip", bar).forEach(x => x.classList.toggle("is-active", x === c));
      const f = c.dataset.filter;
      items.forEach(it => {
        const show = f === "all" || it.dataset.cat === f;
        it.style.display = show ? "" : "none";
        if (show) { it.classList.remove("is-in"); requestAnimationFrame(() => it.classList.add("is-in")); }
      });
    });
  }

  function cursor() {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    if (!dot || isTouch || reduceMotion) return;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, rafId = 0;
    const loop = () => {
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      if (Math.abs(x - rx) > 0.25 || Math.abs(y - ry) > 0.25) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };
    window.addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!rafId) rafId = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseover", e => {
      const v = e.target.closest("[data-cursor='view'], [data-lightbox]");
      const h = e.target.closest("a, button, .option, .chip, input, select, textarea, [role=button]");
      ring.classList.toggle("is-view", !!v);
      ring.classList.toggle("is-hover", !v && !!h);
      $("span", ring).textContent = v && v.hasAttribute("data-lightbox") ? "Open" : "View";
    });
    document.addEventListener("mouseleave", () => { dot.style.opacity = 0; ring.style.opacity = 0; });
    document.addEventListener("mouseenter", () => { dot.style.opacity = 1; ring.style.opacity = 1; });
  }

  function magnetic() {
    if (isTouch || reduceMotion) return;
    $$("[data-magnetic]").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${mx * 0.25}px, ${my * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
      el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1), color .6s, border-color .6s";
    });
  }

  function timelineLine() {
    const tl = $(".timeline");
    if (!tl) return;
    const line = $(".timeline-line", tl);
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const p = clamp((window.innerHeight * 0.6 - r.top) / r.height, 0, 1);
      line.style.height = (p * 100).toFixed(2) + "%";
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Interactive Thermal Receipt Printer (physics port of ReceiptPrinter)
     ------------------------------------------------------------------ */
  function createReceiptPrinter(host, opts) {
    if (!host) return null;
    const SLOT_Y = 64;
    const LINE = 15;
    const FEED_RATE = 34;
    const LINE_PAUSE = 0.055;
    const LINE_JITTER = 0.05;
    const STEP = 1 / 120;
    const GRAVITY = 2600;
    const DAMPING = 0.996;
    const MAX_PULL = 18;
    const TEAR_DRAG = 72;
    const TEAR_SPEED = 900;
    const GLIDE = 0.35;
    const REST_EPSILON = 0.02;
    const TOOTH = 8;
    const BARS = [
      2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1,
      3, 1, 1, 2, 2, 1, 1, 3, 1, 2
    ];

    const edge = side =>
      `conic-gradient(from ${side === "bottom" ? "-45deg at 50% 100%" : "135deg at 50% 0"}, #0000, #000 1deg 89deg, #0000 90deg) 50% ${side === "bottom" ? "100%" : "0"} / ${TOOTH}px ${TOOTH / 2}px repeat-x`;
    const FILL = `linear-gradient(#000 0 0) 0 ${TOOTH / 2}px / 100% calc(100% - ${TOOTH}px) no-repeat`;
    const MASK_RESTING = `${edge("bottom")}, linear-gradient(#000 0 0) 0 0 / 100% calc(100% - ${TOOTH / 2}px) no-repeat`;
    const MASK_TORN = `${edge("top")}, ${edge("bottom")}, ${FILL}`;

    const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const damp = (d, max) => max * (1 - Math.exp(-d / max));
    const turn = (px, py, a) => { const c = Math.cos(a), sn = Math.sin(a); return [px * c - py * sn, px * sn + py * c]; };
    const haptic = (ms = 10) => { if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(ms); };

    const merchant = opts.merchant || SITE.name;
    const order = opts.order || "#PCN-1947";
    const date = opts.date || new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const items = opts.items || [];
    const subtotal = opts.subtotal != null ? opts.subtotal : items.reduce((s, it) => s + it.quantity * it.price, 0);
    const discount = opts.discount || 0;
    const coupon = opts.coupon || "";
    const total = opts.total != null ? opts.total : Math.max(0, subtotal - discount);
    const payment = opts.payment || "Showroom Order";
    const autoPrint = opts.autoPrint !== false;

    const money = n => Number(n || 0).toLocaleString("en-IN");
    const dashes = "- ".repeat(26);
    const itemsHtml = items.map(it =>
      `<p class="rp-row"><span class="rp-row-name">${it.quantity} x ${esc(it.name)}</span><span class="rp-num">${money(it.quantity * it.price)}</span></p>`
    ).join("");
    const barsHtml = BARS.map((w, i) =>
      `<span class="rp-bar${i % 2 ? " is-gap" : ""}" style="width:${w}px"></span>`
    ).join("");

    host.innerHTML = `
      <div class="rp-card" data-rp-card>
        <div class="rp-clip" data-rp-clip>
          <div class="rp-paper" data-rp-paper role="document" tabindex="0" aria-label="Receipt from ${esc(merchant)}, order ${esc(order)}">
            <span class="rp-perf" data-rp-perf aria-hidden="true"></span>
            <div class="rp-body">
              <p class="rp-merchant">${esc(merchant)}</p>
              <p class="rp-subline">274, WGC Road . Thoothukudi</p>
              <p class="rp-subline">${esc(date)}</p>
              <p class="rp-subline">Order ${esc(order)}</p>
              <p class="rp-dash" aria-hidden="true">${dashes}</p>
              ${itemsHtml}
              <p class="rp-dash" aria-hidden="true">${dashes}</p>
              <p class="rp-row rp-muted"><span>Subtotal</span><span class="rp-num">&#8377;${money(subtotal)}</span></p>
              ${discount > 0 ? `<p class="rp-row rp-muted"><span>Coupon (${esc(coupon)})</span><span class="rp-num">-&#8377;${money(discount)}</span></p>` : ""}
              <p class="rp-row rp-muted"><span>Delivery</span><span>Complimentary</span></p>
              <p class="rp-row rp-muted"><span>Payment</span><span class="rp-row-name" style="max-width:130px;text-align:right">${esc(payment)}</span></p>
              <p class="rp-total"><span>Total</span><span class="rp-num">&#8377;${money(total)}</span></p>
              <div class="rp-barcode" aria-hidden="true">${barsHtml}</div>
              <p class="rp-thanks">Thank you . Est. 1947</p>
            </div>
          </div>
        </div>
        <div class="rp-housing" data-rp-housing>
          <div class="rp-housing-bar">
            <span class="rp-housing-name">${esc(merchant)}</span>
            <span class="rp-housing-status" data-rp-status aria-live="polite">Ready</span>
          </div>
          <div class="rp-slot" aria-hidden="true"></div>
        </div>
        <button type="button" class="rp-tear-kbd" data-rp-tear-kbd hidden>Tear off receipt</button>
        <div class="rp-footer-cta" data-rp-cta>
          <button type="button" class="rp-reprint-btn" data-rp-print>Print receipt</button>
        </div>
      </div>`;

    const card = $("[data-rp-card]", host);
    const clip = $("[data-rp-clip]", host);
    const paper = $("[data-rp-paper]", host);
    const perf = $("[data-rp-perf]", host);
    const printer = $("[data-rp-housing]", host);
    const statusEl = $("[data-rp-status]", host);
    const tearKbd = $("[data-rp-tear-kbd]", host);
    const ctaWrap = $("[data-rp-cta]", host);
    const printBtn = $("[data-rp-print]", host);

    const s = {
      phase: "idle",
      torn: false,
      width: 0,
      height: 0,
      slotX: 0,
      cx: 0, cy: 0, pcx: 0, pcy: 0,
      angle: 0, spin: 0,
      hx: 0, hy: 0, hingeX: 0, hingeY: 0,
      hidden: 0, feedTarget: 0, pause: 0,
      pointerId: -1,
      grabX: 0, grabY: 0, startX: 0, startY: 0,
      samples: [],
      raf: 0, last: 0, carry: 0,
      visible: true,
      reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };

    const syncUI = () => {
      const mask = s.torn ? MASK_TORN : MASK_RESTING;
      paper.style.mask = mask;
      paper.style.webkitMask = mask;
      clip.classList.toggle("is-torn", s.torn);
      perf.hidden = s.torn;
      paper.classList.toggle("is-hanging", s.phase === "hanging");
      paper.classList.toggle("is-held", s.phase === "held");
      paper.classList.toggle("is-gone", s.phase === "idle" && s.torn);
      tearKbd.hidden = s.phase !== "hanging";
      ctaWrap.classList.toggle("is-hidden", s.phase !== "idle");
      printBtn.disabled = s.phase !== "idle";
      printBtn.tabIndex = s.phase === "idle" ? 0 : -1;
      printBtn.textContent = s.torn ? "Print another" : "Print receipt";
      statusEl.textContent = s.phase === "printing"
        ? "Printing..."
        : s.phase === "hanging"
          ? "Pull down to tear"
          : "Ready";
    };

    const setPhase = next => { s.phase = next; syncUI(); };

    const draw = () => {
      const [ox, oy] = turn(s.width / 2, s.height / 2, s.angle);
      const left = s.slotX - s.width / 2;
      const tx = s.cx - ox - left;
      const ty = s.cy - oy - SLOT_Y;
      paper.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) rotate(${s.angle.toFixed(4)}rad)`;
    };

    const hangAt = angle => {
      const [dx, dy] = turn(s.width / 2 - s.hingeX, s.height / 2 - s.hingeY, angle);
      return [s.hx + dx, s.hy + dy];
    };

    const placeAtSlot = pull => {
      s.hingeX = s.width / 2;
      s.hingeY = 0;
      s.hx = s.slotX;
      s.hy = SLOT_Y + pull;
      const [cx, cy] = hangAt(0);
      s.cx = cx; s.cy = cy; s.pcx = cx; s.pcy = cy; s.angle = 0;
    };

    const measure = () => {
      s.width = paper.offsetWidth || 264;
      s.height = paper.offsetHeight || 360;
      card.style.minHeight = Math.max(480, SLOT_Y + s.height + 44) + "px";
      s.slotX = card.clientWidth / 2;
    };

    const stepPrinting = dt => {
      if (s.pause > 0) s.pause -= dt;
      else if (s.feedTarget > 0) {
        s.feedTarget = Math.max(0, s.feedTarget - LINE);
        s.pause = LINE_PAUSE + Math.random() * LINE_JITTER;
      }
      s.hidden += (s.feedTarget - s.hidden) * Math.min(1, FEED_RATE * dt);
      if (Math.abs(s.hidden - s.feedTarget) < 0.05) s.hidden = s.feedTarget;
      placeAtSlot(-s.hidden);
      const buzz = s.pause > 0 ? 0 : Math.sin(performance.now() / 9) * 0.4;
      printer.style.transform = `translate3d(${buzz.toFixed(2)}px,0,0)`;
      if (s.hidden === 0 && s.feedTarget === 0) {
        printer.style.transform = "";
        setPhase("hanging");
        return 0;
      }
      return 1;
    };

    const stepPendulum = () => {
      const vx = (s.cx - s.pcx) * DAMPING;
      const vy = (s.cy - s.pcy) * DAMPING;
      s.pcx = s.cx; s.pcy = s.cy;
      s.cx += vx; s.cy += vy + GRAVITY * STEP * STEP;
      const rod = Math.hypot(s.width / 2 - s.hingeX, s.height / 2 - s.hingeY);
      const dx = s.cx - s.hx, dy = s.cy - s.hy;
      const dist = Math.hypot(dx, dy) || 1;
      s.cx = s.hx + (dx / dist) * rod;
      s.cy = s.hy + (dy / dist) * rod;
      const rest = Math.atan2(s.height / 2 - s.hingeY, s.width / 2 - s.hingeX);
      s.angle = Math.atan2(s.cy - s.hy, s.cx - s.hx) - rest;
      return Math.abs(vx) + Math.abs(vy);
    };

    const stepFalling = () => {
      let vx = (s.cx - s.pcx) * DAMPING;
      const vy = (s.cy - s.pcy) * DAMPING;
      vx += Math.sin(s.angle) * Math.max(vy, 0) * GLIDE * STEP * 10;
      s.pcx = s.cx; s.pcy = s.cy;
      s.cx += vx; s.cy += vy + GRAVITY * STEP * STEP;
      s.angle += s.spin * STEP;
      s.spin *= 0.995;
      const floor = (card.clientHeight || 480) + Math.hypot(s.width, s.height) / 2;
      return s.cy > floor ? 0 : 1;
    };

    const stepPhysics = elapsed => {
      let busy = 0;
      s.carry += elapsed;
      while (s.carry >= STEP) {
        s.carry -= STEP;
        if (s.phase === "falling") busy = stepFalling();
        else if (s.phase === "hanging" || s.phase === "held") busy = stepPendulum();
      }
      return busy;
    };

    const tick = now => {
      s.raf = 0;
      const elapsed = s.last ? Math.min((now - s.last) / 1000, 0.05) : STEP;
      s.last = now;
      const busy = s.phase === "printing" ? stepPrinting(elapsed) : stepPhysics(elapsed);
      draw();
      if (s.phase === "falling" && busy === 0) {
        setPhase("idle");
        s.last = 0;
        return;
      }
      const keep = s.phase === "printing" || s.phase === "falling" || s.pointerId >= 0 || busy > REST_EPSILON;
      if (keep && s.visible) s.raf = requestAnimationFrame(tick);
      else s.last = 0;
    };

    const wake = () => { if (!s.raf && s.visible) s.raf = requestAnimationFrame(tick); };

    const print = () => {
      measure();
      s.torn = false;
      if (s.reduceMotion) {
        placeAtSlot(0);
        draw();
        setPhase("hanging");
        return;
      }
      s.hidden = s.height;
      s.feedTarget = s.height;
      s.pause = 0.25;
      placeAtSlot(-s.hidden);
      draw();
      setPhase("printing");
      wake();
    };

    const tear = held => {
      s.torn = true;
      haptic(14);
      if (printer.animate) {
        printer.animate(
          [{ transform: "translate3d(0,1.5px,0)" }, { transform: "translate3d(0,0,0)" }],
          { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
      if (s.reduceMotion) { setPhase("idle"); return; }
      setPhase(held ? "held" : "falling");
      wake();
    };

    const localPoint = e => {
      const r = card.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const toSheet = (x, y) => {
      const [ox, oy] = turn(s.width / 2, s.height / 2, s.angle);
      return turn(x - (s.cx - ox), y - (s.cy - oy), -s.angle);
    };

    const dragAttached = (x, y) => {
      const pull = damp(Math.max(0, y - s.startY), MAX_PULL);
      s.hingeX = s.width / 2; s.hingeY = 0;
      s.hx = s.slotX; s.hy = SLOT_Y + pull;
      const reach = Math.max(s.grabY, 24);
      const angle = -Math.atan2(x - s.slotX - (s.grabX - s.width / 2), reach);
      const [cx, cy] = hangAt(angle * 0.7);
      s.pcx = s.cx; s.pcy = s.cy; s.cx = cx; s.cy = cy; s.angle = angle * 0.7;
    };

    const releaseVelocity = () => {
      const first = s.samples[0] || { t: 0, x: 0, y: 0 };
      const last = s.samples[s.samples.length - 1] || first;
      const dt = Math.max((last.t - first.t) / 1000, 0.016);
      return { vx: (last.x - first.x) / dt, vy: (last.y - first.y) / dt };
    };

    paper.addEventListener("pointerdown", e => {
      if (s.phase !== "hanging" || (e.pointerType === "mouse" && e.button !== 0)) return;
      const { x, y } = localPoint(e);
      paper.setPointerCapture(e.pointerId);
      s.pointerId = e.pointerId;
      s.startX = x; s.startY = y;
      const [gx, gy] = toSheet(x, y);
      s.grabX = gx; s.grabY = gy;
      s.samples = [{ t: e.timeStamp, x, y }];
      wake();
    });

    paper.addEventListener("pointermove", e => {
      if (s.pointerId !== e.pointerId) return;
      const { x, y } = localPoint(e);
      s.samples.push({ t: e.timeStamp, x, y });
      if (s.samples.length > 5) s.samples.shift();
      if (s.phase === "hanging") {
        if (y - s.startY > TEAR_DRAG) {
          s.hingeX = s.grabX; s.hingeY = s.grabY;
          s.hx = x; s.hy = y;
          tear(true);
        } else {
          dragAttached(x, y);
        }
      } else if (s.phase === "held") {
        s.hx = x; s.hy = y;
      }
      wake();
    });

    const onUp = e => {
      if (s.pointerId !== e.pointerId) return;
      s.pointerId = -1;
      const { vx, vy } = releaseVelocity();
      if (s.phase === "held") {
        const prevAngle = s.angle;
        stepPendulum();
        s.spin = (s.angle - prevAngle) / STEP + vx * 0.002;
        s.pcx = s.cx - vx * STEP * 0.6;
        s.pcy = s.cy - vy * STEP * 0.6;
        setPhase("falling");
      } else if (s.phase === "hanging" && vy > TEAR_SPEED) {
        s.pcx = s.cx - vx * STEP * 0.5;
        s.pcy = s.cy - vy * STEP * 0.5;
        s.spin = vx * 0.004;
        tear(false);
      } else if (s.phase === "hanging") {
        s.hy = SLOT_Y;
        s.pcx = s.cx; s.pcy = s.cy;
      }
      wake();
    };
    paper.addEventListener("pointerup", onUp);
    paper.addEventListener("pointercancel", onUp);
    paper.addEventListener("lostpointercapture", onUp);

    tearKbd.addEventListener("click", () => {
      if (s.phase === "hanging") { s.spin = 1.2; s.pcy = s.cy - 3; tear(false); }
    });
    printBtn.addEventListener("click", print);

    let printed = false;
    let onScreen = true;
    const syncVis = () => {
      s.visible = onScreen && !document.hidden;
      if (!s.visible) { cancelAnimationFrame(s.raf); s.raf = 0; s.last = 0; return; }
      if (autoPrint && !printed) { printed = true; print(); }
      wake();
    };
    const io = new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      syncVis();
    }, { threshold: 0.25 });
    io.observe(card);

    const onVis = () => syncVis();
    const onResize = () => {
      measure();
      if (s.phase === "hanging") { placeAtSlot(0); draw(); }
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);

    measure();
    placeAtSlot(-s.height);
    draw();
    syncUI();

    return {
      print,
      destroy() {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(s.raf);
      }
    };
  }

  /* ------------------------------------------------------------------
     Dedicated checkout page (checkout.html)
     ------------------------------------------------------------------ */
  function checkoutPage() {
    const root = $("[data-checkout-page]");
    if (!root) return;
    let payload = null;
    try { payload = JSON.parse(sessionStorage.getItem("pcn-checkout") || "null"); } catch (e) {}
    const buyParam = new URLSearchParams(location.search).get("buy");
    let items, fromCart;
    if (buyParam) {
      const bp = PRODUCTS.find(x => x.id === buyParam);
      items = bp ? [{ id: bp.id, size: (bp.sizes && bp.sizes[0]) || "Standard", qty: 1 }] : [];
      fromCart = false;
    } else if (payload && Array.isArray(payload.items) && payload.items.length) {
      items = payload.items;
      fromCart = !!payload.fromCart;
    } else {
      items = Cart.items.map(x => ({ ...x }));
      fromCart = true;
    }
    let couponCode = (payload && payload.coupon) || "";

    const workspace = $("[data-co-workspace]", root);
    const emptyEl = $("[data-co-empty]", root);
    const receiptEl = $("[data-co-receipt]", root);
    const itemsEl = $("[data-cp-items]", root);
    const couponInput = $("[data-cp-coupon-input]", root);
    const couponMsg = $("[data-cp-coupon-msg]", root);
    const chipsWrap = $("[data-cp-coupon-chips]", root);
    const submitBtn = $("[data-co-submit]", root);
    const submitText = $("[data-co-submit-text]", root);
    const receiptPrinterHost = $("[data-receipt-printer]", receiptEl);
    let activePrinter = null;

    const showConfirmation = orderObj => {
      workspace.hidden = true;
      emptyEl.hidden = true;
      receiptEl.hidden = false;
      setStep(3);
      const cust = orderObj.customer || {};
      const custName = cust.name || (Account.user && Account.user.name) || "Patron";
      const custPhone = cust.phone || (Account.user && Account.user.phone) || "";
      const custAddr = cust.address || "274, WGC Road, Thoothukudi 628002";
      const deliveryMode = cust.deliveryMode || "Home Delivery and Setup";
      const slot = cust.slot || "Afternoon (1:00 PM to 5:00 PM)";
      const paymentDetail = cust.payment || "Showroom Order";
      const subtotal = orderObj.subtotal != null ? orderObj.subtotal : orderObj.items.reduce((s, it) => {
        const p = PRODUCTS.find(x => x.id === it.id);
        return s + ((p && p.price) || 0) * it.qty;
      }, 0);
      const discount = orderObj.discount || 0;
      const total = orderObj.total != null ? orderObj.total : Math.max(0, subtotal - discount);

      $("[data-rec-id]", receiptEl).textContent = `Order #${orderObj.orderId}`;
      $("[data-rec-name]", receiptEl).textContent = custName.split(" ")[0];
      $("[data-rec-items]", receiptEl).innerHTML = orderObj.items.map(it => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0, image: "" };
        return `<div class="co-sum-item">
          <img src="${p.image}" alt="${p.name}">
          <div><h4>${p.name}</h4><div class="meta">${p.brand} . ${it.size} . Qty ${it.qty}</div></div>
          <div class="price">${fmtPrice((p.price || 0) * it.qty)}</div>
        </div>`;
      }).join("");
      $("[data-rec-sub]", receiptEl).textContent = fmtPrice(subtotal);
      const recDiscRow = $("[data-rec-disc-row]", receiptEl);
      if (discount > 0) {
        recDiscRow.hidden = false;
        $("[data-rec-disc]", receiptEl).textContent = "-" + fmtPrice(discount);
      } else {
        recDiscRow.hidden = true;
      }
      $("[data-rec-total]", receiptEl).textContent = fmtPrice(total);
      $("[data-rec-meta]", receiptEl).innerHTML = `
        <div><dt>Status</dt><dd>${orderObj.status || "Confirmed"}</dd></div>
        <div><dt>Payment</dt><dd>${paymentDetail}</dd></div>
        <div><dt>Customer</dt><dd>${custName}${custPhone ? "<br>" + custPhone : ""}</dd></div>
        <div><dt>Delivery</dt><dd>${deliveryMode}<br>${custAddr}</dd></div>
        <div><dt>Time Slot</dt><dd>${slot}</dd></div>`;

      const lines = orderObj.items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0 };
        return `${k + 1}. ${p.name} (${p.brand}), Size: ${it.size}, Qty: ${it.qty} . ${fmtPrice((p.price || 0) * it.qty)}`;
      });
      const waMsg = `Hello ${SITE.name}, my order #${orderObj.orderId} is confirmed.\n\nItems:\n${lines.join("\n")}${orderObj.coupon ? `\nCoupon: ${orderObj.coupon} (-${fmtPrice(discount)})` : ""}\nTotal: ${fmtPrice(total)}\nPayment: ${paymentDetail}\n\nCustomer:\n${custName}${custPhone ? " (" + custPhone + ")" : ""}\n${custAddr}\nPreferred slot: ${slot}`;
      $("[data-rec-wa]", receiptEl).setAttribute("href", waLink(waMsg));

      if (activePrinter) activePrinter.destroy();
      const dtStr = new Date(orderObj.at || Date.now()).toLocaleString("en-IN", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
      });
      const printerItems = orderObj.items.map(it => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, price: 0 };
        return { name: `${p.name} (${it.size})`, quantity: it.qty, price: p.price || 0 };
      });
      requestAnimationFrame(() => {
        activePrinter = createReceiptPrinter(receiptPrinterHost, {
          merchant: SITE.name,
          order: `#${orderObj.orderId}`,
          date: dtStr,
          items: printerItems,
          subtotal,
          discount,
          coupon: orderObj.coupon || "",
          total,
          payment: paymentDetail,
          autoPrint: true
        });
      });
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };

    const form = $("[data-co-page-form]", root);
    const sec1 = $('[data-co-section="1"]', form);
    const sec2 = $('[data-co-section="2"]', form);
    const deliveryStrip = $("[data-co-delivery-summary]", form);
    const deliveryStripText = $("[data-co-delivery-summary-text]", form);

    const setStep = step => {
      $$("[data-step-ind]").forEach(li => {
        const s = Number(li.dataset.stepInd);
        li.classList.toggle("is-active", s === step);
        li.classList.toggle("is-done", s < step);
      });
    };

    const validateStep1 = () => {
      const deliveryFields = $$('[data-co-section="1"] .field', form).filter(f => !f.hidden);
      const ok = deliveryFields.map(validateField).every(Boolean);
      if (!ok) {
        const first = $('[data-co-section="1"] .has-error input', form);
        if (first) first.focus();
      }
      return ok;
    };

    const goToStep = step => {
      if (step === 2) {
        if (!validateStep1()) return;
        const d = Object.fromEntries(new FormData(form).entries());
        const addr = d.deliveryMode.startsWith("Showroom Pickup")
          ? "Showroom Pickup (274, WGC Road)"
          : `${d.address}, ${d.city} ${d.pin}`;
        if (deliveryStripText) {
          deliveryStripText.textContent = `${d.name} (${d.phone}) . ${addr} . ${d.slot}`;
        }
        if (sec1) sec1.hidden = true;
        if (deliveryStrip) deliveryStrip.hidden = false;
        if (sec2) sec2.hidden = false;
        setStep(2);
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      } else if (step === 1) {
        if (sec1) sec1.hidden = false;
        if (deliveryStrip) deliveryStrip.hidden = true;
        if (sec2) sec2.hidden = true;
        setStep(1);
      }
    };

    const prefillBtn = $("[data-co-patron-btn]", root);
    const prefillLabel = $("[data-co-patron-label]", root);
    const prefillUser = () => {
      if (prefillBtn && prefillLabel) {
        prefillBtn.classList.toggle("is-signed", !!Account.user);
        prefillLabel.textContent = Account.user
          ? `Signed in as ${Account.user.name.split(" ")[0]}`
          : "Sign in to auto fill";
      }
      if (!Account.user || !form) return;
      if (!form.name.value) form.name.value = Account.user.name || "";
      if (!form.phone.value) form.phone.value = Account.user.phone || "";
      if (!form.email.value) form.email.value = Account.user.email || "";
      if (!form.address.value && Account.user.address) form.address.value = Account.user.address;
      if (Account.user.city) form.city.value = Account.user.city;
      if (Account.user.pin) form.pin.value = Account.user.pin;
    };

    const getPaymentMethod = () => {
      const checked = $("input[name=paymentMethod]:checked", form);
      return checked ? checked.value : "UPI";
    };

    const syncTotals = () => {
      if (!items.length) {
        workspace.hidden = true;
        emptyEl.hidden = false;
        return { sum: 0, discount: 0, total: 0, coupon: "" };
      }
      workspace.hidden = false;
      emptyEl.hidden = true;

      let sum = 0;
      let qtyTotal = 0;
      itemsEl.innerHTML = items.map((it, k) => {
        const p = PRODUCTS.find(x => x.id === it.id) || { name: it.id, brand: "", price: 0, image: "" };
        const line = (p.price || 0) * it.qty;
        sum += line;
        qtyTotal += it.qty;
        return `<div class="co-sum-item">
          <img src="${p.image}" alt="${p.name}" decoding="async">
          <div>
            <h4>${p.name}</h4>
            <div class="meta">${p.brand} . ${it.size}</div>
            <div class="co-item-controls">
              <div class="co-qty-pill">
                <button type="button" data-cp-qty="${k}" data-d="-1" aria-label="Decrease quantity">&minus;</button>
                <span>${it.qty}</span>
                <button type="button" data-cp-qty="${k}" data-d="1" aria-label="Increase quantity">+</button>
              </div>
              <button class="co-remove-text" type="button" data-cp-remove="${k}">Remove</button>
            </div>
          </div>
          <div class="price">${fmtPrice(line)}</div>
        </div>`;
      }).join("");

      const countPill = $("[data-cp-count]", root);
      if (countPill) countPill.textContent = `${qtyTotal} ${qtyTotal === 1 ? "item" : "items"}`;

      const res = calcCoupon(couponCode, sum);
      const disc = res.valid ? res.discount : 0;
      const total = Math.max(0, sum - disc);
      $("[data-cp-sub]", root).textContent = fmtPrice(sum);
      const discRow = $("[data-cp-disc-row]", root);
      if (res.valid) {
        discRow.hidden = false;
        $("[data-cp-disc]", root).textContent = "-" + fmtPrice(disc);
        couponMsg.textContent = res.msg;
      } else {
        discRow.hidden = true;
        couponMsg.textContent = couponCode ? res.msg : "";
      }
      $$("[data-cp-chip]", root).forEach(ch => ch.classList.toggle("is-applied", res.valid && ch.dataset.cpChip === res.code));
      $("[data-cp-total]", root).textContent = fmtPrice(total);

      const method = getPaymentMethod();
      submitText.textContent = method === "Pay on Delivery"
        ? `Confirm Order . ${fmtPrice(total)}`
        : `Pay ${fmtPrice(total)} via ${method}`;

      try {
        sessionStorage.setItem("pcn-checkout", JSON.stringify({ items, fromCart, coupon: couponCode }));
      } catch (e) {}
      return { sum, discount: disc, total, coupon: res.valid ? res.code : "" };
    };

    if (chipsWrap && COUPONS.length) {
      chipsWrap.innerHTML = COUPONS.map(c => `<button type="button" data-cp-chip="${c.code}">${c.code}</button>`).join("");
    }
    if (couponInput && couponCode) couponInput.value = couponCode;

    document.addEventListener("click", e => {
      const jump = e.target.closest("[data-step-jump]");
      if (jump && receiptEl.hidden) {
        const targetStep = Number(jump.dataset.stepJump);
        if (targetStep === 1 || targetStep === 2) goToStep(targetStep);
      }
    });

    root.addEventListener("click", e => {
      if (e.target.closest("[data-co-next-step]")) { goToStep(2); return; }
      if (e.target.closest("[data-co-edit-delivery]")) { goToStep(1); return; }
      const q = e.target.closest("[data-cp-qty]");
      if (q) {
        const idx = Number(q.dataset.cpQty);
        if (items[idx]) { items[idx].qty = Math.max(1, items[idx].qty + Number(q.dataset.d)); syncTotals(); }
        return;
      }
      const r = e.target.closest("[data-cp-remove]");
      if (r) { items.splice(Number(r.dataset.cpRemove), 1); syncTotals(); return; }
      const chip = e.target.closest("[data-cp-chip]");
      if (chip) {
        couponCode = couponCode === chip.dataset.cpChip ? "" : chip.dataset.cpChip;
        if (couponInput) couponInput.value = couponCode;
        syncTotals();
        return;
      }
      if (e.target.closest("[data-cp-apply-coupon]")) {
        couponCode = (couponInput ? couponInput.value : "").trim().toUpperCase();
        syncTotals();
        return;
      }
      const suf = e.target.closest("[data-upi-suffix]");
      if (suf) {
        const upi = $("#pay-upi", form);
        if (upi) {
          const base = upi.value.trim().split("@")[0] || "patron";
          upi.value = base + suf.dataset.upiSuffix;
          upi.focus();
        }
      }
    });

    /* Delivery mode toggle */
    $$("input[name=deliveryMode]", form).forEach(r => r.addEventListener("change", () => {
      $$(".co-fulfil-card", form).forEach(c => c.classList.toggle("is-active", $("input", c).checked));
      const pickup = r.value.startsWith("Showroom Pickup");
      const addrRow = $("[data-addr-row]", form);
      if (addrRow) addrRow.hidden = pickup;
      $$("[data-addr-field]", form).forEach(f => {
        f.hidden = pickup;
        const inp = $("input", f);
        if (inp && f.querySelector("label").getAttribute("for") !== "cp-landmark") inp.required = !pickup;
      });
    }));

    /* Payment method tabs */
    $$("input[name=paymentMethod]", form).forEach(r => r.addEventListener("change", () => {
      const val = r.value;
      $$(".co-pay-tab", form).forEach(t => t.classList.toggle("is-active", $("input", t).checked));
      $$("[data-pay-panel]", form).forEach(p => p.classList.toggle("is-active", p.dataset.payPanel === val));
      syncTotals();
    }));

    /* Card formatting */
    const cardNum = $("[data-card-num]", form);
    if (cardNum) {
      cardNum.addEventListener("input", () => {
        const digits = cardNum.value.replace(/\D/g, "").slice(0, 16);
        cardNum.value = digits.replace(/(.{4})/g, "$1 ").trim();
      });
    }
    const cardExp = $("[data-card-exp]", form);
    if (cardExp) {
      cardExp.addEventListener("input", () => {
        const digits = cardExp.value.replace(/\D/g, "").slice(0, 4);
        cardExp.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
      });
    }

    $$(".field", form).forEach(f => {
      const i = $("input, select, textarea", f);
      if (i) i.addEventListener("blur", () => { if (i.value) validateField(f); });
      if (i) i.addEventListener("input", () => { if (f.classList.contains("has-error")) validateField(f); });
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!validateStep1()) { goToStep(1); return; }

      const method = getPaymentMethod();
      let paymentDetail = method;
      if (method === "UPI") {
        const upiInp = $("#pay-upi", form);
        const v = upiInp.value.trim();
        const f = upiInp.closest(".field");
        if (!v || !/^[\w.-]+@[\w.-]+$/.test(v)) {
          f.classList.add("has-error");
          $(".error", f).textContent = "Please enter a valid UPI ID (for example name@okicici).";
          upiInp.focus();
          return;
        }
        f.classList.remove("has-error");
        paymentDetail = `UPI (${v})`;
      } else if (method === "Card") {
        const num = $("#pay-card-num", form), nm = $("#pay-card-name", form), exp = $("#pay-card-exp", form), cvv = $("#pay-card-cvv", form);
        const rawNum = num.value.replace(/\s+/g, "");
        const checkField = (inp, cond, msg) => {
          const f = inp.closest(".field");
          f.classList.toggle("has-error", !cond);
          $(".error", f).textContent = cond ? "" : msg;
          return cond;
        };
        const okC = [
          checkField(num, rawNum.length >= 12, "Enter a valid card number."),
          checkField(nm, nm.value.trim().length >= 2, "Enter the name printed on card."),
          checkField(exp, /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value.trim()), "Enter expiry as MM/YY."),
          checkField(cvv, /^\d{3,4}$/.test(cvv.value.trim()), "Enter a 3 or 4 digit CVV.")
        ].every(Boolean);
        if (!okC) { const first = $('[data-pay-panel="Card"] .has-error input', form); if (first) first.focus(); return; }
        paymentDetail = `Card ending in ${rawNum.slice(-4)}`;
      } else if (method === "Net Banking") {
        paymentDetail = `Net Banking (${$("#pay-bank", form).value})`;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const totals = syncTotals();
      submitBtn.disabled = true;
      submitText.textContent = method === "Pay on Delivery" ? "Confirming order..." : "Verifying payment...";

      setTimeout(() => {
        const orderId = "PCN-" + Math.floor(100000 + Math.random() * 900000);
        const status = method === "Pay on Delivery" ? "Confirmed (Pay on Delivery)" : `Paid via ${method}`;
        const orderObj = {
          orderId,
          status,
          items: items.map(x => ({ ...x })),
          subtotal: totals.sum,
          discount: totals.discount,
          coupon: totals.coupon,
          total: totals.total,
          customer: {
            name: data.name,
            phone: data.phone,
            email: data.email || "",
            deliveryMode: data.deliveryMode,
            address: data.deliveryMode.startsWith("Showroom Pickup")
              ? "Showroom Pickup at 274, WGC Road, Thoothukudi 628002"
              : `${data.address}${data.landmark ? ", " + data.landmark : ""}, ${data.city} ${data.pin}`,
            slot: data.slot,
            payment: paymentDetail
          },
          at: new Date().toISOString()
        };

        try {
          const orders = JSON.parse(localStorage.getItem("pcn-orders") || "[]");
          orders.push(orderObj);
          localStorage.setItem("pcn-orders", JSON.stringify(orders.slice(-20)));
          sessionStorage.removeItem("pcn-checkout");
        } catch (err) {}
        if (fromCart) Cart.clear();
        showConfirmation(orderObj);
      }, 550);
    });

    const orderParam = new URLSearchParams(location.search).get("order");
    if (orderParam) {
      let found = Account.orders().find(o => o.orderId === orderParam);
      if (!found && orderParam === "demo") {
        found = {
          orderId: "PCN-194782",
          status: "Paid via UPI",
          items: [{ id: "ortho-pro-spring", size: "Queen", qty: 1 }, { id: "contour-pillow", size: "Contour", qty: 2 }],
          subtotal: 21800,
          discount: 1500,
          coupon: "WELCOME1947",
          total: 20300,
          customer: {
            name: "Karthik Sundaram",
            phone: "+91 98421 47194",
            deliveryMode: "Home Delivery and Setup",
            address: "42, Great Cotton Road, Shanmugapuram, Thoothukudi 628002",
            slot: "Afternoon (1:00 PM to 5:00 PM)",
            payment: "UPI (karthik@okicici)"
          },
          at: new Date().toISOString()
        };
      }
      if (found) {
        showConfirmation(found);
        return;
      }
    }

    prefillUser();
    syncTotals();
    setStep(1);
    window.addEventListener("pcn-account-change", prefillUser);
    window.addEventListener("storage", e => { if (e.key === Account.key) { Account.load(); prefillUser(); } });
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  renderLayout();
  timelineLine();
  fillDynamic();
  featuredProducts();
  headerBehaviour();
  pageTransitions();
  enquiryEvents();
  quickViewEvents();
  homeSearch();
  collectionsPage();
  checkoutPage();
  sleepFinder();
  testimonials();
  lightbox();
  forms();
  faq();
  galleryFilter();
  heroSlider();
  horizontalScroll();
  parallax();
  cursor();
  magnetic();
  intro(() => { revealHero(); reveals(); });
})();
