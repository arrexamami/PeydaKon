import { categories, cities } from './data.js';
import { loadAds, loadFavorites, loadReports, loadRequests, saveAds, saveFavorites, saveReports, saveRequests, storageWarnings } from './storage.js';
import { createAd, updateAd, deleteAd, findAd } from './ads.js';
import { filterAds } from './search.js';
import { categoryLabel, categoryEmoji, renderCategoryTiles, renderAdCards, renderDashboard, renderDetail, showToast } from './ui.js';

const state = { ads: loadAds(), favorites: new Set(loadFavorites()), reports: loadReports(), requests: loadRequests() };
const $ = (selector) => document.querySelector(selector);
const listingGrid = $('#listing-grid');
const adDialog = $('#ad-dialog');
const reportDialog = $('#report-dialog');
const detailDialog = $('#detail-dialog');
let activeCategory = '';

function fillSelect(select, items, firstLabel) {
  select.innerHTML = `<option value="">${firstLabel}</option>` + items.map((item) => `<option value="${item.id}">${item.label}</option>`).join('');
}
function fillCities(select, firstLabel) {
  select.innerHTML = `<option value="">${firstLabel}</option>` + cities.map((city) => `<option value="${city}">${city}</option>`).join('');
}
function currentFilters() {
  return { query: $('#filter-query').value, category: activeCategory || $('#filter-category').value, city: $('#filter-city').value, type: $('#filter-type').value };
}
function render() {
  const visible = filterAds(state.ads, currentFilters());
  const counts = Object.fromEntries(categories.map((category) => [category.id, state.ads.filter((ad) => ad.category === category.id).length]));
  renderCategoryTiles($('#category-grid'), counts, activeCategory);
  renderAdCards(listingGrid, visible, state.favorites);
  $('#results-count').textContent = `${visible.length.toLocaleString('fa-IR')} آگهی`;
  $('#empty-state').hidden = visible.length > 0;
  listingGrid.hidden = visible.length === 0;
  const uniqueCities = new Set(state.ads.map((ad) => ad.city));
  $('#hero-total').textContent = state.ads.length.toLocaleString('fa-IR');
  $('#stat-total').textContent = state.ads.length.toLocaleString('fa-IR');
  $('#stat-cities').textContent = uniqueCities.size.toLocaleString('fa-IR');
  $('#stat-favorites').textContent = state.favorites.size.toLocaleString('fa-IR');
  renderDashboard(state.ads, state.favorites, state.reports, state.requests);
}
function persist(action, successMessage) {
  try { action(); render(); if (successMessage) showToast(successMessage); return true; }
  catch (error) { console.error('PeydaKon local storage operation failed:', error); showToast('ذخیره‌سازی در این مرورگر انجام نشد. فضای ذخیره‌سازی را بررسی کن.', 'error'); return false; }
}
function openAdDialog(type = 'lost', ad = null) {
  const form = $('#ad-form');
  form.reset();
  $('#ad-id').value = ad?.id || '';
  $('#ad-type').value = ad?.type || type;
  $('#ad-category').value = ad?.category || 'other';
  $('#ad-title').value = ad?.title || '';
  $('#ad-description').value = ad?.description || '';
  $('#ad-city').value = ad?.city || '';
  $('#ad-location').value = ad?.location || '';
  $('#ad-date').value = ad?.date || new Date().toISOString().slice(0, 10);
  $('#ad-emoji').value = ad?.emoji || categoryEmoji(ad?.category || 'other');
  $('#ad-dialog-title').textContent = ad ? 'ویرایش آگهی' : type === 'found' ? 'ثبت آگهی پیدا شده' : 'ثبت آگهی گمشده';
  adDialog.showModal();
}
function openDetail(id) {
  const ad = findAd(id, state.ads);
  if (!ad) { showToast('این آگهی دیگر در دسترس نیست.', 'error'); return; }
  renderDetail($('#detail-content'), ad, state.ads, state.favorites.has(id));
  if (!detailDialog.open) detailDialog.showModal();
}
function openReport(id) {
  const ad = findAd(id, state.ads);
  if (!ad) { showToast('آگهی پیدا نشد.', 'error'); return; }
  $('#report-form').reset();
  $('#report-ad-id').value = id;
  $('#report-ad-title').textContent = `گزارش برای: ${ad.title}`;
  reportDialog.showModal();
}
function toggleFavorite(id) {
  const next = new Set(state.favorites);
  const added = !next.has(id);
  if (added) next.add(id); else next.delete(id);
  if (persist(() => { saveFavorites([...next]); state.favorites = next; }, added ? 'آگهی به علاقه‌مندی‌ها اضافه شد.' : 'آگهی از علاقه‌مندی‌ها حذف شد.')) {
    if (detailDialog.open) openDetail(id);
  }
}
function handleAction(button) {
  const { action, id } = button.dataset;
  if (!action || !id) return;
  if (action === 'detail') openDetail(id);
  if (action === 'edit') { const ad = findAd(id, state.ads); if (ad?.isMine) { detailDialog.close(); openAdDialog(ad.type, ad); } }
  if (action === 'report') openReport(id);
  if (action === 'favorite') toggleFavorite(id);
  if (action === 'delete') {
    const ad = findAd(id, state.ads);
    if (!ad?.isMine || !window.confirm(`آگهی «${ad.title}» حذف شود؟`)) return;
    const next = deleteAd(id, state.ads);
    if (persist(() => { saveAds(next); state.ads = next; }, 'آگهی حذف شد.')) detailDialog.close();
  }
  if (action === 'request') {
    const ad = findAd(id, state.ads);
    if (!ad) return;
    const next = [{ adId: id, title: ad.title, createdAt: new Date().toISOString() }, ...state.requests];
    persist(() => { saveRequests(next); state.requests = next; }, 'درخواست در همین مرورگر ثبت شد؛ به آگهی‌دهنده ارسال نمی‌شود.');
  }
}

