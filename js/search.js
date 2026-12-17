export function filterAds(ads, filters = {}) {
  const query = (filters.query || '').trim().toLocaleLowerCase('fa');
  return ads.filter((ad) => {
    const text = `${ad.title} ${ad.description} ${ad.location} ${ad.city}`.toLocaleLowerCase('fa');
    return (!query || text.includes(query))
      && (!filters.category || ad.category === filters.category)
      && (!filters.city || ad.city === filters.city)
      && (!filters.type || ad.type === filters.type);
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function similarAds(ads, selected) {
  return ads.filter((ad) => ad.id !== selected.id && (ad.category === selected.category || ad.city === selected.city))
    .sort((a, b) => Number(b.category === selected.category) - Number(a.category === selected.category))
    .slice(0, 3);
}
