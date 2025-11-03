import { useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import ComparisonGrid from '../components/ComparisonGrid.jsx';
import { api, API_BASE } from '../services/api.js';
import { useAuth } from '../store/auth.js';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const { token } = useAuth();

  async function onSearch(q) {
    setLoading(true);
    setQuery(q);
    try {
      const { data } = await api.get(`${API_BASE}/api/search`, { params: { q } });
      setResults(data.results || []);
    } finally {
      setLoading(false);
    }
  }

  async function saveComparison() {
    if (!token) { alert('Login to save'); return; }
    const title = prompt('Enter a title for this comparison:', query || 'My Comparison');
    if (!title) return;
    const { data } = await api.post(`${API_BASE}/api/user/save-comparison`, { title, query, results }, { headers: { Authorization: `Bearer ${localStorage.getItem('pc_token')}` } });
    const link = `${window.location.origin}/share/${data.shortId}`;
    navigator.clipboard.writeText(link);
    alert('Saved! Share link copied to clipboard.');
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center mt-8">
        <SearchBar onSearch={onSearch} />
      </div>
      {loading && <div className="text-center">Loading...</div>}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Results for: {query}</h2>
            <div className="flex gap-3">
              <button onClick={() => onSearch(query)} className="px-3 py-2 rounded border">Compare Again</button>
              <button onClick={() => { const u = window.location.href; navigator.clipboard.writeText(u); alert('Link copied!'); }} className="px-3 py-2 rounded border">Copy Page Link</button>
              <button onClick={saveComparison} className="px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black">Save Comparison</button>
            </div>
          </div>
          <ComparisonGrid results={results} />
        </div>
      )}
    </div>
  );
}


