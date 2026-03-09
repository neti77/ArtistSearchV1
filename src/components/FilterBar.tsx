const SUBREDDITS = [
  { label: 'All', value: '' },
  { label: 'Art', value: 'art' },
  { label: 'Digital', value: 'DigitalPainting' },
  { label: 'Concept Art', value: 'conceptart' },
  { label: 'Illustrations', value: 'Illustration' }
];

export function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
      {SUBREDDITS.map((sub) => (
        <button
          key={sub.value}
          onClick={() => onFilterChange(sub.value)}
          className={`px-4 py-2 rounded-full border text-sm whitespace-nowrap ${
            activeFilter === sub.value 
            ? 'bg-black text-white' 
            : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          {sub.label}
        </button>
      ))}
    </div>
  );
}