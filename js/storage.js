import { sampleAds } from './data.js';

const KEYS = { ads: 'peydakon.ads.v1', favorites: 'peydakon.favorites.v1', reports: 'peydakon.reports.v1', requests: 'peydakon.requests.v1' };
export const storageWarnings = [];

function readArray(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) throw new TypeError('Expected an array in local storage');
    return value;
  } catch (error) {
    console.error(`PeydaKon could not read ${key}:`, error);
    storageWarnings.push('بخشی از داده‌های محلی قابل خواندن نبود؛ اطلاعات نمونه نمایش داده شد.');
    return fallback;
  }
}

function writeArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const loadAds = () => readArray(KEYS.ads, sampleAds);
export const loadFavorites = () => readArray(KEYS.favorites, []);
export const loadReports = () => readArray(KEYS.reports, []);
export const loadRequests = () => readArray(KEYS.requests, []);
export const saveAds = (value) => writeArray(KEYS.ads, value);
export const saveFavorites = (value) => writeArray(KEYS.favorites, value);
export const saveReports = (value) => writeArray(KEYS.reports, value);
export const saveRequests = (value) => writeArray(KEYS.requests, value);
