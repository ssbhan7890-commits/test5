/* ===========================
   EMARAT 5 DARI — admin.js
   =========================== */

const ADMIN_PASSWORD = 'emarat@50222915';
const STORAGE_KEY    = 'emarat_products';
const VISIT_KEY      = 'emarat_visits';

const SAMPLE_PRODUCTS = [
  {
    id: 's1', name: 'کاغذ دیواری لاکچری گل‌دار', category: 'کاغذ دیواری',
    description: 'طرح گل‌دار کلاسیک با رنگ‌بندی گرم و ماندگار. مناسب برای اتاق‌خواب و پذیرایی.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=600&q=80'
  },
  {
    id: 's2', name: 'پرده ولوت مشکی', category: 'پرده',
    description: 'پرده مجلل از جنس ولوت با طراحی مینیمال و مدرن. ضد نور و عایق صدا.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=600&q=80'
  },
  {
    id: 's3', name: 'قرنیز PVC طلایی', category: 'قرنیز',
    description: 'قرنیز با پوشش طلایی مات، مناسب برای فضاهای کلاسیک و مدرن.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'
  },
  {
    id: 's4', name: 'تی وی وال مدرن', category: 'تی وی وال',
    description: 'دیوار تلویزیون با طراحی مدرن و ترکیب چوب و متال، ایجادکننده فضایی لاکچری.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'
  },
  {
    id: 's5', name: 'کاغذ دیواری آبرنگی مینیمال', category: 'کاغذ دیواری',
    description: 'طرح آبرنگی آرام و ملایم با پالت رنگی خاکی. ایده‌آل برای فضاهای مدرن.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
  },
  {
    id: 's6', name: 'پرده رومی کرمی', category: 'پرده',
    description: 'پرده دو لایه رومی با پارچه کرمی شیک. مناسب برای پذیرایی و سالن‌های رسمی.',
    price: 'تماس بگیرید',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&q=80'
  },
];

// ====== AUTH ======
document.getElementById('passwordInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') doLogin();
});

function doLogin() {
  const val = document.getElementById('passwordInput').value.trim();
  if (val === ADMIN_PASSWORD) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminApp').classList.add('show');
    initAdmin();
  } else {
    const err = document.getElementById('loginError');
    err.classList.add('show');
    document.getElementById('passwordInput').value = '';
    setTimeout(() => err.classList.remove('show'), 3000);
  }
}

function doLogout() {
  document.getElementById('adminApp').classList.remove('show');
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('passwordInput').value = '';
}

// ====== DATA ======
function getProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed.length > 0) return parsed;
  }
  return JSON.parse(JSON.stringify(SAMPLE_PRODUCTS));
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function genId() {
  return 'p' + Date.now() + Math.random().toString(36).slice(2, 6);
}

// ====== PAGES ======
const pageTitles = { dashboard: 'داشبورد', products: 'مدیریت محصولات', settings: 'تنظیمات' };

function showPage(name) {
  document.querySelectorAll('.admin-page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.getElementById('pageTitle').textContent = pageTitles[name] || '';

  const items = document.querySelectorAll('.nav-item');
  const map = ['dashboard', 'products', 'settings'];
  items.forEach((item, i) => { if (map[i] === name) item.classList.add('active'); });

  if (name === 'dashboard') renderDashboard();
  if (name === 'products')  renderTable();
  if (name === 'settings')  renderSettings();
}

// ====== DASHBOARD ======
function renderDashboard() {
  const products = getProducts();
  const visits   = parseInt(localStorage.getItem(VISIT_KEY) || '0');

  const cats = {};
  products.forEach(p => { cats[p.category] = (cats[p.category] || 0) + 1; });
  const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0];

  document.getElementById('statsRow').innerHTML = `
    <div class="stat-card">
      <div class="stat-icon green">🛋️</div>
      <div class="stat-text">
        <strong>${products.length}</strong>
        <span>تعداد محصولات</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon gold">👁</div>
      <div class="stat-text">
        <strong>${visits.toLocaleString('fa-IR')}</strong>
        <span>بازدید سایت</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon blue">📦</div>
      <div class="stat-text">
        <strong>${Object.keys(cats).length}</strong>
        <span>دسته‌بندی فعال</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon red">⭐</div>
      <div class="stat-text">
        <strong>${topCat ? topCat[0] : '—'}</strong>
        <span>پرمحصول‌ترین دسته</span>
      </div>
    </div>
  `;

  // Last 5 products
  const recent = [...products].reverse().slice(0, 5);
  document.getElementById('dashTableBody').innerHTML = recent.length
    ? recent.map(p => `
        <tr>
          <td><img class="td-img" src="${p.image || ''}" alt="" onerror="this.style.display='none'" /></td>
          <td><span class="td-name">${p.name}</span></td>
          <td><span class="td-cat">${p.category}</span></td>
          <td><span class="td-price">${p.price || '—'}</span></td>
        </tr>
      `).join('')
    : '<tr class="empty-row"><td colspan="4">محصولی موجود نیست</td></tr>';
}

