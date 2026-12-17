import { categories } from './data.js';
import { similarAds } from './search.js';

const categoryById = new Map(categories.map((category) => [category.id, category]));
export const categoryLabel = (id) => categoryById.get(id)?.label || 'سایر';
export const categoryEmoji = (id) => categoryById.get(id)?.emoji || '📦';

export function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

export function formatDate(value) {
  if (!value) return 'تاریخ نامشخص';
  return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(`${value.slice(0, 10)}T12:00:00`));
}

export function renderCategoryTiles(container, counts, activeCategory = '') {
  container.innerHTML = categories.map((category) => `<button class="category-tile${activeCategory === category.id ? ' active' : ''}" type="button" data-category="${category.id}" aria-pressed="${activeCategory === category.id}"><span class="category-emoji">${category.emoji}</span><strong>${category.label}</strong><small>${counts[category.id] || 0} آگهی</small></button>`).join('');
}

export function renderAdCards(container, ads, favorites) {
  container.innerHTML = ads.map((ad) => {
    const favorite = favorites.has(ad.id);
    const title = escapeHTML(ad.title);
    return `<article class="ad-card"><div class="card-visual"><span class="ad-type-badge ${ad.type === 'lost' ? 'badge-lost' : 'badge-found'}">${ad.type === 'lost' ? 'گمشده' : 'پیدا شده'}</span><button type="button" class="favorite-button${favorite ? ' is-favorite' : ''}" data-action="favorite" data-id="${escapeHTML(ad.id)}" aria-label="${favorite ? 'حذف از علاقه‌مندی' : 'افزودن به علاقه‌مندی'}" aria-pressed="${favorite}">${favorite ? '♥' : '♡'}</button><span class="card-emoji" aria-hidden="true">${escapeHTML(ad.emoji || categoryEmoji(ad.category))}</span></div><div class="card-body"><div class="card-meta"><span class="card-category">${categoryLabel(ad.category)}</span><span>${formatDate(ad.date)}</span></div><h3 class="card-title">${title}</h3><p class="card-description">${escapeHTML(ad.description)}</p><div class="card-location"><span>⌖</span><span>${escapeHTML(ad.city)} · ${escapeHTML(ad.location)}</span></div><div class="card-bottom"><span class="card-date">${ad.type === 'lost' ? 'زمان گم‌شدن' : 'زمان پیدا شدن'}</span><div class="card-actions">${ad.isMine ? `<button type="button" class="mini-action" data-action="edit" data-id="${escapeHTML(ad.id)}">ویرایش</button><button type="button" class="mini-action danger" data-action="delete" data-id="${escapeHTML(ad.id)}">حذف</button>` : `<button type="button" class="mini-action" data-action="report" data-id="${escapeHTML(ad.id)}">گزارش</button>`}<button type="button" class="detail-link" data-action="detail" data-id="${escapeHTML(ad.id)}">جزئیات ←</button></div></div></div></article>`;
  }).join('');
}

export function renderDashboard(ads, favorites, reports, requests) {
  document.querySelector('#dash-my-ads').textContent = ads.filter((ad) => ad.isMine).length.toLocaleString('fa-IR');
  document.querySelector('#dash-favorites').textContent = favorites.size.toLocaleString('fa-IR');
  document.querySelector('#dash-reports').textContent = reports.length.toLocaleString('fa-IR');
  document.querySelector('#dash-requests').textContent = requests.length.toLocaleString('fa-IR');
  const counts = categories.map((category) => ({ ...category, count: ads.filter((ad) => ad.category === category.id).length }));
  const max = Math.max(1, ...counts.map((category) => category.count));
  document.querySelector('#category-bars').innerHTML = counts.map((category) => `<div class="bar-row"><span>${category.label}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(category.count / max * 100)}%"></div></div><span class="bar-count">${category.count.toLocaleString('fa-IR')}</span></div>`).join('');
}

export function renderDetail(container, ad, ads, isFavorite) {
  const similar = similarAds(ads, ad);
  container.innerHTML = `<div class="detail-content-grid"><div class="detail-visual" aria-hidden="true">${escapeHTML(ad.emoji || categoryEmoji(ad.category))}</div><div class="detail-info"><span class="ad-type-badge ${ad.type === 'lost' ? 'badge-lost' : 'badge-found'}">${ad.type === 'lost' ? 'گمشده' : 'پیدا شده'}</span><h2 id="detail-title">${escapeHTML(ad.title)}</h2><div class="detail-tags"><span>${categoryLabel(ad.category)}</span><span>⌖ ${escapeHTML(ad.city)}</span><span>${formatDate(ad.date)}</span></div><p class="detail-description">${escapeHTML(ad.description)}</p><p class="detail-description">محل تقریبی: ${escapeHTML(ad.location)}<br>برای حفظ حریم خصوصی، اطلاعات تماس منتشر نمی‌شود.</p><div class="detail-actions"><button class="button button-primary" type="button" data-action="request" data-id="${escapeHTML(ad.id)}">درخواست ارتباط</button><button class="button button-outline" type="button" data-action="favorite" data-id="${escapeHTML(ad.id)}">${isFavorite ? '♥ ذخیره‌شده' : '♡ ذخیره آگهی'}</button>${ad.isMine ? `<button class="button button-quiet" type="button" data-action="edit" data-id="${escapeHTML(ad.id)}">ویرایش</button>` : `<button class="button button-quiet" type="button" data-action="report" data-id="${escapeHTML(ad.id)}">گزارش آگهی</button>`}</div></div></div>${similar.length ? `<h3 class="similar-title">آگهی‌های مشابه</h3><div class="similar-list">${similar.map((item) => `<button class="similar-chip" type="button" data-action="detail" data-id="${escapeHTML(item.id)}">${escapeHTML(item.title)} · ${escapeHTML(item.city)}</button>`).join('')}</div>` : ''}<p class="privacy-hint" style="margin-top:16px">در این نسخه نمایشی، درخواست ارتباط و گزارش فقط در حافظه محلی همین مرورگر ذخیره می‌شوند و به آگهی‌دهنده یا مدیر ارسال نمی‌شوند.</p>`;
}

export function showToast(message, type = 'success') {
  const region = document.querySelector('#toast-region');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 4200);
}
