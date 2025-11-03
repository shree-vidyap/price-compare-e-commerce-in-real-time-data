export default function ComparisonGrid({ results }) {
  if (!results || results.length === 0) return null;
  return (
    <div className="grid grid-cols-3 gap-6">
      {results.map((r) => (
        <div key={r.source + r.url} className="p-4 border border-gray-200 dark:border-neutral-800 rounded hover:shadow bg-white dark:bg-neutral-800">
          <img src={r.image} alt={r.title} className="w-full h-40 object-cover rounded" />
          <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">{r.source}</div>
          <div className="font-medium mt-1 text-gray-900 dark:text-gray-100">{r.title}</div>
          <div className="mt-2 text-lg font-semibold text-gray-900 dark:text-gray-100">₹{Number(r.price).toLocaleString('en-IN')}</div>
          <div className="mt-1 text-sm text-gray-700 dark:text-gray-200">⭐ {r.rating || 0}</div>
          <a href={r.url} target="_blank" rel="noreferrer" className="inline-block mt-3 px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black">Buy</a>
        </div>
      ))}
    </div>
  );
}


