import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { formatDate, formatStatus } from '../utils/format';
import { useStore } from '../store';

export default function ProjectList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const res = await api.get('/projects');
      return res.data;
    },
  });
  const setProjects = useStore((s) => s.setProjects);
  if (data) setProjects(data.projects);

  if (isLoading) return <div>Loading projects...</div>;
  if (error) return <div>Error loading projects</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Projects</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {(data?.projects ?? []).map((project: import('../types').Project) => (
            <tr key={project.id}>
              <td>{project.name}</td>
              <td>{formatStatus(project.status)}</td>
              <td>{formatDate(project.lastUpdated)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
