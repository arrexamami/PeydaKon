export function createAd(ad, ads) {
  const id = globalThis.crypto?.randomUUID?.() || `ad-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return [{ ...ad, id, isMine: true, createdAt: new Date().toISOString() }, ...ads];
}

export function updateAd(id, changes, ads) {
  return ads.map((ad) => ad.id === id && ad.isMine ? { ...ad, ...changes, id, isMine: true } : ad);
}

export function deleteAd(id, ads) {
  return ads.filter((ad) => !(ad.id === id && ad.isMine));
}

export function findAd(id, ads) {
  return ads.find((ad) => ad.id === id);
}