fillSelect($('#filter-category'), categories, 'همه دسته‌ها');
fillSelect($('#ad-category'), categories, 'انتخاب دسته‌بندی');
fillCities($('#filter-city'), 'همه شهرها');
fillCities($('#ad-city'), 'انتخاب شهر');
render();
if (storageWarnings.length) showToast(storageWarnings[0], 'error');

$('#hero-search').addEventListener('submit', (event) => {
  event.preventDefault();
  $('#filter-query').value = $('#hero-query').value;
  render();
  $('#listings').scrollIntoView({ behavior: 'smooth' });
});
$('#filter-form').addEventListener('submit', (event) => event.preventDefault());
$('#filter-query').addEventListener('input', render);
$('#filter-category').addEventListener('change', () => { activeCategory = ''; render(); });
$('#filter-city').addEventListener('change', render);
$('#filter-type').addEventListener('change', render);
$('#reset-filters').addEventListener('click', () => { $('#filter-query').value = ''; $('#hero-query').value = ''; $('#filter-category').value = ''; $('#filter-city').value = ''; $('#filter-type').value = ''; activeCategory = ''; render(); });
$('#empty-reset').addEventListener('click', () => $('#reset-filters').click());
$('#category-grid').addEventListener('click', (event) => {
  const tile = event.target.closest('[data-category]');
  if (!tile) return;
  activeCategory = activeCategory === tile.dataset.category ? '' : tile.dataset.category;
  $('#filter-category').value = activeCategory;
  render();
  $('#listings').scrollIntoView({ behavior: 'smooth' });
});
$('#listing-grid').addEventListener('click', (event) => { const button = event.target.closest('[data-action]'); if (button) handleAction(button); });
$('#detail-content').addEventListener('click', (event) => { const button = event.target.closest('[data-action]'); if (button) handleAction(button); });
$('#ad-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const id = String(formData.get('id') || '');
  const existing = id ? findAd(id, state.ads) : null;
  if (id && !existing?.isMine) { showToast('اجازه ویرایش این آگهی را نداری.', 'error'); return; }
  const draft = { type: String(formData.get('type')), category: String(formData.get('category')), title: String(formData.get('title')).trim(), description: String(formData.get('description')).trim(), city: String(formData.get('city')), location: String(formData.get('location')).trim(), date: String(formData.get('date')), emoji: String(formData.get('emoji')) };
  const next = existing ? updateAd(id, draft, state.ads) : createAd(draft, state.ads);
  const saved = persist(() => { saveAds(next); state.ads = next; }, existing ? 'تغییرات آگهی ذخیره شد.' : 'آگهی با موفقیت ثبت شد.');
  if (saved) adDialog.close();
});
$('#report-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const report = { adId: $('#report-ad-id').value, reason: $('#report-reason').value, note: $('#report-note').value.trim(), createdAt: new Date().toISOString() };
  const next = [report, ...state.reports];
  if (persist(() => { saveReports(next); state.reports = next; }, 'گزارش در این مرورگر ثبت شد؛ به مدیر ارسال نمی‌شود.')) reportDialog.close();
});
document.addEventListener('click', (event) => {
  const opener = event.target.closest('[data-open-ad]');
  if (opener) { openAdDialog(opener.dataset.openAd); $('#main-nav').classList.remove('open'); $('#menu-toggle').setAttribute('aria-expanded', 'false'); }
  const scroller = event.target.closest('[data-scroll]');
  if (scroller) { document.getElementById(scroller.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }); }
  const closer = event.target.closest('[data-close]');
  if (closer) document.getElementById(closer.dataset.close)?.close();
  if (event.target instanceof HTMLDialogElement && event.target.classList.contains('app-dialog')) event.target.close();
});
$('#menu-toggle').addEventListener('click', () => {
  const open = $('#main-nav').classList.toggle('open');
  $('#menu-toggle').setAttribute('aria-expanded', String(open));
});
$('#main-nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) { $('#main-nav').classList.remove('open'); $('#menu-toggle').setAttribute('aria-expanded', 'false'); }
});
