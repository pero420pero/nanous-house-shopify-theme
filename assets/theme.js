/* ============================================================
   NANOU'S HOUSE – Shopify Theme JS
   ============================================================ */

// ── Cart badge sync ──
function updateCartBadge(count) {
  document.querySelectorAll('#cart-count').forEach(el => { el.textContent = count; });
}

// ── Add to cart (Shopify AJAX API) ──
function addToCart(variantId, btn) {
  btn.classList.add('loading');
  btn.textContent = 'Ajout...';

  fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: variantId, quantity: 1 })
  })
    .then(r => r.json())
    .then(() => fetch('/cart.js'))
    .then(r => r.json())
    .then(cart => {
      updateCartBadge(cart.item_count);
      btn.textContent = 'Ajouté ✓';
      setTimeout(() => {
        btn.classList.remove('loading');
        btn.textContent = 'Ajouter au panier';
      }, 1800);
    })
    .catch(() => {
      btn.classList.remove('loading');
      btn.textContent = 'Erreur – réessayer';
    });
}

// ── Wishlist (localStorage) ──
function toggleWishlist(btn, productId) {
  const key = 'nanous_wishlist';
  let list = JSON.parse(localStorage.getItem(key) || '[]');
  const idx = list.indexOf(productId);

  if (idx === -1) {
    list.push(productId);
    btn.classList.add('active');
  } else {
    list.splice(idx, 1);
    btn.classList.remove('active');
  }
  localStorage.setItem(key, JSON.stringify(list));
}

// Restore wishlist state on load
(function restoreWishlist() {
  const list = JSON.parse(localStorage.getItem('nanous_wishlist') || '[]');
  list.forEach(id => {
    document.querySelectorAll(`[data-product-id="${id}"]`).forEach(el => {
      el.classList.add('active');
    });
  });
})();

// ── Sticky header shadow ──
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (!header) return;
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 16px rgba(0,0,0,.12)'
    : '0 1px 8px rgba(0,0,0,.06)';
}, { passive: true });
