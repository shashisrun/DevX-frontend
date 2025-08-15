// Global types for AI Coding Assistant frontend

export interface Project {
  id: string;
  name: string;
  status: 'idle' | 'indexing' | 'ready' | 'error';
  lastUpdated: string;
}

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

export interface IndexingTask {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  progress: number;
  logs: string[];
}

export interface SearchResult {
  file: string;
  line: number;
  snippet: string;
}

export interface DiffResult {
  file: string;
  changes: Array<{
    line: number;
    type: 'add' | 'remove' | 'modify';
    content: string;
  }>;
}

export interface WebSocketEvent {
  type: string;
  payload: unknown;
}
