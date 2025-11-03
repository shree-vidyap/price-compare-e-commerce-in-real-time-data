import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, API_BASE } from '../services/api.js';
import ComparisonGrid from '../components/ComparisonGrid.jsx';

export default function ShareView() {
  const { shortId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`${API_BASE}/api/user/share/${shortId}`);
        setItem(data.item);
        if (data.item?.query) document.title = `Compare: ${data.item.query}`;
      } finally { setLoading(false); }
    })();
  }, [shortId]);

  if (loading) return <div>Loading...</div>;
  if (!item) return <div>Not found</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{item.title}</h1>
          <div className="text-gray-500">Query: {item.query}</div>
        </div>
        <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} className="px-3 py-2 rounded border">Copy Share Link</button>
      </div>
      <ComparisonGrid results={item.results || []} />
    </div>
  );
}


