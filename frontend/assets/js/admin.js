/* ==========================================================================
   PCNF Admin Panel Logic (Production API Connected)
   ========================================================================== */

(() => {
  const dashboardView = document.getElementById("dashboardView");
  const logoutBtn = document.getElementById("logoutBtn");

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const productGrid = document.getElementById("productGrid");
  const productCount = document.getElementById("productCount");
  const emptyState = document.getElementById("emptyState");

  const productModal = document.getElementById("productModal");
  const productForm = document.getElementById("productForm");
  const modalTitle = document.getElementById("modalTitle");
  const addProductBtn = document.getElementById("addProductBtn");

  const inventorySearch = document.getElementById("inventorySearch");
  const stockFilter = document.getElementById("stockFilter");
  const inventoryGrid = document.getElementById("inventoryGrid");
  const inventoryEmpty = document.getElementById("inventoryEmpty");

  const customerSearch = document.getElementById("customerSearch");
  const customerGrid = document.getElementById("customerGrid");
  const customerEmpty = document.getElementById("customerEmpty");

  const deleteModal = document.getElementById("deleteModal");
  const deleteProductName = document.getElementById("deleteProductName");
  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

  let products = [];
  let customers = [];
  let pendingDeleteId = null;

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(value) {
    const num = Number(value) || 0;
    return "₹" + num.toLocaleString("en-IN");
  }

  function populateCategories() {
    const cats = Array.isArray(window.CATEGORIES) ? window.CATEGORIES : [];
    const prodCat = document.getElementById("prodCategory");
    cats.forEach((c) => {
      const opt1 = document.createElement("option");
      opt1.value = c.id;
      opt1.textContent = c.label;
      categoryFilter.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = c.id;
      opt2.textContent = c.label;
      prodCat.appendChild(opt2);
    });
  }

  function getCategoryLabel(id) {
    const match = (window.CATEGORIES || []).find((c) => c.id === id);
    return match ? match.label : id;
  }

  function getStockStatus(qty) {
    if (qty <= 0) return { key: "out", label: "Out of Stock" };
    if (qty <= 5) return { key: "low", label: "Low Stock" };
    return { key: "in", label: "In Stock" };
  }

  function renderTable() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;

    const filtered = products.filter((p) => {
      const matchesCat = !cat || p.category === cat;
      const matchesQuery =
        !q ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    productCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
    emptyState.hidden = filtered.length > 0;

    productGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="admin-card">
        <div class="admin-card-media">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.style.visibility='hidden'">
          ${p.badge ? `<span class="admin-card-badge">${esc(p.badge)}</span>` : ""}
          ${p.featured ? `<span class="admin-card-featured">#${esc(p.featured)}</span>` : ""}
        </div>
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} · ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div class="admin-card-price">${formatPrice(p.price)}</div>
        </div>
        <div class="admin-card-footer">
          <button type="button" class="admin-action-btn" data-edit="${esc(p.id)}">Edit</button>
          <button type="button" class="admin-action-btn danger" data-delete="${esc(p.id)}">Delete</button>
        </div>
      </article>`
      )
      .join("");
  }

  function renderInventory() {
    const q = inventorySearch.value.trim().toLowerCase();
    const statusFilter = stockFilter.value;

    const filtered = products.filter((p) => {
      const qty = Number(p.stock ?? 0);
      const st = getStockStatus(qty).key;
      const matchesStatus = !statusFilter || st === statusFilter;
      const matchesQuery =
        !q ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    inventoryEmpty.hidden = filtered.length > 0;
    inventoryGrid.innerHTML = filtered
      .map((p) => {
        const qty = Number(p.stock ?? 0);
        const st = getStockStatus(qty);
        return `
      <article class="admin-card">
        <div class="admin-card-body">
          <div class="admin-card-meta">${esc(p.brand)} · ${esc(getCategoryLabel(p.category))}</div>
          <h3 class="admin-card-title">${esc(p.name)}</h3>
          <div class="admin-card-id">${esc(p.id)}</div>
          <div style="margin-top:8px;">
            <span class="admin-stock-pill ${st.key}">${st.label}</span>
          </div>
        </div>
        <div class="admin-card-footer">
          <div class="admin-stock-controls">
            <span style="font-size:12px;color:var(--muted);">Stock</span>
            <div class="admin-qty-btns">
              <button type="button" class="admin-action-btn" data-stock-dec="${esc(p.id)}">−</button>
              <span class="admin-qty-val">${qty}</span>
              <button type="button" class="admin-action-btn" data-stock-inc="${esc(p.id)}">+</button>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join("");
  }

  function renderCustomers() {
    const q = customerSearch.value.trim().toLowerCase();
    const filtered = customers.filter((c) => {
      return (
        !q ||
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q)
      );
    });

    customerEmpty.hidden = filtered.length > 0;
    customerGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="admin-card">
        <div class="admin-card-body">
          <div class="admin-card-meta">Customer #${esc(c.id)}</div>
          <h3 class="admin-card-title">${esc(c.name)}</h3>
          <div class="admin-card-id">${esc(c.email)}</div>
          <div class="admin-customer-row"><span>Phone</span><strong>${esc(c.phone || "—")}</strong></div>
          <div class="admin-customer-row"><span>Joined</span><strong>${new Date(c.created_at).toLocaleDateString("en-IN")}</strong></div>
        </div>
      </article>`
      )
      .join("");
  }

  async function loadDashboardData() {
    const [prodRes, custRes] = await Promise.all([
      api("/api/products"),
      api("/api/customers")
    ]);
    products = prodRes.products || [];
    customers = custRes.customers || [];
    renderTable();
    renderInventory();
    renderCustomers();
  }

  function setLoggedIn(isLoggedIn) {
    dashboardView.hidden = !isLoggedIn;
  }

  function openProductModal(product = null) {
    productForm.reset();
    document.getElementById("editOriginalId").value = product ? product.id : "";
    document.getElementById("prodId").readOnly = Boolean(product);
    modalTitle.textContent = product ? "Edit Product" : "Add Product";

    if (product) {
      document.getElementById("prodName").value = product.name || "";
      document.getElementById("prodId").value = product.id || "";
      document.getElementById("prodBrand").value = product.brand || "";
      document.getElementById("prodCategory").value = product.category || "";
      document.getElementById("prodPrice").value = product.price ?? "";
      document.getElementById("prodImage").value = product.image || "";
      document.getElementById("prodBadge").value = product.badge || "";
      document.getElementById("prodFeatured").value = product.featured ?? "";
      document.getElementById("prodStock").value = product.stock ?? 10;
      document.getElementById("prodSizes").value = Array.isArray(product.sizes) ? product.sizes.join(", ") : "";
      document.getElementById("prodSummary").value = product.summary || "";
    }

    productModal.hidden = false;
  }

  function closeProductModal() {
    productModal.hidden = true;
  }

  function openDeleteModal(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    pendingDeleteId = id;
    deleteProductName.textContent = product.name;
    deleteModal.hidden = false;
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteModal.hidden = true;
  }

  document.getElementById("prodImageFile").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const saveBtn = document.getElementById("saveProductBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Uploading image...";

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("/api/products/upload", {
        method: "POST",
        credentials: "include",
        body: formData
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      document.getElementById("prodImage").value = data.url;
    } catch (err) {
      alert(err.message);
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save Product";
    }
  });

  document.getElementById("prodName").addEventListener("input", (e) => {
    if (document.getElementById("editOriginalId").value) return;
    const slug = e.target.value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    document.getElementById("prodId").value = slug;
  });

  logoutBtn.addEventListener("click", async () => {
    await api("/api/auth/logout", { method: "POST" }).catch(() => {});
    window.location.href = "index.html";
  });

  searchInput.addEventListener("input", renderTable);
  categoryFilter.addEventListener("change", renderTable);
  addProductBtn.addEventListener("click", () => openProductModal());

  productGrid.addEventListener("click", (e) => {
    const editId = e.target.getAttribute("data-edit");
    const deleteId = e.target.getAttribute("data-delete");
    if (editId) {
      const item = products.find((p) => p.id === editId);
      if (item) openProductModal(item);
    } else if (deleteId) {
      openDeleteModal(deleteId);
    }
  });

  productForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const originalId = document.getElementById("editOriginalId").value;
    const sizesRaw = document.getElementById("prodSizes").value;
    const featuredRaw = document.getElementById("prodFeatured").value;

    const payload = {
      id: document.getElementById("prodId").value.trim(),
      name: document.getElementById("prodName").value.trim(),
      brand: document.getElementById("prodBrand").value.trim(),
      category: document.getElementById("prodCategory").value,
      price: Number(document.getElementById("prodPrice").value) || 0,
      image: document.getElementById("prodImage").value.trim(),
      badge: document.getElementById("prodBadge").value.trim() || null,
      featured: featuredRaw ? Number(featuredRaw) : null,
      stock: Number(document.getElementById("prodStock").value) || 0,
      sizes: sizesRaw ? sizesRaw.split(",").map((s) => s.trim()).filter(Boolean) : [],
      summary: document.getElementById("prodSummary").value.trim()
    };

    try {
      if (originalId) {
        const { product } = await api(`/api/products/${encodeURIComponent(originalId)}`, {
          method: "PUT",
          body: JSON.stringify(payload)
        });
        const idx = products.findIndex((p) => p.id === originalId);
        if (idx !== -1) products[idx] = product;
      } else {
        const { product } = await api("/api/products", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        products.unshift(product);
      }
      renderTable();
      renderInventory();
      closeProductModal();
    } catch (err) {
      alert(err.message);
    }
  });

  confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDeleteId) return;
    try {
      await api(`/api/products/${encodeURIComponent(pendingDeleteId)}`, { method: "DELETE" });
      products = products.filter((p) => p.id !== pendingDeleteId);
      renderTable();
      renderInventory();
      closeDeleteModal();
    } catch (err) {
      alert(err.message);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeProductModal);
  });
  document.querySelectorAll("[data-close-delete]").forEach((el) => {
    el.addEventListener("click", closeDeleteModal);
  });

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      document.getElementById("tabProducts").hidden = target !== "products";
      document.getElementById("tabInventory").hidden = target !== "inventory";
      document.getElementById("tabCustomers").hidden = target !== "customers";
    });
  });

  inventorySearch.addEventListener("input", renderInventory);
  stockFilter.addEventListener("change", renderInventory);
  customerSearch.addEventListener("input", renderCustomers);

  inventoryGrid.addEventListener("click", async (e) => {
    const incId = e.target.getAttribute("data-stock-inc");
    const decId = e.target.getAttribute("data-stock-dec");
    const id = incId || decId;
    if (!id) return;

    const item = products.find((p) => p.id === id);
    if (!item) return;
    const nextStock = incId ? (item.stock ?? 0) + 1 : Math.max(0, (item.stock ?? 0) - 1);

    try {
      const { product } = await api(`/api/products/${encodeURIComponent(id)}/stock`, {
        method: "PATCH",
        body: JSON.stringify({ stock: nextStock })
      });
      item.stock = product.stock;
      renderInventory();
    } catch (err) {
      alert(err.message);
    }
  });

  (async () => {
    populateCategories();
    try {
      const { user } = await api("/api/auth/me");
      if (user?.role === "admin") {
        setLoggedIn(true);
        await loadDashboardData();
        return;
      }
      if (user?.role === "customer") {
        window.location.href = "index.html";
        return;
      }
    } catch (_) {}
    window.location.href = "index.html";
  })();
})();
