import { useParams } from 'react-router-dom';
import { useWebSocket } from '../hooks/useWebSocket';
import { useStore } from '../store';

export default function Indexing() {
  const { id } = useParams();
  useWebSocket(`/ws/projects/${id}/indexing`);
  const tasks = useStore((s) => s.indexingTasks);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Indexing Progress</h2>
      {tasks.map((task) => (
        <div key={task.id} className="mb-2">
          <div>{task.status} - {task.progress}%</div>
          <progress value={task.progress} max={100} />
          <pre className="bg-gray-900 text-white p-2 mt-1 rounded">
            {task.logs.join('\n')}
          </pre>
        </div>
      ))}
    </div>
  );
}
