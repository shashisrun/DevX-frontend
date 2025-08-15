import { useStore } from '../store';
import { useRef } from 'react';

export default function DiffViewer() {
  const diffs = useStore((s) => s.diffResults);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="p-4 overflow-auto resize-y max-h-[60vh]">
      <h2 className="text-xl font-bold mb-4">Diff Viewer</h2>
      {diffs.map((diff, idx) => (
        <div key={idx} className="mb-4">
          <div className="font-mono text-sm mb-2">{diff.file}</div>
          <pre className="bg-muted text-xs p-2 rounded overflow-x-auto">
            {diff.changes.map((change, cidx) => (
              <div
                key={cidx}
                className={
                  change.type === 'add'
                    ? 'text-green-600'
                    : change.type === 'remove'
                    ? 'text-red-600'
                    : 'text-yellow-600'
                }
              >
                {change.type === 'add' ? '+' : change.type === 'remove' ? '-' : '~'} {change.content}
              </div>
            ))}
          </pre>
        </div>
      ))}
    </div>
  );
}
