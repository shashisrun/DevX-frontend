import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { useStore } from '../store';

export default function DiffViewer() {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ['diff', id],
    queryFn: async () => {
      const res = await api.get(`/projects/${id}/diff`);
      return res.data;
    },
  });
  const setDiffResults = useStore((s) => s.setDiffResults);
  if (data) setDiffResults(data.diffs);
  const diffs = useStore((s) => s.diffResults);

  if (isLoading) return <div>Loading diffs...</div>;
  if (error) return <div>Error loading diffs</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Diff Viewer</h2>
      {diffs.map((diff, idx) => (
        <div key={idx} className="mb-4">
          <div className="font-mono text-sm mb-2">{diff.file}</div>
          <pre className="bg-gray-900 text-white p-2 rounded overflow-x-auto">
            {diff.changes.map((change, cidx) => (
              <div key={cidx} style={{ color: change.type === 'add' ? 'limegreen' : change.type === 'remove' ? 'red' : 'yellow' }}>
                {change.type === 'add' ? '+' : change.type === 'remove' ? '-' : '~'} {change.content}
              </div>
            ))}
          </pre>
        </div>
      ))}
    </div>
  );
}
