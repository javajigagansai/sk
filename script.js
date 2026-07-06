// script.js - Advanced Logic for Javaji Silks Luxury E-Commerce SPA

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DATA STORES (Mock Databases in LocalStorage & JavaScript)
  // ==========================================================================
  
  const USER_CREDENTIALS = [
    { role: "Admin", email: "admin@mail.com", password: "admin@123", name: "Rajah Javaji" },
    { role: "CRM", email: "manager@mail.com", password: "manager@123", name: "Devi Aishwarya" },
    { role: "Manager", email: "manager1@mail.com", password: "manager1@123", name: "Karthik Pillai" },
    { role: "Sales", email: "sales@mail.com", password: "sales@123", name: "Ananya Reddy" } // Customer role
  ];

  const MOCK_PRODUCTS = [
    { sku: "KS-001", name: "Crimson Red Bridal Kanjivaram", category: "Bridal", oldPrice: 24999, price: 21249, stock: 12, status: "In Stock", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&h=800&q=80", discount: "-15%", rating: 4.8, description: "A royal handwoven masterpiece featuring pure silk, deep crimson tones, and gold zari temple borders." },
    { sku: "KS-002", name: "Peacock Blue Pure Zari", category: "Traditional", oldPrice: null, price: 18500, stock: 5, status: "Low Stock", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&h=800&q=80", discount: null, rating: 5.0, description: "Woven with double-ply mulberry silk, featuring a rich peacock blue body and full gold thread zari pallu." },
    { sku: "KS-003", name: "Golden Yellow Festival Silk", category: "Party Wear", oldPrice: 12000, price: 10800, stock: 0, status: "Out of Stock", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&h=800&q=80", discount: "-10%", rating: 4.2, description: "Lightweight and bright yellow, ideal for auspicious traditional pujas and family festivities." },
    { sku: "KS-004", name: "Emerald Green Soft Silk", category: "Party Wear", oldPrice: null, price: 9999, stock: 8, status: "In Stock", image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=600&h=800&q=80", discount: null, rating: 4.6, description: "Minimalist emerald green saree with silver borders, offering modern drape comfort and premium silk fall." },
    { sku: "KS-005", name: "Royal Gold Brocade Kanjeevaram", category: "Bridal", oldPrice: 35000, price: 31500, stock: 4, status: "Low Stock", image: "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=600&h=800&q=80", discount: "-10%", rating: 4.9, description: "An heirloom saree adorned with heavy gold brocade weaving across the entire border and body." },
    { sku: "KS-006", name: "Maroon Temple Border Heritage", category: "Traditional", oldPrice: null, price: 14500, stock: 15, status: "In Stock", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&h=800&q=80", discount: null, rating: 4.7, description: "Authentic temple patterns lines woven in pure silver zari threads washed in gold over maroon weave." }
  ];

  // Initialize data structures in localStorage if not present
  if (!localStorage.getItem('js_orders')) {
    localStorage.setItem('js_orders', JSON.stringify([
      { id: "#1001", date: "2026-07-01", customer: "Jane Doe", amount: "₹21,249", status: "Paid", items: [{ name: "Crimson Red Bridal Kanjivaram", qty: 1, price: 21249 }] },
      { id: "#1002", date: "2026-07-02", customer: "Ananya Reddy", amount: "₹18,500", status: "Shipped", items: [{ name: "Peacock Blue Pure Zari", qty: 1, price: 18500 }] },
      { id: "#1003", date: "2026-07-03", customer: "Priya Pillai", amount: "₹32,049", status: "Delivered", items: [{ name: "Crimson Red Bridal Kanjivaram", qty: 1, price: 21249 }, { name: "Golden Yellow Festival Silk", qty: 1, price: 10800 }] }
    ]));
  }

  if (!localStorage.getItem('js_reviews')) {
    localStorage.setItem('js_reviews', JSON.stringify([
      { sku: "KS-001", name: "Suresh R.", rating: 5, text: "Breathtaking quality. Woven with pure gold threads, the weight of the silk is amazing.", date: "2026-06-25" },
      { sku: "KS-001", name: "Madhavi L.", rating: 4, text: "Stunning red saree, perfect for bridal settings. Shipping took 3 days.", date: "2026-06-28" },
      { sku: "KS-002", name: "Ranganathan S.", rating: 5, text: "Classic peacock shade. Highly premium.", date: "2026-07-02" }
    ]));
  }

  if (!localStorage.getItem('js_addresses')) {
    localStorage.setItem('js_addresses', JSON.stringify([
      { id: 1, name: "Ananya Reddy", phone: "+91 98765 43210", address: "Flat 402, Lotus Residency, Road No. 12, Banjara Hills, Hyderabad, Telangana, 500034" }
    ]));
  }

  if (!localStorage.getItem('js_coupons')) {
    localStorage.setItem('js_coupons', JSON.stringify([
      { code: "FESTIVE10", discount: "10% Off", start: "2026-07-01", status: "Active" },
      { code: "ROYALWEAVE", discount: "15% Off", start: "2026-07-04", status: "Active" }
    ]));
  }

  // ==========================================================================
  // 2. SPA HASH ROUTING ENGINE
  // ==========================================================================

  const storefrontPages = document.querySelectorAll('.storefront-page');
  const mainView = document.getElementById('main-view');
  const adminView = document.getElementById('admin-view');

  const handleRouting = () => {
    const hash = window.location.hash || '#/';
    
    // Reset views
    document.body.classList.remove('hide-storefront-chrome');
    mainView.classList.remove('hidden');
    adminView.classList.add('hidden');

    // Hide all storefront page divs
    storefrontPages.forEach(p => p.classList.add('hidden'));

    // Handle full-page dashboards/login
    if (hash === '#/login') {
      window.location.href = 'login.html';
      return;
    }

    if (hash.startsWith('#/admin/dashboard') || hash.startsWith('#/manager/dashboard') || hash === '#/profile') {
      const user = JSON.parse(sessionStorage.getItem('js_session_user'));
      if (!user) {
        window.location.href = 'login.html';
        return;
      }
      
      // Check auth constraints
      if (hash.startsWith('#/admin/dashboard') && user.role !== 'Admin') {
        window.location.href = 'login.html';
        return;
      }
      if (hash.startsWith('#/manager/dashboard') && user.role !== 'Manager' && user.role !== 'CRM') {
        window.location.href = 'login.html';
        return;
      }
      if (hash === '#/profile' && user.role !== 'Sales') {
        if (user.role === 'Admin') window.location.hash = '#/admin/dashboard';
        else window.location.hash = '#/manager/dashboard';
        return;
      }

      document.body.classList.add('hide-storefront-chrome');
      mainView.classList.add('hidden');
      adminView.classList.remove('hidden');
      loadDashboardUI(user);
      return;
    }

    // Handle standard storefront pages
    window.scrollTo({ top: 0 });

    if (hash === '#/' || hash === '') {
      document.getElementById('page-home').classList.remove('hidden');
      renderStorefrontProducts();
    } else if (hash.startsWith('#/collections')) {
      document.getElementById('page-collections').classList.remove('hidden');
      initCollectionsPage(hash);
    } else if (hash.startsWith('#/product/')) {
      document.getElementById('page-product-detail').classList.remove('hidden');
      const sku = hash.split('#/product/')[1];
      showProductDetails(sku);
    } else if (hash === '#/cart') {
      document.getElementById('page-cart').classList.remove('hidden');
      renderCartPage();
    } else if (hash === '#/checkout') {
      document.getElementById('page-checkout').classList.remove('hidden');
      initCheckoutPage();
    } else if (hash === '#/wishlist') {
      document.getElementById('page-wishlist').classList.remove('hidden');
      renderWishlistPage();
    } else if (hash === '#/about') {
      document.getElementById('page-about').classList.remove('hidden');
    } else if (hash === '#/contact') {
      document.getElementById('page-home').classList.remove('hidden');
      setTimeout(() => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (hash.startsWith('#/policies/')) {
      document.getElementById('page-policies').classList.remove('hidden');
      const policy = hash.split('#/policies/')[1];
      renderPolicies(policy);
    } else {
      document.getElementById('page-404').classList.remove('hidden');
    }
  };

  window.addEventListener('hashchange', handleRouting);

  // Initialize Global Loader & Page Routing
  const loader = document.getElementById('global-loader');
  setTimeout(() => {
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
        AOS.init({ duration: 1000, once: true, offset: 50 });
        handleRouting();
      }, 600);
    } else {
      handleRouting();
    }
  }, 1000);

  // Sticky Navbar shadow trigger
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-active');
    } else {
      navbar.classList.remove('shadow-active');
    }
  });

  // Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('js_theme', 'dark');
      icon.className = 'fas fa-sun';
    } else {
      localStorage.setItem('js_theme', 'light');
      icon.className = 'fas fa-moon';
    }
  });

  if (themeToggle && localStorage.getItem('js_theme') === 'dark') {
    document.body.classList.add('dark-mode');
    const icon = themeToggle.querySelector('i');
    if (icon) icon.className = 'fas fa-sun';
  }

  // Mobile sidebar trigger
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const mobileSidebar = document.querySelector('.mobile-sidebar');
  const closeSidebar = document.querySelector('.sidebar-close');

  mobileBtn?.addEventListener('click', () => mobileSidebar.classList.add('open'));
  closeSidebar?.addEventListener('click', () => mobileSidebar.classList.remove('open'));
  document.querySelectorAll('.mobile-links a').forEach(link => {
    link.addEventListener('click', () => mobileSidebar.classList.remove('open'));
  });

  // Floating Back-To-Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });
  backToTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ==========================================================================
  // 3. STOREFRONT LOGIC: SEARCH AUTOCOMPLETE, WISHLIST, AND CART STATE
  // ==========================================================================

  let cart = JSON.parse(localStorage.getItem('js_cart')) || [];
  let wishlist = JSON.parse(localStorage.getItem('js_wishlist')) || [];
  let compareList = [];

  const saveCart = () => localStorage.setItem('js_cart', JSON.stringify(cart));
  const saveWishlist = () => localStorage.setItem('js_wishlist', JSON.stringify(wishlist));

  const updateCartBadge = () => {
    const badge = document.getElementById('cart-badge');
    const count = cart.reduce((acc, curr) => acc + curr.qty, 0);
    if (badge) {
      badge.innerText = count;
      if (count > 0) badge.classList.remove('hidden');
      else badge.classList.add('hidden');
    }
  };

  const renderStorefrontProducts = () => {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = MOCK_PRODUCTS.slice(0, 4).map(p => `
      <div class="product-card" data-aos="fade-up">
        <div class="product-img-wrapper">
          ${p.discount ? `<span class="discount-badge">${p.discount}</span>` : ''}
          <a href="#/product/${p.sku}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
          <div class="product-hover-actions">
            <a href="#/product/${p.sku}" title="Quick View"><i class="far fa-eye"></i></a>
            <button class="wishlist-btn-toggle" data-sku="${p.sku}" title="Add to Wishlist"><i class="${wishlist.includes(p.sku) ? 'fas fa-heart active' : 'far fa-heart'}"></i></button>
          </div>
        </div>
        <div class="product-info">
          <h4><a href="#/product/${p.sku}">${p.name}</a></h4>
          <div class="rating">${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}${p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}</div>
          <div class="price">
            ${p.oldPrice ? `<span class="old-price">₹${p.oldPrice.toLocaleString()}</span>` : ''}
            <span class="new-price">₹${p.price.toLocaleString()}</span>
          </div>
          <button class="btn btn-outline btn-full add-to-cart-action" data-sku="${p.sku}" ${p.stock === 0 ? 'disabled' : ''}>
            <i class="fas fa-shopping-cart"></i> ${p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    `).join('');
    attachStorefrontEvents();
  };

  const attachStorefrontEvents = () => {
    document.querySelectorAll('.add-to-cart-action').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = e.target.closest('button').getAttribute('data-sku');
        addToCart(sku);
      });
    });

    document.querySelectorAll('.wishlist-btn-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = e.target.closest('button').getAttribute('data-sku');
        toggleWishlist(sku);
        const icon = btn.querySelector('i');
        if (wishlist.includes(sku)) {
          icon.className = 'fas fa-heart active';
        } else {
          icon.className = 'far fa-heart';
        }
      });
    });
  };

  const addToCart = (sku, qty = 1) => {
    const product = MOCK_PRODUCTS.find(p => p.sku === sku);
    if (!product || product.stock === 0) return;
    const existing = cart.find(item => item.sku === sku);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }
    saveCart();
    updateCartBadge();
    openCartSidebar();
  };

  const toggleWishlist = (sku) => {
    if (wishlist.includes(sku)) {
      wishlist = wishlist.filter(item => item !== sku);
    } else {
      wishlist.push(sku);
    }
    saveWishlist();
  };

  // Autocomplete Search Overlay
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  document.getElementById('nav-search-btn')?.addEventListener('click', () => {
    searchOverlay.classList.remove('hidden');
    searchInput.focus();
  });
  document.getElementById('close-search-btn')?.addEventListener('click', () => {
    searchOverlay.classList.add('hidden');
    searchInput.value = '';
    searchResults.innerHTML = '';
  });

  searchInput?.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length < 2) {
      searchResults.innerHTML = '';
      return;
    }
    const filtered = MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(val) || p.category.toLowerCase().includes(val));
    searchResults.innerHTML = filtered.map(p => `
      <a href="#/product/${p.sku}" class="search-result-item" style="display:flex; align-items:center; gap:1rem; padding:0.5rem; text-decoration:none; color:inherit;">
        <img src="${p.image}" alt="${p.name}" style="width:40px; height:50px; object-fit:cover; border-radius:4px;">
        <div>
          <h5 style="margin:0; font-family:var(--font-heading); font-size:0.95rem;">${p.name}</h5>
          <span style="color:var(--c-gold); font-size:0.85rem;">₹${p.price.toLocaleString()}</span>
        </div>
      </a>
    `).join('');
  });

  // Cart Drawer Sidebar
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  const cartContainer = document.getElementById('cart-items-container');
  const cartSubtotalEl = document.getElementById('cart-subtotal');

  const openCartSidebar = () => {
    renderCartSidebarContent();
    cartSidebar.classList.add('active');
    cartOverlay.classList.remove('hidden');
  };

  const closeCartSidebar = () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.add('hidden');
  };

  document.getElementById('nav-cart-btn')?.addEventListener('click', openCartSidebar);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartSidebar);
  cartOverlay?.addEventListener('click', closeCartSidebar);

  const renderCartSidebarContent = () => {
    if (cart.length === 0) {
      cartContainer.innerHTML = `<p class="empty-cart-msg" style="text-align:center; padding:2rem 0; color:#888;">Your shopping bag is currently empty.</p>`;
      cartSubtotalEl.innerText = "₹0";
      return;
    }
    cartContainer.innerHTML = cart.map(item => `
      <div class="cart-item" style="display:flex; gap:1rem; margin-bottom:1rem; padding-bottom:1rem; border-bottom:1px solid rgba(0,0,0,0.05);">
        <img src="${item.image}" alt="${item.name}" style="width:60px; height:80px; object-fit:cover; border-radius:4px;">
        <div class="cart-item-info" style="flex:1; display:flex; flex-direction:column; justify-content:space-between;">
          <h4 style="margin:0; font-family:var(--font-heading); font-size:0.95rem;">${item.name}</h4>
          <span class="cart-item-price" style="color:var(--c-gold); font-size:0.9rem;">₹${item.price.toLocaleString()}</span>
          <div class="cart-item-actions" style="display:flex; justify-content:space-between; align-items:center;">
            <div class="qty-setter" style="display:flex; align-items:center; gap:0.5rem;">
              <button class="qty-edit-btn" style="padding:2px 8px;" onclick="modifyCartQty('${item.sku}', -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-edit-btn" style="padding:2px 8px;" onclick="modifyCartQty('${item.sku}', 1)">+</button>
            </div>
            <button class="remove-item-btn" style="background:none; border:none; color:var(--c-danger); cursor:pointer;" onclick="modifyCartQty('${item.sku}', 0)"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
    const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
    cartSubtotalEl.innerText = `₹${subtotal.toLocaleString()}`;
  };

  window.modifyCartQty = (sku, delta) => {
    const item = cart.find(i => i.sku === sku);
    if (!item) return;
    if (delta === 0) {
      cart = cart.filter(i => i.sku !== sku);
    } else {
      item.qty += delta;
      if (item.qty <= 0) cart = cart.filter(i => i.sku !== sku);
    }
    saveCart();
    updateCartBadge();
    renderCartSidebarContent();
    if (window.location.hash === '#/cart') renderCartPage();
  };

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    closeCartSidebar();
    window.location.hash = '#/checkout';
  });

  // ==========================================================================
  // 4. COLLECTIONS PAGE (Filters, Sorting, Skeleton Loaders)
  // ==========================================================================

  const initCollectionsPage = (hash) => {
    const params = new URLSearchParams(hash.split('?')[1] || '');
    const categoryFilter = params.get('category');
    
    document.querySelectorAll('.filter-cat').forEach(chk => {
      if (categoryFilter && chk.value === categoryFilter) chk.checked = true;
      else if (!categoryFilter) chk.checked = false;
    });

    applyProductFiltering();
  };

  const applyProductFiltering = () => {
    const skeleton = document.getElementById('shop-skeleton-loader');
    const grid = document.getElementById('collections-product-grid');
    if (!grid) return;

    grid.classList.add('hidden');
    skeleton?.classList.remove('hidden');

    setTimeout(() => {
      skeleton?.classList.add('hidden');
      grid.classList.remove('hidden');

      const activeCats = Array.from(document.querySelectorAll('.filter-cat:checked')).map(chk => chk.value);
      const maxPrice = parseInt(document.getElementById('price-range').value);
      const stockOnly = document.getElementById('filter-stock').checked;
      const sortBy = document.getElementById('sort-by').value;

      let filtered = MOCK_PRODUCTS.filter(p => {
        if (activeCats.length > 0 && !activeCats.includes(p.category)) return false;
        if (p.price > maxPrice) return false;
        if (stockOnly && p.stock === 0) return false;
        return true;
      });

      if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

      document.getElementById('product-count').innerText = filtered.length;

      grid.innerHTML = filtered.map(p => `
        <div class="product-card">
          <div class="product-img-wrapper">
            ${p.discount ? `<span class="discount-badge">${p.discount}</span>` : ''}
            <a href="#/product/${p.sku}"><img src="${p.image}" alt="${p.name}"></a>
            <div class="product-hover-actions">
              <a href="#/product/${p.sku}" title="Quick View"><i class="far fa-eye"></i></a>
              <button class="wishlist-btn-toggle" data-sku="${p.sku}" title="Add to Wishlist"><i class="${wishlist.includes(p.sku) ? 'fas fa-heart active' : 'far fa-heart'}"></i></button>
              <button class="compare-btn-add" data-sku="${p.sku}" title="Compare"><i class="fas fa-exchange-alt"></i></button>
            </div>
          </div>
          <div class="product-info">
            <h4><a href="#/product/${p.sku}">${p.name}</a></h4>
            <div class="rating">${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}${p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}</div>
            <div class="price">
              ${p.oldPrice ? `<span class="old-price">₹${p.oldPrice.toLocaleString()}</span>` : ''}
              <span class="new-price">₹${p.price.toLocaleString()}</span>
            </div>
            <button class="btn btn-outline btn-full add-to-cart-action" data-sku="${p.sku}" ${p.stock === 0 ? 'disabled' : ''}>
              <i class="fas fa-shopping-cart"></i> ${p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      `).join('');

      attachStorefrontEvents();
      attachCompareEvents();
    }, 600);
  };

  document.querySelectorAll('.filter-cat, #filter-stock, #sort-by').forEach(el => {
    el.addEventListener('change', applyProductFiltering);
  });
  
  const priceSlider = document.getElementById('price-range');
  priceSlider?.addEventListener('input', (e) => {
    document.getElementById('price-max-label').innerText = `₹${parseInt(e.target.value).toLocaleString()}`;
    applyProductFiltering();
  });

  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
    document.querySelectorAll('.filter-cat').forEach(chk => chk.checked = false);
    document.getElementById('filter-stock').checked = false;
    priceSlider.value = 50000;
    document.getElementById('price-max-label').innerText = "₹50,000";
    document.getElementById('sort-by').value = "popular";
    applyProductFiltering();
  });

  // ==========================================================================
  // 5. PRODUCT DETAILS PAGE (Hover Zoom, Specs tabs, Reviews, Compare)
  // ==========================================================================

  const showProductDetails = (sku) => {
    const product = MOCK_PRODUCTS.find(p => p.sku === sku);
    if (!product) {
      window.location.hash = '#/404';
      return;
    }

    document.title = `${product.name} | Javaji Silks`;
    document.getElementById('detail-breadcrumb-active').innerText = product.name;
    
    const mainImg = document.getElementById('detail-main-img');
    mainImg.src = product.image;
    mainImg.alt = product.name;
    
    const thumbnails = document.getElementById('detail-thumbnails');
    thumbnails.innerHTML = `
      <img src="${product.image}" class="thumb-img active" alt="View 1">
      <img src="https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=150&h=200&q=80" class="thumb-img" alt="View 2">
      <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=150&h=200&q=80" class="thumb-img" alt="View 3">
    `;

    document.querySelectorAll('.thumb-img').forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = thumb.src;
      });
    });

    document.getElementById('detail-title').innerText = product.name;
    document.getElementById('detail-desc-long').innerText = product.description;
    document.getElementById('spec-sku').innerText = product.sku;

    const oldPriceEl = document.getElementById('detail-old-price');
    const priceEl = document.getElementById('detail-price');
    priceEl.innerText = `₹${product.price.toLocaleString()}`;
    if (product.oldPrice) {
      oldPriceEl.innerText = `₹${product.oldPrice.toLocaleString()}`;
      oldPriceEl.classList.remove('hidden');
    } else {
      oldPriceEl.classList.add('hidden');
    }

    const stockEl = document.getElementById('detail-stock-status');
    stockEl.innerText = product.status;
    stockEl.className = 'badge';
    if (product.stock > 10) stockEl.classList.add('badge-success');
    else if (product.stock > 0) stockEl.classList.add('badge-warning');
    else stockEl.classList.add('badge-danger');

    const addCartBtn = document.getElementById('detail-add-to-cart');
    const buyNowBtn = document.getElementById('detail-buy-now');
    const wishlistBtn = document.getElementById('detail-wishlist');
    const compareBtn = document.getElementById('detail-compare');

    addCartBtn.disabled = product.stock === 0;
    addCartBtn.onclick = () => addToCart(product.sku);

    buyNowBtn.disabled = product.stock === 0;
    buyNowBtn.onclick = () => {
      cart = [{ ...product, qty: 1 }];
      saveCart();
      updateCartBadge();
      window.location.hash = '#/checkout';
    };

    wishlistBtn.innerHTML = wishlist.includes(product.sku) ? `<i class="fas fa-heart active"></i> Wishlisted` : `<i class="far fa-heart"></i> Wishlist`;
    wishlistBtn.onclick = () => {
      toggleWishlist(product.sku);
      wishlistBtn.innerHTML = wishlist.includes(product.sku) ? `<i class="fas fa-heart active"></i> Wishlisted` : `<i class="far fa-heart"></i> Wishlist`;
    };

    compareBtn.onclick = () => handleCompareToggle(product.sku);

    renderDetailReviews(product.sku);
    setupHoverZoom();

    document.querySelectorAll('.tab-hdr').forEach(hdr => {
      hdr.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-hdr').forEach(h => h.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        
        hdr.classList.add('active');
        const target = hdr.getAttribute('data-tab-content');
        document.getElementById(target).classList.add('active');
      });
    });

    const pageUrl = window.location.href;
    document.getElementById('share-wa').onclick = () => window.open(`https://api.whatsapp.com/send?text=Check out this gorgeous saree: ${product.name} at ${pageUrl}`);
    document.getElementById('share-fb').onclick = () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`);
    document.getElementById('share-link').onclick = () => {
      navigator.clipboard.writeText(pageUrl);
      const toast = document.getElementById('share-copied');
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 2000);
    };

    const relatedGrid = document.getElementById('related-product-grid');
    const related = MOCK_PRODUCTS.filter(p => p.category === product.category && p.sku !== product.sku);
    relatedGrid.innerHTML = related.map(p => `
      <div class="product-card">
        <div class="product-img-wrapper">
          <a href="#/product/${p.sku}"><img src="${p.image}" alt="${p.name}"></a>
        </div>
        <div class="product-info">
          <h4><a href="#/product/${p.sku}">${p.name}</a></h4>
          <div class="price">
            <span class="new-price">₹${p.price.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `).join('');

    let recentlyViewed = JSON.parse(localStorage.getItem('js_recent_viewed')) || [];
    recentlyViewed = [sku, ...recentlyViewed.filter(item => item !== sku)].slice(0, 4);
    localStorage.setItem('js_recent_viewed', JSON.stringify(recentlyViewed));

    renderRecentlyViewed(recentlyViewed, sku);
  };

  const renderRecentlyViewed = (recentlyViewed, currentSku) => {
    const grid = document.getElementById('recently-viewed-grid');
    if (!grid) return;
    const items = MOCK_PRODUCTS.filter(p => recentlyViewed.includes(p.sku) && p.sku !== currentSku);
    if (items.length === 0) {
      grid.parentElement.classList.add('hidden');
      return;
    }
    grid.parentElement.classList.remove('hidden');
    grid.innerHTML = items.map(p => `
      <div class="product-card">
        <div class="product-img-wrapper">
          <a href="#/product/${p.sku}"><img src="${p.image}" alt="${p.name}"></a>
        </div>
        <div class="product-info">
          <h4><a href="#/product/${p.sku}">${p.name}</a></h4>
          <div class="price"><span class="new-price">₹${p.price.toLocaleString()}</span></div>
        </div>
      </div>
    `).join('');
  };

  const starInputContainer = document.getElementById('review-stars-input');
  let selectedReviewRating = 5;
  starInputContainer?.querySelectorAll('i').forEach(star => {
    star.addEventListener('click', () => {
      const rating = parseInt(star.getAttribute('data-rating'));
      selectedReviewRating = rating;
      starInputContainer.querySelectorAll('i').forEach(s => {
        const starRating = parseInt(s.getAttribute('data-rating'));
        if (starRating <= rating) {
          s.className = 'fas fa-star active';
        } else {
          s.className = 'far fa-star';
        }
      });
    });
  });

  const writeReviewBtn = document.getElementById('write-review-btn');
  const reviewFormBox = document.getElementById('write-review-form-container');
  writeReviewBtn?.addEventListener('click', () => {
    reviewFormBox.classList.toggle('hidden');
  });

  document.getElementById('write-review-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('review-name').value;
    const text = document.getElementById('review-text').value;
    const sku = window.location.hash.split('#/product/')[1];

    const reviews = JSON.parse(localStorage.getItem('js_reviews')) || [];
    reviews.push({
      sku,
      name,
      rating: selectedReviewRating,
      text,
      date: new Date().toISOString().split('T')[0]
    });
    localStorage.setItem('js_reviews', JSON.stringify(reviews));

    document.getElementById('review-name').value = '';
    document.getElementById('review-text').value = '';
    reviewFormBox.classList.add('hidden');
    
    renderDetailReviews(sku);
  });

  const renderDetailReviews = (sku) => {
    const reviews = JSON.parse(localStorage.getItem('js_reviews')) || [];
    const prodReviews = reviews.filter(r => r.sku === sku);

    const list = document.getElementById('reviews-list-container');
    const totalReviewsEl = document.getElementById('summary-total-reviews');
    const avgRatingEl = document.getElementById('summary-avg-rating');
    const avgStarsEl = document.getElementById('summary-avg-stars');

    if(!totalReviewsEl) return;
    totalReviewsEl.innerText = prodReviews.length;

    if (prodReviews.length === 0) {
      avgRatingEl.innerText = "5.0";
      avgStarsEl.innerHTML = '<i class="fas fa-star"></i>'.repeat(5);
      list.innerHTML = `<p class="text-muted" style="padding: 1rem 0;">No reviews written yet. Be the first to share your experience!</p>`;
      return;
    }

    const totalScore = prodReviews.reduce((acc, curr) => acc + curr.rating, 0);
    const avg = (totalScore / prodReviews.length).toFixed(1);
    avgRatingEl.innerText = avg;
    
    const filledStars = Math.floor(avg);
    const halfStar = avg % 1 !== 0;
    avgStarsEl.innerHTML = '<i class="fas fa-star"></i>'.repeat(filledStars) + (halfStar ? '<i class="fas fa-star-half-alt"></i>' : '');

    list.innerHTML = prodReviews.map(r => `
      <div class="review-card" style="padding:1rem; border-bottom:1px solid rgba(0,0,0,0.05);">
        <div class="review-card-header" style="display:flex; justify-content:space-between; margin-bottom:0.4rem;">
          <span class="review-author" style="font-weight:600;">${r.name}</span>
          <span class="review-date" style="font-size:0.8rem; color:#888;">${r.date}</span>
        </div>
        <div class="rating mb-1" style="font-size: 0.8rem; color:var(--c-gold);">
          ${'<i class="fas fa-star"></i>'.repeat(r.rating)}
        </div>
        <p class="review-comment-text" style="margin:0; font-size:0.9rem;">"${r.text}"</p>
      </div>
    `).join('');
  };

  const setupHoverZoom = () => {
    const container = document.querySelector('.main-image-container');
    const img = document.getElementById('detail-main-img');
    const lens = document.getElementById('zoom-lens');
    const result = document.getElementById('zoom-result');

    if (!container || !img || !lens || !result) return;

    container.addEventListener('mousemove', (e) => {
      lens.style.display = 'block';
      result.style.display = 'block';

      const rect = container.getBoundingClientRect();
      let x = e.clientX - rect.left - (lens.offsetWidth / 2);
      let y = e.clientY - rect.top - (lens.offsetHeight / 2);

      if (x < 0) x = 0;
      else if (x > container.offsetWidth - lens.offsetWidth) x = container.offsetWidth - lens.offsetWidth;

      if (y < 0) y = 0;
      else if (y > container.offsetHeight - lens.offsetHeight) y = container.offsetHeight - lens.offsetHeight;

      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;

      const cx = result.offsetWidth / lens.offsetWidth;
      const cy = result.offsetHeight / lens.offsetHeight;

      result.style.backgroundImage = `url('${img.src}')`;
      result.style.backgroundSize = `${img.offsetWidth * cx}px ${img.offsetHeight * cy}px`;
      result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    });

    container.addEventListener('mouseleave', () => {
      lens.style.display = 'none';
      result.style.display = 'none';
    });
  };

  const compareTray = document.getElementById('compare-tray');
  const compareTrayItems = document.getElementById('compare-tray-items');
  const compareTrayCount = document.getElementById('compare-tray-count');
  const compareModal = document.getElementById('compare-modal');

  const attachCompareEvents = () => {
    document.querySelectorAll('.compare-btn-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = btn.getAttribute('data-sku');
        handleCompareToggle(sku);
      });
    });
  };

  const handleCompareToggle = (sku) => {
    if (compareList.includes(sku)) {
      compareList = compareList.filter(item => item !== sku);
    } else {
      if (compareList.length >= 2) {
        alert("You can compare a maximum of 2 sarees side-by-side.");
        return;
      }
      compareList.push(sku);
    }
    renderCompareTray();
  };

  const renderCompareTray = () => {
    if (!compareTray) return;
    if (compareList.length === 0) {
      compareTray.classList.add('hidden');
      return;
    }
    compareTray.classList.remove('hidden');
    compareTrayCount.innerText = compareList.length;

    compareTrayItems.innerHTML = compareList.map(sku => {
      const p = MOCK_PRODUCTS.find(item => item.sku === sku);
      return `
        <div class="compare-item-thumb">
          <img src="${p.image}" alt="${p.name}">
          <button class="compare-item-remove" onclick="removeCompareItem('${sku}')"><i class="fas fa-times"></i></button>
        </div>
      `;
    }).join('');
  };

  window.removeCompareItem = (sku) => {
    compareList = compareList.filter(item => item !== sku);
    renderCompareTray();
  };

  document.getElementById('clear-compare-btn')?.addEventListener('click', () => {
    compareList = [];
    renderCompareTray();
  });

  document.getElementById('compare-now-btn')?.addEventListener('click', () => {
    if (compareList.length < 2) {
      alert("Please select 2 products to compare.");
      return;
    }
    openCompareModal();
  });

  const openCompareModal = () => {
    compareModal.classList.remove('hidden');
    const p1 = MOCK_PRODUCTS.find(p => p.sku === compareList[0]);
    const p2 = MOCK_PRODUCTS.find(p => p.sku === compareList[1]);

    document.getElementById('compare-row-images').innerHTML = `
      <th>Features</th>
      <td><img src="${p1.image}" alt="${p1.name}"></td>
      <td><img src="${p2.image}" alt="${p2.name}"></td>
    `;
    document.getElementById('compare-row-name').innerHTML = `<th>Name</th><td>${p1.name}</td><td>${p2.name}</td>`;
    document.getElementById('compare-row-price').innerHTML = `<th>Price</th><td>₹${p1.price.toLocaleString()}</td><td>₹${p2.price.toLocaleString()}</td>`;
    document.getElementById('compare-row-category').innerHTML = `<th>Category</th><td>${p1.category}</td><td>${p2.category}</td>`;
    document.getElementById('compare-row-stock').innerHTML = `<th>Availability</th><td>${p1.status}</td><td>${p2.status}</td>`;
    document.getElementById('compare-row-rating').innerHTML = `<th>Rating</th><td>${p1.rating} / 5</td><td>${p2.rating} / 5</td>`;
    document.getElementById('compare-row-desc').innerHTML = `<th>Details</th><td>${p1.description}</td><td>${p2.description}</td>`;
    document.getElementById('compare-row-actions').innerHTML = `
      <th>Action</th>
      <td><button class="btn btn-primary" onclick="addToCart('${p1.sku}')">Add to Bag</button></td>
      <td><button class="btn btn-primary" onclick="addToCart('${p2.sku}')">Add to Bag</button></td>
    `;
  };

  document.getElementById('close-compare-modal')?.addEventListener('click', () => {
    compareModal.classList.add('hidden');
  });

  // ==========================================================================
  // 6. E-COMMERCE CART PAGE & SECURE CHECKOUT FLOW
  // ==========================================================================

  const renderCartPage = () => {
    const list = document.getElementById('cart-page-list');
    const subtotalEl = document.getElementById('cart-page-subtotal');
    const gstEl = document.getElementById('cart-page-gst');
    const totalEl = document.getElementById('cart-page-total');
    
    if(!list) return;

    if (cart.length === 0) {
      list.innerHTML = `<p class="empty-cart-msg" style="text-align:center; padding:3rem; color:#888;">Your shopping bag is currently empty.</p><a href="#/collections" class="btn btn-outline-gold mt-2">Browse Collections</a>`;
      subtotalEl.innerText = "₹0";
      gstEl.innerText = "₹0";
      totalEl.innerText = "₹0";
      return;
    }

    list.innerHTML = cart.map(item => `
      <div class="cart-page-item">
        <img src="${item.image}" alt="${item.name}" class="cart-page-item-img">
        <div class="cart-page-item-details">
          <div>
            <h4>${item.name}</h4>
            <span class="text-muted text-sm">SKU: ${item.sku}</span>
          </div>
          <div>
            <div class="qty-setter" style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.5rem;">
              <button class="qty-edit-btn" onclick="modifyCartQty('${item.sku}', -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-edit-btn" onclick="modifyCartQty('${item.sku}', 1)">+</button>
            </div>
            <button class="remove-item-btn" onclick="modifyCartQty('${item.sku}', 0)"><i class="fas fa-trash"></i> Delete</button>
          </div>
          <div>
            <span class="cart-item-price">₹${item.price.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `).join('');

    const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
    const gst = Math.round(subtotal * 0.18);
    
    subtotalEl.innerText = `₹${subtotal.toLocaleString()}`;
    gstEl.innerText = `₹${gst.toLocaleString()}`;
    totalEl.innerText = `₹${subtotal.toLocaleString()}`;
  };

  document.getElementById('cart-page-checkout-btn')?.addEventListener('click', () => {
    window.location.hash = '#/checkout';
  });

  const initCheckoutPage = () => {
    const summary = document.getElementById('checkout-summary-items');
    const totalBtn = document.getElementById('checkout-page-total-btn');
    if (!summary) return;

    if (cart.length === 0) {
      summary.innerHTML = `<p>Your shopping bag is empty.</p>`;
      return;
    }

    const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

    summary.innerHTML = `
      <h3>Billing Summary</h3>
      <div class="checkout-summary-items-list" style="display:flex; flex-direction:column; gap:0.5rem; margin-bottom:1rem;">
        ${cart.map(item => `
          <div class="summary-row" style="display:flex; justify-content:space-between; font-size:0.9rem;">
            <span>${item.name} (x${item.qty})</span>
            <span>₹${(item.price * item.qty).toLocaleString()}</span>
          </div>
        `).join('')}
      </div>
      <hr style="border:0; border-top:1px solid rgba(0,0,0,0.05); margin-bottom:1rem;">
      <div class="summary-row" style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>GST (18% Included)</span><span>₹${Math.round(subtotal * 0.18).toLocaleString()}</span></div>
      <div class="summary-row grand-total" style="display:flex; justify-content:space-between; font-weight:700; font-size:1.1rem; color:var(--c-maroon);"><span>Grand Total</span><span>₹${subtotal.toLocaleString()}</span></div>
    `;

    totalBtn.innerText = `₹${subtotal.toLocaleString()}`;
  };

  document.getElementById('checkout-page-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('checkout-page-name').value;
    const phone = document.getElementById('checkout-page-phone').value;
    const address = document.getElementById('checkout-page-address').value;
    const city = document.getElementById('checkout-page-city').value;
    const pincode = document.getElementById('checkout-page-pincode').value;

    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const totalAmount = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
    const newOrderId = `#${1000 + orders.length + 1}`;

    const newOrder = {
      id: newOrderId,
      date: new Date().toISOString().split('T')[0],
      customer: name,
      amount: `₹${totalAmount.toLocaleString()}`,
      status: "Paid",
      items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price }))
    };

    orders.unshift(newOrder);
    localStorage.setItem('js_orders', JSON.stringify(orders));

    cart = [];
    saveCart();
    updateCartBadge();

    alert(`Purchase Successful! Order ${newOrderId} has been logged in the secure database.`);
    window.location.hash = '#/';
  });

  const renderWishlistPage = () => {
    const grid = document.getElementById('wishlist-items-grid');
    if (!grid) return;
    const items = MOCK_PRODUCTS.filter(p => wishlist.includes(p.sku));

    if (items.length === 0) {
      grid.innerHTML = `<p class="empty-cart-msg" style="grid-column:1/-1; text-align:center; padding:3rem; color:#888;">Your wishlist is currently empty.</p>`;
      return;
    }

    grid.innerHTML = items.map(p => `
      <div class="product-card">
        <div class="product-img-wrapper">
          <a href="#/product/${p.sku}"><img src="${p.image}" alt="${p.name}"></a>
          <div class="product-hover-actions">
            <button class="wishlist-btn-toggle" data-sku="${p.sku}" title="Remove"><i class="fas fa-heart active"></i></button>
          </div>
        </div>
        <div class="product-info">
          <h4><a href="#/product/${p.sku}">${p.name}</a></h4>
          <div class="price"><span class="new-price">₹${p.price.toLocaleString()}</span></div>
          <button class="btn btn-outline btn-full" onclick="wishlistMoveToCart('${p.sku}')">Move to Bag</button>
        </div>
      </div>
    `).join('');
    
    grid.querySelectorAll('.wishlist-btn-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = btn.getAttribute('data-sku');
        toggleWishlist(sku);
        renderWishlistPage();
      });
    });
  };

  window.wishlistMoveToCart = (sku) => {
    addToCart(sku);
    toggleWishlist(sku);
    renderWishlistPage();
  };

  const renderPolicies = (policy) => {
    const titleEl = document.getElementById('policy-page-title');
    const contentEl = document.getElementById('policy-page-content');
    
    if (policy === 'shipping') {
      titleEl.innerText = "Shipping Policy";
      contentEl.innerHTML = `
        <p>Javaji Silks offers fully insured express delivery options. Most packages ship out within 48 business hours from our heritage design house.</p>
        <p>Delivery timings:</p>
        <ul>
          <li>Domestic (Metros): 2 - 4 business days.</li>
          <li>Domestic (Rest of India): 4 - 6 business days.</li>
          <li>International shipments: 7 - 10 business days (DHL express courier).</li>
        </ul>
      `;
    } else if (policy === 'return') {
      titleEl.innerText = "Return & Refund Policy";
      contentEl.innerHTML = `
        <p>We take pride in our handloom craftsmanship. However, if you're not completely satisfied with your luxury weave, you can log a return query within 7 days of delivery.</p>
        <p>Rules &amp; guidelines:</p>
        <ul>
          <li>The silk saree tags must remain uncut and intact.</li>
          <li>The saree blouse piece must not be cut or custom stitched.</li>
          <li>Fall and Pecco border stitch alterations negate return approvals.</li>
        </ul>
      `;
    } else if (policy === 'privacy') {
      titleEl.innerText = "Privacy Policy";
      contentEl.innerHTML = `
        <p>At Javaji Silks, your luxury boutique visit details are encrypted and secure. We do not sell, rent, or lease your secure customer logs to third-party providers.</p>
        <p>Payment information is processed using advanced SSL standards, completely complying with PCI-DSS guidelines.</p>
      `;
    } else {
      titleEl.innerText = "Terms of Service";
      contentEl.innerHTML = `
        <p>Welcome to Javaji Silks. All silk designs, border patterns, and custom handloom names displayed on this domain are the intellectual property of Javaji Silks.</p>
        <p>By entering this portal, you comply with traditional shopping rules. Custom product descriptions or photos may not be used without written authorization.</p>
      `;
    }
  };

  // ==========================================================================
  // 7. BOUTIQUE LIVE CONSULTANT CHEST WIDGET
  // ==========================================================================

  const chatToggle = document.getElementById('live-chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const chatMessages = document.getElementById('chat-messages-container');
  const chatForm = document.getElementById('chat-input-form');
  const chatInput = document.getElementById('chat-input');

  chatToggle?.addEventListener('click', () => {
    chatWindow.classList.toggle('hidden');
  });
  
  document.getElementById('close-chat-btn-widget')?.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;

    appendChatBubble(query, 'user');
    chatInput.value = '';

    setTimeout(() => {
      let reply = "I would be delighted to assist you further. Let me check our silk archives or direct you to one of our expert design coordinators. What specific colors or borders do you have in mind?";
      const lq = query.toLowerCase();
      if (lq.includes('kanjivaram') || lq.includes('silk')) {
        reply = "Our Kanchipuram sarees are handwoven with pure mulberry silk and authentic gold thread zari. You can browse them under our Collections panel.";
      } else if (lq.includes('price') || lq.includes('cost')) {
        reply = "Our designer sarees start from ₹9,999 up to ₹35,000 for bespoke gold zari bridals. Price ranges can be customized with sidebar options.";
      } else if (lq.includes('care') || lq.includes('wash')) {
        reply = "To maintain structural sheen, dry clean only. Wrap and store flat inside muslin wraps in dark dry wardrobes.";
      } else if (lq.includes('delivery') || lq.includes('ship')) {
        reply = "We offer complimentary express delivery across India. Global shipping options are integrated at checkout.";
      } else if (lq.includes('wedding') || lq.includes('bridal')) {
        reply = "Congratulations! Our Bridal Collection features heavy brocade, gold temple borders, and traditional motifs designed for South Indian bridal styles.";
      }
      appendChatBubble(reply, 'bot');
    }, 1200);
  });

  const appendChatBubble = (text, sender) => {
    if(!chatMessages) return;
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = `<p>${text}</p><span class="chat-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>`;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };


  const dashboardLogoutBtn = document.getElementById('admin-logout');
  dashboardLogoutBtn?.addEventListener('click', () => {
    sessionStorage.removeItem('js_session_user');
    window.location.href = 'login.html#logout';
  });


  // ==========================================================================
  // 9. UNIFIED ROLE-BASED DASHBOARD MANAGEMENT & CHARTS
  // ==========================================================================

  let charts = {};

  const loadDashboardUI = (user) => {
    const role = user.role.toLowerCase();
    
    document.getElementById('dashboard-title').innerText = `${user.role} Dashboard - Welcome, ${user.name}`;
    
    const roleDisplay = document.getElementById('admin-role-display');
    roleDisplay.innerText = user.role;
    roleDisplay.className = 'badge';
    if (user.role === 'Admin') roleDisplay.classList.add('badge-gold');
    else if (user.role === 'CRM') roleDisplay.classList.add('badge-success');
    else if (user.role === 'Manager') roleDisplay.classList.add('badge-warning');
    else roleDisplay.classList.add('badge-sales');

    const sidebarItems = document.querySelectorAll('.sidebar-nav li');
    sidebarItems.forEach(item => {
      const allowed = item.getAttribute('data-role');
      if (allowed === 'all') {
        item.style.display = 'block';
      } else if (allowed === 'customer' && role === 'sales') {
        item.style.display = 'block';
      } else if (allowed.includes(role)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });

    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.add('hidden'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    
    const firstVisible = Array.from(sidebarItems).find(i => i.style.display !== 'none');
    if (firstVisible) {
      firstVisible.classList.add('active');
      const targetTab = firstVisible.querySelector('a').getAttribute('data-tab');
      const tabEl = document.getElementById(targetTab);
      tabEl.classList.remove('hidden');
      tabEl.classList.add('active');
    }

    sidebarItems.forEach(item => {
      item.onclick = (e) => {
        e.preventDefault();
        sidebarItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const tab = item.querySelector('a').getAttribute('data-tab');
        document.querySelectorAll('.tab-content').forEach(tc => {
          tc.classList.add('hidden');
          tc.classList.remove('active');
        });
        document.getElementById(tab).classList.remove('hidden');
        document.getElementById(tab).classList.add('active');
      };
    });

    initDashboardPanels(user);
  };

  const renderStylistAppointments = () => {
    const list = document.getElementById('my-appointments-list');
    if (!list) return;
    const appointments = JSON.parse(localStorage.getItem('js_appointments')) || [];
    if (appointments.length === 0) {
      list.innerHTML = `<p class="text-muted" style="font-size:0.9rem;">No stylist sessions booked yet.</p>`;
      return;
    }
    list.innerHTML = appointments.map((a, idx) => `
      <div class="appointment-card" style="padding:1rem; border:1px solid rgba(200,155,60,0.2); border-radius:6px; background:rgba(255,248,242,0.5); position:relative; margin-bottom:0.5rem;">
        <strong style="color:var(--c-maroon); font-size:0.95rem;">${a.preference}</strong><br>
        <span style="font-size:0.8rem; color:#666;"><i class="far fa-calendar-alt"></i> ${a.date} | <i class="far fa-clock"></i> ${a.time}</span>
        <button onclick="cancelAppointment(${idx})" style="position:absolute; top:10px; right:10px; background:none; border:none; color:var(--c-danger); cursor:pointer;"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
  };

  window.cancelAppointment = (idx) => {
    let appointments = JSON.parse(localStorage.getItem('js_appointments')) || [];
    appointments.splice(idx, 1);
    localStorage.setItem('js_appointments', JSON.stringify(appointments));
    renderStylistAppointments();
  };

  const renderLoyaltyPoints = (user) => {
    const display = document.getElementById('loyalty-points-display');
    if (!display) return;
    let points = localStorage.getItem(`js_points_${user.email}`) || "1500";
    display.innerText = parseInt(points).toLocaleString();
  };

  const initDashboardPanels = (user) => {
    const role = user.role.toLowerCase();
    
    const kpiContainer = document.getElementById('home-kpi-container');
    const chartsSection = document.getElementById('dash-charts-section');

    // Populate OTC Sales SKU options
    const selectSku = document.getElementById('ledger-saree-sku');
    if (selectSku) {
      selectSku.innerHTML = MOCK_PRODUCTS.map(p => `<option value="${p.sku}" data-price="${p.price}">${p.sku} - ${p.name} (₹${p.price.toLocaleString()})</option>`).join('');
      // update price input automatically when SKU changes
      selectSku.onchange = () => {
        const selected = selectSku.options[selectSku.selectedIndex];
        const price = selected.getAttribute('data-price');
        document.getElementById('ledger-sale-price').value = price;
      };
      // trigger onchange immediately to set first value
      selectSku.dispatchEvent(new Event('change'));
    }

    // Render stylist consultations list
    renderStylistAppointments();

    // Renders loyalty rewards points balance
    renderLoyaltyPoints(user);

    if (role === 'admin') {
      chartsSection.classList.remove('hidden');
      kpiContainer.innerHTML = `
        <div class="kpi-card glass-card"><h4>Total Revenue</h4><h3>₹4,85,500</h3><span class="text-success">+12% MoM</span></div>
        <div class="kpi-card glass-card"><h4>Monthly Sales</h4><h3>342 Sarees</h3><span class="text-success">+8% MoM</span></div>
        <div class="kpi-card glass-card"><h4>Daily Visitors</h4><h3>1,200</h3><span class="text-success">+5% today</span></div>
        <div class="kpi-card glass-card"><h4>Low Stock Alerts</h4><h3>3 Products</h3><span class="text-danger">Action Required</span></div>
      `;
      renderAdminCharts();
    } else if (role === 'manager' || role === 'crm') {
      chartsSection.classList.add('hidden');
      kpiContainer.innerHTML = `
        <div class="kpi-card glass-card"><h4>Pending Orders</h4><h3>4</h3><span>Verification needed</span></div>
        <div class="kpi-card glass-card"><h4>Total Inventory</h4><h3>40 items</h3><span>In Stock</span></div>
        <div class="kpi-card glass-card"><h4>Daily Weave Logs</h4><h3>8 cycles</h3><span>On Schedule</span></div>
      `;
    } else {
      chartsSection.classList.add('hidden');
      const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
      const mySpent = orders.reduce((acc, curr) => acc + parseInt(curr.amount.replace(/₹|,/g, '')), 0);
      kpiContainer.innerHTML = `
        <div class="kpi-card glass-card"><h4>My Total Orders</h4><h3>${orders.length}</h3></div>
        <div class="kpi-card glass-card"><h4>Total Spent</h4><h3>₹${mySpent.toLocaleString()}</h3></div>
        <div class="kpi-card glass-card"><h4>Active Wishlist</h4><h3>${wishlist.length} Designs</h3></div>
      `;
    }

    initDashboardTables();
  };

  const renderAdminCharts = () => {
    if (charts.revenue) charts.revenue.destroy();
    if (charts.category) charts.category.destroy();

    const ctxRev = document.getElementById('revenueChart')?.getContext('2d');
    const ctxCat = document.getElementById('categoryChart')?.getContext('2d');

    if (ctxRev) {
      charts.revenue = new Chart(ctxRev, {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
          datasets: [{
            label: 'Sales Revenue (₹)',
            data: [120000, 185000, 150000, 240000, 310000, 280000, 485500],
            borderColor: '#4A0E17',
            backgroundColor: 'rgba(74, 14, 23, 0.1)',
            borderWidth: 3,
            fill: true
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    if (ctxCat) {
      charts.category = new Chart(ctxCat, {
        type: 'bar',
        data: {
          labels: ['Bridal', 'Traditional', 'Soft Silk', 'Festive Weaves'],
          datasets: [{
            label: 'Woven Sales Count',
            data: [120, 85, 95, 42],
            backgroundColor: ['#D4AF37', '#4A0E17', '#2C2C2C', '#6A1B3A'],
            borderWidth: 1
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  };

  const initDashboardTables = () => {
    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const reviews = JSON.parse(localStorage.getItem('js_reviews')) || [];
    const coupons = JSON.parse(localStorage.getItem('js_coupons')) || [];

    const homeActivity = document.querySelector('#home-activity-table tbody');
    if (homeActivity) {
      homeActivity.innerHTML = orders.slice(0, 3).map(o => `
        <tr><td>${o.id}</td><td>${o.customer}</td><td><span class="badge badge-success">${o.status}</span></td><td>${o.amount}</td></tr>
      `).join('');
    }

    const prodTable = document.getElementById('products-table-body');
    if (prodTable) {
      prodTable.innerHTML = MOCK_PRODUCTS.map(p => `
        <tr>
          <td>${p.sku}</td>
          <td>${p.name}</td>
          <td>${p.category}</td>
          <td>₹${p.price.toLocaleString()}</td>
          <td>${p.stock}</td>
          <td><span class="badge ${p.stock > 10 ? 'badge-success' : p.stock > 0 ? 'badge-warning' : 'badge-danger'}">${p.status}</span></td>
          <td><button class="btn-action" onclick="alert('Editing Product Details: ${p.sku}')"><i class="fas fa-edit"></i> Edit</button></td>
        </tr>
      `).join('');
    }

    const catTable = document.getElementById('categories-table-body');
    if (catTable) {
      catTable.innerHTML = `
        <tr><td>CAT-101</td><td>Bridal Collection</td><td>120 designs</td><td>Active</td></tr>
        <tr><td>CAT-102</td><td>Traditional Kanchipuram</td><td>85 designs</td><td>Active</td></tr>
        <tr><td>CAT-103</td><td>Soft Silk Sarees</td><td>95 designs</td><td>Active</td></tr>
        <tr><td>CAT-104</td><td>Festive Brocades</td><td>42 designs</td><td>Active</td></tr>
      `;
    }

    const orderTable = document.getElementById('orders-table-body');
    if (orderTable) {
      orderTable.innerHTML = orders.map(o => `
        <tr class="order-row">
          <td>${o.id}</td>
          <td>${o.date}</td>
          <td>${o.customer}</td>
          <td>${o.amount}</td>
          <td><span class="badge ${o.status === 'Paid' ? 'badge-warning' : 'badge-success'}">${o.status}</span></td>
          <td>
            <button class="btn-action" onclick="toggleDashboardOrderExpand('${o.id}')"><i class="fas fa-eye"></i> View</button>
            <button class="btn-action" onclick="processOrderStatus('${o.id}')"><i class="fas fa-check"></i> Process</button>
          </td>
        </tr>
        <tr id="details-row-${o.id.replace('#','')}" class="expanded-row-content hidden">
          <td colspan="6">
            <strong>Order Details:</strong>
            <ul>
              ${o.items.map(item => `<li>${item.qty}x ${item.name} &ndash; ₹${item.price.toLocaleString()}</li>`).join('')}
            </ul>
            <button class="btn btn-outline-gold btn-sm mt-1" onclick="showDashboardInvoice('${o.id}')">View GST Invoice</button>
          </td>
        </tr>
      `).join('');
    }

    const custTable = document.getElementById('customers-table-body');
    if (custTable) {
      custTable.innerHTML = `
        <tr><td>Jane Doe</td><td>jane@example.com</td><td>+91 99999 88888</td><td>3</td><td>₹53,298</td></tr>
        <tr><td>Ananya Reddy</td><td>sales@mail.com</td><td>+91 98765 43210</td><td>1</td><td>₹18,500</td></tr>
        <tr><td>Priya Pillai</td><td>priya@example.com</td><td>+91 95555 44444</td><td>2</td><td>₹32,049</td></tr>
      `;
    }

    const invTable = document.getElementById('inventory-table-body');
    if (invTable) {
      invTable.innerHTML = MOCK_PRODUCTS.map(p => `
        <tr>
          <td>${p.sku}</td>
          <td>${p.name}</td>
          <td>${p.stock}</td>
          <td>${p.stock < 5 ? '<span class="text-danger">Low Stock Alert</span>' : 'Healthy'}</td>
          <td><button class="btn-action" onclick="restockItem('${p.sku}')"><i class="fas fa-plus-circle"></i> Restock</button></td>
        </tr>
      `).join('');
    }

    const coupTable = document.getElementById('coupons-table-body');
    if (coupTable) {
      coupTable.innerHTML = coupons.map(c => `
        <tr>
          <td><strong>${c.code}</strong></td>
          <td>${c.discount}</td>
          <td>${c.start}</td>
          <td><span class="badge badge-success">${c.status}</span></td>
        </tr>
      `).join('');
    }

    const bannerTable = document.getElementById('banners-table-body');
    if (bannerTable) {
      bannerTable.innerHTML = `
        <tr><td><img src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=80&h=80&q=80" style="width:50px; height:50px; object-fit:cover; border-radius:4px;"></td><td>Royal Kanjeevaram Banners</td><td>Explore Collection</td><td>Active</td></tr>
        <tr><td><img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=80&h=80&q=80" style="width:50px; height:50px; object-fit:cover; border-radius:4px;"></td><td>Zari Masterpieces</td><td>Explore</td><td>Active</td></tr>
      `;
    }

    const revTable = document.getElementById('reviews-table-body');
    if (revTable) {
      revTable.innerHTML = reviews.map((r, index) => `
        <tr>
          <td>${r.sku}</td>
          <td>${r.name}</td>
          <td>${r.rating} / 5</td>
          <td>"${r.text}"</td>
          <td>Approved</td>
          <td><button class="btn-action text-danger" onclick="deleteReview(${index})"><i class="fas fa-trash"></i> Delete</button></td>
        </tr>
      `).join('');
    }

    const usersTable = document.getElementById('users-table-body');
    if (usersTable) {
      usersTable.innerHTML = USER_CREDENTIALS.map(u => `
        <tr>
          <td>${u.email}</td>
          <td>${u.role}</td>
          <td>Full Access: ${u.role === 'Admin' ? 'All' : 'Limited'}</td>
          <td>Active</td>
        </tr>
      `).join('');
    }

    const supportTable = document.getElementById('support-table-body');
    if (supportTable) {
      supportTable.innerHTML = `
        <tr><td>Anonymous Guest</td><td>Need help with bridal color options.</td><td>Boutique Stylist</td><td>Pending</td><td><button class="btn-action" onclick="alert('Replying to Guest Chat Session')">Reply</button></td></tr>
      `;
    }

    const custOrdersTable = document.getElementById('my-orders-table-body');
    if (custOrdersTable) {
      custOrdersTable.innerHTML = orders.map(o => `
        <tr>
          <td>${o.id}</td>
          <td>${o.date}</td>
          <td>${o.amount}</td>
          <td><span class="badge badge-success">${o.status}</span></td>
          <td>
            <button class="btn-action" onclick="trackCustomerOrder('${o.id}')"><i class="fas fa-map-marker-alt"></i> Track</button>
            <button class="btn-action" onclick="showDashboardInvoice('${o.id}')"><i class="fas fa-file-invoice"></i> Invoice</button>
          </td>
        </tr>
      `).join('');
    }

    const addrContainer = document.getElementById('addresses-list-container');
    if (addrContainer) {
      const addresses = JSON.parse(localStorage.getItem('js_addresses')) || [];
      addrContainer.innerHTML = addresses.map(a => `
        <div class="address-card">
          <h4>${a.name}</h4>
          <p>${a.address}</p>
          <p>Phone: ${a.phone}</p>
          <button class="btn btn-outline-gold btn-sm mt-1" style="border-color:var(--c-danger); color:var(--c-danger);" onclick="deleteAddress(${a.id})"><i class="fas fa-trash-alt"></i> Remove</button>
        </div>
      `).join('');
    }

    const noteList = document.getElementById('notifications-list-container');
    if (noteList) {
      noteList.innerHTML = `
        <li style="padding: 1rem; border-bottom:1px solid rgba(0,0,0,0.05); list-style:none;"><strong>New Weave Added!</strong> - Golden Yellow Festival Silk has been added to our catalog. <span style="float:right; font-size:0.75rem; color:#888;">2 hours ago</span></li>
        <li style="padding: 1rem; border-bottom:1px solid rgba(0,0,0,0.05); list-style:none;"><strong>Security Alert</strong> - Session authenticated successfully. <span style="float:right; font-size:0.75rem; color:#888;">1 day ago</span></li>
      `;
    }
  };

  window.toggleDashboardOrderExpand = (id) => {
    const row = document.getElementById(`details-row-${id.replace('#','')}`);
    row.classList.toggle('hidden');
  };

  window.restockItem = (sku) => {
    const product = MOCK_PRODUCTS.find(p => p.sku === sku);
    if (product) {
      product.stock += 10;
      product.status = "In Stock";
      initDashboardTables();
      alert(`Restocked SKU ${sku}. New inventory count: ${product.stock}`);
    }
  };

  window.processOrderStatus = (id) => {
    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const order = orders.find(o => o.id === id);
    if (order) {
      if (order.status === 'Paid') {
        order.status = 'Shipped';
      } else if (order.status === 'Shipped') {
        order.status = 'Delivered';
      }
      localStorage.setItem('js_orders', JSON.stringify(orders));
      initDashboardTables();
      alert(`Order ${id} status updated to: ${order.status}`);
    }
  };

  window.deleteReview = (index) => {
    const reviews = JSON.parse(localStorage.getItem('js_reviews')) || [];
    reviews.splice(index, 1);
    localStorage.setItem('js_reviews', JSON.stringify(reviews));
    initDashboardTables();
  };

  window.deleteAddress = (id) => {
    let addresses = JSON.parse(localStorage.getItem('js_addresses')) || [];
    addresses = addresses.filter(a => a.id !== id);
    localStorage.setItem('js_addresses', JSON.stringify(addresses));
    initDashboardTables();
  };

  document.getElementById('btn-add-address')?.addEventListener('click', () => {
    const name = prompt("Enter Full Name:");
    const phone = prompt("Enter Mobile Number:");
    const address = prompt("Enter Full Shipping Address:");
    if (!name || !phone || !address) return;

    const addresses = JSON.parse(localStorage.getItem('js_addresses')) || [];
    addresses.push({
      id: Date.now(),
      name,
      phone,
      address
    });
    localStorage.setItem('js_addresses', JSON.stringify(addresses));
    initDashboardTables();
  });

  window.trackCustomerOrder = (id) => {
    const view = document.getElementById('my-order-tracking-view');
    const table = document.querySelector('#dash-my-orders .dash-panel');
    table.classList.add('hidden');
    view.classList.remove('hidden');

    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const order = orders.find(o => o.id === id);
    
    const stepper = document.getElementById('tracking-stepper');
    const status = order ? order.status : 'Paid';

    stepper.innerHTML = `
      <div class="tracking-step active">
        <div class="tracking-dot"><i class="fas fa-check"></i></div>
        <div class="tracking-label">Order Placed</div>
      </div>
      <div class="tracking-step ${status === 'Shipped' || status === 'Delivered' ? 'active' : ''}">
        <div class="tracking-dot"><i class="fas fa-box"></i></div>
        <div class="tracking-label">Dispatched</div>
      </div>
      <div class="tracking-step ${status === 'Delivered' ? 'active' : ''}">
        <div class="tracking-dot"><i class="fas fa-shipping-fast"></i></div>
        <div class="tracking-label">In Transit</div>
      </div>
      <div class="tracking-step ${status === 'Delivered' ? 'active' : ''}">
        <div class="tracking-dot"><i class="fas fa-home"></i></div>
        <div class="tracking-label">Delivered</div>
      </div>
    `;
  };

  document.getElementById('back-to-my-orders')?.addEventListener('click', () => {
    document.getElementById('my-order-tracking-view').classList.add('hidden');
    document.querySelector('#dash-my-orders .dash-panel').classList.remove('hidden');
  });

  window.showDashboardInvoice = (id) => {
    const isCustomer = window.location.hash === '#/profile';
    if (isCustomer) {
      document.querySelector('#dash-my-orders .dash-panel').classList.add('hidden');
      document.getElementById('my-order-tracking-view').classList.add('hidden');
    } else {
      document.getElementById('orders-table-body').closest('div').classList.add('hidden');
    }

    const detailView = document.getElementById('invoice-detail-view');
    detailView.classList.remove('hidden');

    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const order = orders.find(o => o.id === id);
    if (!order) return;

    const content = document.getElementById('invoice-detail-content');
    
    const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    content.innerHTML = `
      <div class="invoice-header" style="display:flex; justify-content:space-between; border-bottom:2px solid var(--c-gold); padding-bottom:1rem; margin-bottom:1.5rem;">
        <div class="invoice-logo" style="display:flex; align-items:center; gap:1rem;">
          <img src="logo.png" alt="JS Silks" style="width:60px; height:60px;">
          <div>
            <strong style="font-family:var(--font-heading); font-size:1.4rem; color:var(--c-maroon);">Javaji Silks</strong><br>
            123 Heritage Weavers Lane<br>
            Kanchipuram, TN 631501
          </div>
        </div>
        <div class="invoice-title" style="text-align:right;">
          <h2 style="margin:0; font-family:var(--font-heading); color:var(--c-maroon);">TAX INVOICE</h2>
          <p style="margin:0;"><strong>Invoice #:</strong> INV-${order.id.replace('#','')}</p>
          <p style="margin:0;"><strong>Date:</strong> ${order.date}</p>
        </div>
      </div>
      <div class="invoice-customer" style="margin-bottom:1.5rem;">
        <h4 style="margin:0 0 0.5rem 0; color:var(--c-maroon);">Bill To:</h4>
        <p style="margin:0;"><strong>Customer Name:</strong> ${order.customer}</p>
        <p style="margin:0;"><strong>Payment Status:</strong> Paid (Secured Visa/MasterCard)</p>
      </div>
      <table class="invoice-table" style="width:100%; border-collapse:collapse; margin-bottom:1.5rem;">
        <thead>
          <tr style="background:var(--c-maroon); color:#fff;">
            <th style="padding:0.8rem; text-align:left;">Saree Design</th>
            <th style="padding:0.8rem; text-align:center;">Qty</th>
            <th style="padding:0.8rem; text-align:right;">Unit Price</th>
            <th style="padding:0.8rem; text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${order.items.map(item => `
            <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
              <td style="padding:0.8rem;">${item.name}</td>
              <td style="padding:0.8rem; text-align:center;">${item.qty}</td>
              <td style="padding:0.8rem; text-align:right;">₹${item.price.toLocaleString()}</td>
              <td style="padding:0.8rem; text-align:right;">₹${(item.price * item.qty).toLocaleString()}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="invoice-totals" style="display:flex; justify-content:flex-end;">
        <table style="width:300px; text-align:right; border-collapse:collapse;">
          <tr><th style="padding:0.4rem 0;">Subtotal:</th><td style="padding:0.4rem 0;">₹${subtotal.toLocaleString()}</td></tr>
          <tr><th style="padding:0.4rem 0;">CGST (9%):</th><td style="padding:0.4rem 0;">₹${(tax/2).toLocaleString()}</td></tr>
          <tr><th style="padding:0.4rem 0;">SGST (9%):</th><td style="padding:0.4rem 0;">₹${(tax/2).toLocaleString()}</td></tr>
          <tr style="border-top:2px solid var(--c-gold); font-size:1.1rem; font-weight:700;"><th style="padding:0.6rem 0;">Grand Total:</th><td style="padding:0.6rem 0; color:var(--c-maroon);">₹${total.toLocaleString()}</td></tr>
        </table>
      </div>
      <div class="invoice-footer" style="text-align:center; margin-top:2rem; font-size:0.85rem; color:#888; border-top:1px solid rgba(0,0,0,0.05); padding-top:1rem;">
        Thank you for purchasing authentic Kanchipuram silk from Javaji Silks.
      </div>
    `;
  };

  document.getElementById('back-to-invoices')?.addEventListener('click', () => {
    document.getElementById('invoice-detail-view').classList.add('hidden');
    const isCustomer = window.location.hash === '#/profile';
    if (isCustomer) {
      document.querySelector('#dash-my-orders .dash-panel').classList.remove('hidden');
    } else {
      document.getElementById('orders-table-body').closest('div').classList.remove('hidden');
    }
  });

  document.getElementById('btn-export-report')?.addEventListener('click', () => {
    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    let csv = "Order ID,Date,Customer,Amount,Status\n";
    orders.forEach(o => {
      csv += `${o.id},${o.date},"${o.customer}","${o.amount.replace(/₹/g, 'INR ')}",${o.status}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Javaji_Silks_Sales_Report_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  });

  document.getElementById('customer-profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Profile settings and security password updated successfully in session storage.");
  });

  document.getElementById('dashboard-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Boutique settings saved.");
  });

  // Dashboard Header Logout Button
  document.getElementById('admin-header-logout')?.addEventListener('click', () => {
    sessionStorage.removeItem('js_session_user');
    window.location.href = 'login.html#logout';
  });

  // Sales Register (OTC direct sale)
  document.getElementById('sales-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const custName = document.getElementById('ledger-cust-name').value;
    const custPhone = document.getElementById('ledger-cust-phone').value;
    const sku = document.getElementById('ledger-saree-sku').value;
    const price = parseInt(document.getElementById('ledger-sale-price').value);
    const payMode = document.getElementById('ledger-pay-mode').value;

    const product = MOCK_PRODUCTS.find(p => p.sku === sku);
    const name = product ? product.name : "OTC Premium Saree";

    const orders = JSON.parse(localStorage.getItem('js_orders')) || [];
    const newId = `#${1000 + orders.length + 1}`;
    const newOrder = {
      id: newId,
      date: new Date().toISOString().split('T')[0],
      customer: custName,
      amount: `₹${price.toLocaleString()}`,
      status: "Paid",
      items: [{ name, qty: 1, price }]
    };

    orders.unshift(newOrder);
    localStorage.setItem('js_orders', JSON.stringify(orders));

    // Deduct stock if any
    if (product && product.stock > 0) {
      product.stock -= 1;
      if (product.stock === 0) product.status = "Out of Stock";
    }

    alert(`OTC direct sale recorded successfully. Invoice ${newId} logged under Orders.`);
    e.target.reset();
    initDashboardTables();
  });

  // Stylist Consultation Scheduler
  document.getElementById('stylist-booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('consult-date').value;
    const time = document.getElementById('consult-time').value;
    const preference = document.getElementById('consult-preference').value;

    const appointments = JSON.parse(localStorage.getItem('js_appointments')) || [];
    appointments.push({ date, time, preference });
    localStorage.setItem('js_appointments', JSON.stringify(appointments));

    renderStylistAppointments();
    alert("Stylist consultation booked successfully!");
    e.target.reset();
  });

  // Loyalty Rewards Redemption Helpers
  document.getElementById('btn-redeem-500')?.addEventListener('click', () => {
    const user = JSON.parse(sessionStorage.getItem('js_session_user'));
    if (!user) return;
    let points = parseInt(localStorage.getItem(`js_points_${user.email}`) || "1500");
    if (points < 500) {
      alert("Insufficient loyalty points balance.");
      return;
    }
    points -= 500;
    localStorage.setItem(`js_points_${user.email}`, points.toString());
    renderLoyaltyPoints(user);

    const coupons = JSON.parse(localStorage.getItem('js_coupons')) || [];
    coupons.push({ code: "ROYAL1500", discount: "₹1,500 Off", start: new Date().toISOString().split('T')[0], status: "Active" });
    localStorage.setItem('js_coupons', JSON.stringify(coupons));
    
    alert("Discount code ROYAL1500 unlocked and added to available coupons!");
    initDashboardTables();
  });

  document.getElementById('btn-redeem-1000')?.addEventListener('click', () => {
    const user = JSON.parse(sessionStorage.getItem('js_session_user'));
    if (!user) return;
    let points = parseInt(localStorage.getItem(`js_points_${user.email}`) || "1500");
    if (points < 1000) {
      alert("Insufficient loyalty points balance.");
      return;
    }
    points -= 1000;
    localStorage.setItem(`js_points_${user.email}`, points.toString());
    renderLoyaltyPoints(user);

    const coupons = JSON.parse(localStorage.getItem('js_coupons')) || [];
    coupons.push({ code: "ROYAL3000", discount: "₹3,000 Off", start: new Date().toISOString().split('T')[0], status: "Active" });
    localStorage.setItem('js_coupons', JSON.stringify(coupons));
    
    alert("Discount code ROYAL3000 unlocked and added to available coupons!");
    initDashboardTables();
  });

  // Coupon Creator Form
  document.getElementById('coupon-creator-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('new-coupon-code').value.toUpperCase().trim();
    const discount = document.getElementById('new-coupon-discount').value.trim();
    const start = document.getElementById('new-coupon-start').value;

    const coupons = JSON.parse(localStorage.getItem('js_coupons')) || [];
    coupons.push({ code, discount, start, status: "Active" });
    localStorage.setItem('js_coupons', JSON.stringify(coupons));

    alert(`Coupon Code ${code} created successfully!`);
    e.target.reset();
    initDashboardTables();
  });

});

