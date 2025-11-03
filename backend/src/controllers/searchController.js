import { getCache, setCache } from '../utils/cache.js';
import { fetchSerpShopping } from '../providers/serpProvider.js';

// Mock providers simulate external API/scrape results
const PROVIDERS = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital', 'Tata Cliq', 'Snapdeal'];

function mockResult(query, source, idx) {
  const basePrice = Math.floor(1000 + (query.length * 50) + idx * 123);
  const variance = Math.floor((Math.random() * 200) - 100);
  return {
    source,
    title: `${query} - ${source} Edition`,
    price: Math.max(99, basePrice + variance),
    rating: Math.round((3 + Math.random() * 2) * 10) / 10,
    image: `https://picsum.photos/seed/${encodeURIComponent(source + query)}/200/200`,
    url: `https://www.${source.toLowerCase().replace(/\s+/g, '')}.com/search?q=${encodeURIComponent(query)}`
  };
}

export async function searchProducts(req, res, next) {
  try {
    const q = (req.query.q || '').toString().trim();
    if (!q) return res.status(400).json({ message: 'Query q required' });

    const cacheKey = `search:${q.toLowerCase()}`;
    const cached = getCache(cacheKey);
    if (cached) {
      if (process.env.SERPAPI_KEY && cached.provider !== 'serp') {
        // Ignore old mock cache when realtime is enabled
      } else {
        return res.json({ query: q, provider: cached.provider || 'cache', results: cached.results || cached });
      }
    }

    let provider = 'mock';
    let results = null;

    if (process.env.SERPAPI_KEY) {
      try {
        const serpResults = await fetchSerpShopping(q);
        provider = 'serp';
        results = Array.isArray(serpResults) ? serpResults : [];
      } catch (e) {
        return next(e);
      }
    } else {
      const selected = PROVIDERS.slice(0, 6);
      results = selected.map((p, i) => mockResult(q, p, i));
    }

    // Sort by price ascending for consistency
    results.sort((a, b) => a.price - b.price);

    setCache(cacheKey, { provider, results }, 5 * 60 * 1000);
    res.json({ query: q, provider, results });
  } catch (err) {
    next(err);
  }
}

export async function suggestions(req, res, next) {
  try {
    const q = (req.query.q || '').toString().trim().toLowerCase();
    if (!q) return res.json({ suggestions: [] });
    const seeds = ['iPhone 15', 'Samsung Galaxy', 'Dell Laptop', 'Sony Headphones', 'Canon EOS', 'Boat Airdopes'];
    const filtered = seeds.filter((s) => s.toLowerCase().includes(q)).slice(0, 5);
    res.json({ suggestions: filtered });
  } catch (err) {
    next(err);
  }
}


