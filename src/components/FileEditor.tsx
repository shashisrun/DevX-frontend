import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { readFile, writeFile } from '../api/apiClient';
// @ts-ignore
import MonacoEditor from 'react-monaco-editor';

interface FileEditorProps {
  projectId: string;
  filePath: string;
}

export default function FileEditor({ projectId, filePath }: FileEditorProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await readFile(projectId, filePath);
      setContent(data.content);
      setLoading(false);
    })();
  }, [projectId, filePath]);

  const handleSave = async () => {
    setSaving(true);
    await writeFile(projectId, filePath, content);
    setSaving(false);
    // TODO: show toast
  };

  if (loading) return <div>Loading file...</div>;

  return (
    <div className="flex flex-col h-full">
      <MonacoEditor
        width="100%"
        height="400"
        language="typescript"
        theme="vs-dark"
        value={content}
        onChange={setContent}
        options={{ fontSize: 14, minimap: { enabled: false } }}
      />
      <button
        className="mt-2 px-4 py-2 bg-primary text-white rounded"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}
