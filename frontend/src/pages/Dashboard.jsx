import { useEffect, useState } from 'react';
import { api, API_BASE } from '../services/api.js';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchItems() {
    setLoading(true);
    try {
      const { data } = await api.get(`${API_BASE}/api/user/get-comparisons`, { headers: { Authorization: `Bearer ${localStorage.getItem('pc_token')}` } });
      setItems(data.items || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchItems(); }, []);

  async function remove(id) {
    await api.delete(`${API_BASE}/api/user/delete-comparison/${id}`, { headers: { Authorization: `Bearer ${localStorage.getItem('pc_token')}` } });
    fetchItems();
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Saved Comparisons</h1>
      {loading ? (
        <div>Loading...</div>
      ) : items.length === 0 ? (
        <div>No saved comparisons yet.</div>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it._id} className="p-4 border rounded flex items-center justify-between">
              <div>
                <div className="font-medium">{it.title}</div>
                <div className="text-sm text-gray-500">{new Date(it.createdAt).toLocaleString()} • {it.query}</div>
              </div>
              <div className="flex gap-3">
                <a href={`/share/${it.shortId}`} className="px-3 py-2 rounded border">Open Share</a>
                <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/share/${it.shortId}`); alert('Copied!'); }} className="px-3 py-2 rounded border">Copy Link</button>
                <button onClick={() => remove(it._id)} className="px-3 py-2 rounded bg-red-600 text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


