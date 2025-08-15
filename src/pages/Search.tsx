import { useParams } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';
import { useStore } from '../store';

export default function Search() {
  const { id } = useParams();
  const searchResults = useStore((s) => s.searchResults);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Search Results</h2>
      <ul>
        {searchResults.map((hit, idx) => (
          <li key={idx} className="mb-2">
            <div>File: {hit.file}</div>
            <div>Line: {hit.line}</div>
            <pre className="bg-gray-900 text-white p-2 rounded">{hit.snippet}</pre>
          </li>
        ))}
      </ul>
    </div>
  );
}
