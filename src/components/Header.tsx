import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Input } from "@shadcn/ui/input";
import { Button } from "@shadcn/ui/button";

export default function Header() {
  const projects = useStore((s) => s.projects);
  const currentProject = useStore((s) => s.currentProject);
  const setCurrentProject = useStore((s) => s.setCurrentProject);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-background border-b">
      <div className="flex items-center gap-2">
        <select
          className="border rounded px-2 py-1"
          value={currentProject?.id || ''}
          onChange={e => {
            const proj = projects.find(p => p.id === e.target.value);
            setCurrentProject(proj || null);
            if (proj) navigate(`/projects/${proj.id}`);
          }}
        >
          <option value="">Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2">
        <Input
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button
          onClick={() => {
            if (currentProject) navigate(`/projects/${currentProject.id}/search?q=${encodeURIComponent(search)}`);
          }}
        >Search</Button>
      </div>
      <Button variant="outline" onClick={() => {/* TODO: open settings modal */}}>Settings</Button>
    </header>
  );
}
