import axios from 'axios';

// Fetch realtime shopping results from SerpAPI (Google Shopping)
// Docs: https://serpapi.com/google-shopping-api
// Required env: SERPAPI_KEY
export async function fetchSerpShopping(query) {
  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) return null; // caller should fallback to mock

  const url = 'https://serpapi.com/search.json';
  const params = {
    engine: 'google_shopping',
    google_domain: 'google.co.in',
    hl: 'en',
    gl: 'in',
    q: query,
    api_key: apiKey
  };

  const { data } = await axios.get(url, { params });
  if (data.error) {
    const err = new Error(`SerpAPI error: ${data.error}`);
    err.status = 502;
    throw err;
  }
  const items = data.shopping_results || [];

  // Normalize into our schema and map to target sources when possible
  const normalized = items.slice(0, 40).map((it) => ({
    source: normalizeSource((it.source || it.store) || 'Shopping', it.link || it.product_link || ''),
    title: it.title || '',
    price: parsePriceToNumber(it.extracted_price ?? it.price),
    rating: it.rating ?? (it.reviews ? 4.0 : 0),
    image: it.thumbnail || '',
    url: it.link || it.product_link || ''
  })).filter((r) => r.price && r.image && r.url && r.title);

  // Score by query relevance and prefer target marketplaces
  const tokens = tokenize(query);
  const scored = normalized.map((r) => {
    const score = relevanceScore(tokens, r.title) + (TARGET_SITES.includes(r.source) ? 1 : 0);
    return { ...r, _score: score };
  });

  // Keep best per source by score (tie-breaker: lower price)
  const bestBySource = new Map();
  for (const r of scored) {
    const prev = bestBySource.get(r.source);
    if (!prev) { bestBySource.set(r.source, r); continue; }
    if (r._score > prev._score || (r._score === prev._score && r.price < prev.price)) {
      bestBySource.set(r.source, r);
    }
  }

  // Build final list: prioritized target sites first (max 6), then other unique sources
  const result = [];
  for (const site of TARGET_SITES) {
    const v = bestBySource.get(site);
    if (v) result.push(v);
    if (result.length >= 6) break;
  }
  if (result.length < 6) {
    for (const [source, v] of bestBySource.entries()) {
      if (TARGET_SITES.includes(source)) continue;
      result.push(v);
      if (result.length >= 6) break;
    }
  }

  // Sort by price ascending for consistency
  result.sort((a, b) => a.price - b.price);
  // Strip internal fields
  return result.map(({ _score, ...rest }) => rest);
}

function parsePriceToNumber(value) {
  if (typeof value === 'number') return value;
  if (!value || typeof value !== 'string') return null;
  const digits = value.replace(/[^0-9.]/g, '');
  const num = Number(digits);
  return Number.isFinite(num) ? Math.round(num) : null;
}

const TARGET_SITES = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital', 'Tata Cliq', 'Snapdeal'];

function normalizeSource(source, url) {
  const u = (url || '').toLowerCase();
  if (u.includes('amazon.')) return 'Amazon';
  if (u.includes('flipkart.')) return 'Flipkart';
  if (u.includes('croma.')) return 'Croma';
  if (u.includes('reliancedigital.')) return 'Reliance Digital';
  if (u.includes('tatacliq.')) return 'Tata Cliq';
  if (u.includes('snapdeal.')) return 'Snapdeal';
  return source;
}

function tokenize(q) {
  return (q || '')
    .toLowerCase()
    .split(/[^a-z0-9+]+/)
    .filter((t) => t && t.length >= 3 && !STOP_WORDS.has(t));
}

function relevanceScore(tokens, title) {
  if (!tokens.length) return 0;
  const tl = (title || '').toLowerCase();
  let count = 0;
  for (const t of tokens) if (tl.includes(t)) count++;
  // Heavier weight when more tokens match
  return count * 2 + (count === tokens.length ? 1 : 0);
}

const STOP_WORDS = new Set(['the','and','with','for','from','inch','inches']);


