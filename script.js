/* ===========================
   EMARAT 5 DARI — script.js
   =========================== */

// ====== PRELOADER ======
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initReveal();
  }, 2200);
});

// ====== VISIT COUNTER ======
(function() {
  let count = parseInt(localStorage.getItem('emarat_visits') || '0') + 1;
  localStorage.setItem('emarat_visits', count);
  document.getElementById('visitCount').textContent = count.toLocaleString('fa-IR');
})();

// ====== CUSTOM CURSOR ======
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .product-card, .cat-card, .chip').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width  = '54px';
    cursorRing.style.height = '54px';
    cursorRing.style.borderColor = 'var(--gold)';
    cursorRing.style.opacity = '0.8';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'var(--green-300)';
    cursorRing.style.opacity = '0.5';
  });
});

// ====== HEADER SCROLL ======
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 60);
});

// ====== MOBILE NAV ======
const menuToggle  = document.getElementById('menuToggle');
const mobileNav   = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileNavClose');
const mobileOverlay = document.getElementById('mobileOverlay');

function openNav()  { mobileNav.classList.add('open'); mobileOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeNav() { mobileNav.classList.remove('open'); mobileOverlay.classList.remove('open'); document.body.style.overflow = ''; }

menuToggle.addEventListener('click', openNav);
mobileClose.addEventListener('click', closeNav);
mobileOverlay.addEventListener('click', closeNav);
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', closeNav));

// ====== PRODUCTS ======
const SAMPLE_PRODUCTS = [
  {
    id: 's1',
    name: 'کاغذ دیواری لاکچری گل‌دار',
    category: 'کاغذ دیواری',
    description: 'طرح گل‌دار کلاسیک با رنگ‌بندی گرم و ماندگار. مناسب برای اتاق‌خواب و پذیرایی.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&q=80'
  },
  {
    id: 's2',
    name: 'پرده ولوت مشکی',
    category: 'پرده',
    description: 'پرده مجلل از جنس ولوت با طراحی مینیمال و مدرن. ضد نور و عایق صدا.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=600&q=80'
  },
  {
    id: 's3',
    name: 'قرنیز PVC طلایی',
    category: 'قرنیز',
    description: 'قرنیز با پوشش طلایی مات، مناسب برای فضاهای کلاسیک و مدرن.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'
  },
  {
    id: 's4',
    name: 'تی وی وال مدرن',
    category: 'تی وی وال',
    description: 'دیوار تلویزیون با طراحی مدرن و ترکیب چوب و متال، ایجادکننده فضایی لاکچری.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'
  },
  {
    id: 's5',
    name: 'کاغذ دیواری آبرنگی مینیمال',
    category: 'کاغذ دیواری',
    description: 'طرح آبرنگی آرام و ملایم با پالت رنگی خاکی. ایده‌آل برای فضاهای مدرن.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
  },
  {
    id: 's6',
    name: 'پرده رومی کرمی',
    category: 'پرده',
    description: 'پرده دو لایه رومی با پارچه کرمی شیک. مناسب برای پذیرایی و سالن‌های رسمی.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80'
  },
];

function getProducts() {
  const saved = localStorage.getItem('emarat_products');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.length > 0) return parsed;
  }
  return SAMPLE_PRODUCTS;
}

let currentFilter = 'all';
let currentSearch = '';

function renderProducts() {
  const products = getProducts();
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('emptyState');

  let filtered = products.filter(p => {
    const matchCat    = currentFilter === 'all' || p.category === currentFilter;
    const matchSearch = !currentSearch || p.name.includes(currentSearch) || p.description.includes(currentSearch);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="animation-delay:${i * 0.07}s" onclick="openModal('${p.id}')">
      <div class="product-img-wrap">
        <img class="product-img" src="${p.image || 'https://via.placeholder.com/600x400/1f5c3e/ffffff?text=' + encodeURIComponent(p.name)}" alt="${p.name}" loading="lazy" />
        <span class="product-badge">${p.category}</span>
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">${p.price || 'تماس بگیرید'}</span>
          <button class="product-btn" onclick="event.stopPropagation(); openModal('${p.id}')">مشاهده</button>
        </div>
      </div>
    </div>
  `).join('');
}

window.filterByCategory = function(cat) {
  currentFilter = cat;
  // Update chips
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.filter === cat);
  });
  // Update cat cards
  document.querySelectorAll('.cat-card').forEach(c => {
    c.style.transform = c.dataset.cat === cat ? 'translateY(-6px)' : '';
  });
  renderProducts();
  // Scroll to products
  if (cat !== 'all') {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

document.getElementById('searchInput').addEventListener('input', e => {
  currentSearch = e.target.value.trim();
  renderProducts();
});

// ====== MODAL ======
function openModal(id) {
  const product = getProducts().find(p => p.id === id);
  if (!product) return;

  document.getElementById('modalImg').src   = product.image || 'https://via.placeholder.com/600x400/1f5c3e/ffffff';
  document.getElementById('modalImg').alt   = product.name;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalCat').textContent  = product.category;
  document.getElementById('modalDesc').textContent = product.description;
  document.getElementById('modalPrice').textContent = product.price || 'تماس بگیرید';

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('productModal').addEventListener('click', e => {
  if (e.target === document.getElementById('productModal')) closeModal();
});

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeNav(); }
});

// ====== SCROLL REVEAL ======
function initReveal() {
  const sections = document.querySelectorAll('.categories-section, .products-section, .about-section, .contact-section');
  sections.forEach(s => s.querySelectorAll('.cat-card, .product-card, .about-inner, .contact-card, .feature-item').forEach(el => el.classList.add('reveal')));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ====== INIT ======
renderProducts();
