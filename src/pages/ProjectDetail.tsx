import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { useStore } from '../store';

export default function ProjectDetail() {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ['project', id],
    queryFn: async () => {
      const res = await api.get(`/projects/${id}`);
      return res.data;
    },
  });
  const setCurrentProject = useStore((s) => s.setCurrentProject);
  if (data) setCurrentProject(data.project);

  if (isLoading) return <div>Loading project...</div>;
  if (error) return <div>Error loading project</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">{data.project.name}</h2>
      {/* TODO: File tree, Monaco editor, xterm.js terminal */}
      <div>File tree and editor coming soon...</div>
    </div>
  );
}
