import { useEffect, useRef, useState } from 'react';
import { api, API_BASE } from '../services/api.js';

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    window.addEventListener('click', onClick);
    return () => window.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    const id = setTimeout(async () => {
      if (!q.trim()) { setSuggestions([]); return; }
      const { data } = await api.get(`${API_BASE}/api/suggestions`, { params: { q } });
      setSuggestions(data.suggestions || []);
      setOpen(true);
    }, 200);
    return () => clearTimeout(id);
  }, [q]);

  return (
    <div className="relative" ref={boxRef}>
      <div className="flex">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && q.trim()) onSearch(q.trim()); }}
          placeholder="Search a product (e.g., iPhone 15)"
          className="w-[600px] px-4 py-3 rounded-l border border-gray-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 outline-none"
        />
        <button onClick={() => q.trim() && onSearch(q.trim())} className="px-6 rounded-r bg-black text-white dark:bg-white dark:text-black">Search</button>
      </div>
      {open && suggestions.length > 0 && (
        <div className="absolute z-10 mt-1 w-[600px] bg-white dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded shadow">
          {suggestions.map((s) => (
            <button key={s} onClick={() => { setQ(s); setOpen(false); onSearch(s); }} className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-neutral-700">
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