// ====== PRODUCTS TABLE ======
function renderTable() {
  const products = getProducts();
  const q = (document.getElementById('adminSearch')?.value || '').trim();
  const filtered = q ? products.filter(p => p.name.includes(q) || p.category.includes(q)) : products;
  const body = document.getElementById('productsTableBody');

  if (!body) return;

  body.innerHTML = filtered.length
    ? filtered.map(p => `
        <tr>
          <td><img class="td-img" src="${p.image || ''}" alt="" onerror="this.style.display='none'" /></td>
          <td><span class="td-name">${p.name}</span></td>
          <td><span class="td-cat">${p.category}</span></td>
          <td style="max-width:200px;color:#5a7060;font-size:0.82rem">${p.description?.slice(0, 60) || ''}…</td>
          <td><span class="td-price">${p.price || '—'}</span></td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="openEditModal('${p.id}')">ویرایش</button>
              <button class="del-btn" onclick="askDelete('${p.id}')">حذف</button>
            </div>
          </td>
        </tr>
      `).join('')
    : '<tr class="empty-row"><td colspan="6">محصولی یافت نشد</td></tr>';
}

// ====== SETTINGS ======
function renderSettings() {
  document.getElementById('settingVisits').textContent = (parseInt(localStorage.getItem(VISIT_KEY) || '0')).toLocaleString('fa-IR');
  document.getElementById('settingProducts').textContent = getProducts().length;
}

function clearAllProducts() {
  if (confirm('آیا مطمئنید؟ تمام محصولات پاک می‌شوند.')) {
    localStorage.removeItem(STORAGE_KEY);
    toast('تمام محصولات پاک شدند', true);
    renderSettings();
  }
}

function resetVisits() {
  localStorage.setItem(VISIT_KEY, '0');
  toast('بازدیدها بازنشانی شدند');
  renderSettings();
}

// ====== MODAL ======
let editingId    = null;
let pendingImage = null;

function openAddModal() {
  editingId    = null;
  pendingImage = null;
  document.getElementById('modalTitle').textContent = 'افزودن محصول';
  clearForm();
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openEditModal(id) {
  const p = getProducts().find(x => x.id === id);
  if (!p) return;
  editingId    = id;
  pendingImage = null;
  document.getElementById('modalTitle').textContent = 'ویرایش محصول';
  document.getElementById('fName').value  = p.name  || '';
  document.getElementById('fCat').value   = p.category || '';
  document.getElementById('fPrice').value = p.price || '';
  document.getElementById('fDesc').value  = p.description || '';
  document.getElementById('fImgUrl').value = (!p.image?.startsWith('data:')) ? (p.image || '') : '';

  const preview = document.getElementById('imgPreview');
  const area    = document.getElementById('imgUploadArea');
  if (p.image) {
    preview.src = p.image;
    area.classList.add('has-img');
  } else {
    preview.src = '';
    area.classList.remove('has-img');
  }

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function clearForm() {
  ['fName', 'fCat', 'fPrice', 'fDesc', 'fImgUrl'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('imgPreview').src = '';
  document.getElementById('imgUploadArea').classList.remove('has-img');
  document.getElementById('fImgFile').value = '';
}

function handleImgUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast('حجم فایل بیش از ۵ مگابایت است', true); return; }
  const reader = new FileReader();
  reader.onload = e => {
    pendingImage = e.target.result;
    document.getElementById('imgPreview').src = pendingImage;
    document.getElementById('imgUploadArea').classList.add('has-img');
    document.getElementById('fImgUrl').value = '';
  };
  reader.readAsDataURL(file);
}

function handleUrlInput(input) {
  const url = input.value.trim();
  if (url) {
    document.getElementById('imgPreview').src = url;
    document.getElementById('imgUploadArea').classList.add('has-img');
    pendingImage = null;
  } else {
    document.getElementById('imgPreview').src = '';
    document.getElementById('imgUploadArea').classList.remove('has-img');
  }
}

function saveProduct() {
  const name = document.getElementById('fName').value.trim();
  const cat  = document.getElementById('fCat').value;
  if (!name) { toast('نام محصول الزامی است', true); return; }
  if (!cat)  { toast('دسته‌بندی را انتخاب کنید', true); return; }

  const imgUrl   = document.getElementById('fImgUrl').value.trim();
  const imageVal = pendingImage || imgUrl || '';

  const product = {
    id:          editingId || genId(),
    name,
    category:    cat,
    price:       document.getElementById('fPrice').value.trim() || 'تماس بگیرید',
    description: document.getElementById('fDesc').value.trim(),
    image:       imageVal,
  };

  const products = getProducts();
  if (editingId) {
    const idx = products.findIndex(p => p.id === editingId);
    if (idx > -1) products[idx] = product;
    toast('محصول ویرایش شد ✔');
  } else {
    products.push(product);
    toast('محصول جدید اضافه شد ✔');
  }

  saveProducts(products);
  closeModal();
  renderTable();
  renderDashboard();
}

// ====== DELETE ======
let pendingDeleteId = null;

function askDelete(id) {
  pendingDeleteId = id;
  document.getElementById('confirmModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeConfirm() {
  pendingDeleteId = null;
  document.getElementById('confirmModal').classList.remove('open');
  document.body.style.overflow = '';
}

function confirmDelete() {
  if (!pendingDeleteId) return;
  const products = getProducts().filter(p => p.id !== pendingDeleteId);
  saveProducts(products);
  closeConfirm();
  renderTable();
  renderDashboard();
  toast('محصول حذف شد');
}

// ====== TOAST ======
function toast(msg, isError = false) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast' + (isError ? ' error' : '');
  el.innerHTML = `<span>${isError ? '❌' : '✅'}</span> ${msg}`;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

// ====== KEYBOARD ======
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeConfirm(); }
});

// ====== INIT ======
function initAdmin() {
  renderDashboard();
}
