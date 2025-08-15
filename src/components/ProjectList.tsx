import { useEffect } from 'react';
import { useStore } from '../store';
import { getProjects } from '../api/apiClient';
import { useNavigate } from 'react-router-dom';
import { formatDate, formatStatus } from '../utils/format';
import { Loader } from "@shadcn/ui/loader";

export default function ProjectList() {
  const projects = useStore((s) => s.projects);
  const setProjects = useStore((s) => s.setProjects);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const data = await getProjects();
      setProjects(data.projects);
    })();
  }, [setProjects]);

  if (!projects.length) return <div className="flex justify-center items-center h-32"><Loader /> Loading projects...</div>;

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
          {projects.map((project) => (
            <tr
              key={project.id}
              className="cursor-pointer hover:bg-muted"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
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
