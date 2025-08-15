import { useStore } from '../store';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function IndexingProgress() {
  const tasks = useStore((s) => s.indexingTasks);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-2">Indexing Progress</h3>
      {tasks.map((task) => (
        <div key={task.id} className="mb-4">
          <div className="flex items-center gap-2">
            <span>{task.status}</span>
            <progress value={task.progress} max={100} className="w-32 h-2" />
            <button
              className="ml-2 text-xs text-muted hover:text-primary"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              {expanded ? 'Hide Logs' : 'Show Logs'}
            </button>
          </div>
          {expanded && (
            <pre className="bg-muted text-xs p-2 mt-2 rounded max-h-40 overflow-auto">
              {task.logs.join('\n')}
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
