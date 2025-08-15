import { useStore } from '../store';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import FileEditor from './FileEditor';
import Terminal from './Terminal';
import IndexingProgress from './IndexingProgress';

export default function ProjectDetail() {
  const { id } = useParams();
  const currentProject = useStore((s) => s.currentProject);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileTree, setFileTree] = useState<any[]>([]); // TODO: use FileNode type

  useEffect(() => {
    // TODO: fetch file tree from backend
    setFileTree([
      { name: 'src', type: 'folder', children: [
        { name: 'main.tsx', type: 'file', path: 'src/main.tsx' },
        { name: 'App.tsx', type: 'file', path: 'src/App.tsx' },
      ]},
      { name: 'README.md', type: 'file', path: 'README.md' },
    ]);
  }, [id]);

  return (
    <div className="flex h-full">
      <aside className="w-64 bg-muted p-4 border-r overflow-auto">
        <h3 className="font-bold mb-2">Files</h3>
        <ul>
          {fileTree.map((node) => (
            node.type === 'folder' ? (
              <li key={node.name} className="mb-2">
                <div className="font-semibold">{node.name}</div>
                <ul className="ml-4">
                  {node.children?.map((child: any) => (
                    <li
                      key={child.path}
                      className={`cursor-pointer ${selectedFile === child.path ? 'bg-primary text-white' : ''}`}
                      onClick={() => setSelectedFile(child.path)}
                    >
                      {child.name}
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li
                key={node.path}
                className={`cursor-pointer ${selectedFile === node.path ? 'bg-primary text-white' : ''}`}
                onClick={() => setSelectedFile(node.path)}
              >
                {node.name}
              </li>
            )
          ))}
        </ul>
      </aside>
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-4">
          {selectedFile ? (
            <FileEditor projectId={id!} filePath={selectedFile} />
          ) : (
            <div>Select a file to view/edit</div>
          )}
        </div>
        <div className="flex gap-4 p-4 border-t">
          <div className="w-1/2">
            <Terminal />
          </div>
          <div className="w-1/2">
            <IndexingProgress />
          </div>
        </div>
      </main>
    </div>
  );
}
