import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';

export default function SearchResults() {
  const searchResults = useStore((s) => s.searchResults);
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Search Results</h2>
      <ul>
        {searchResults.map((hit, idx) => (
          <li
            key={idx}
            className="mb-2 p-2 border rounded cursor-pointer hover:bg-muted"
            onClick={() => navigate(`/projects/${hit.projectId}/file?path=${encodeURIComponent(hit.file)}`)}
          >
            <div className="font-mono text-xs">File: {hit.file}</div>
            <div className="text-xs">Line: {hit.line}</div>
            <pre className="bg-muted text-xs p-2 rounded">
              <span className="bg-yellow-200 text-black">{hit.snippet}</span>
            </pre>
          </li>
        ))}
      </ul>
    </div>
  );
}
