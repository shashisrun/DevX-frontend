import { create } from 'zustand';
import { Project, IndexingTask, SearchResult, DiffResult, WebSocketEvent } from '../types';

interface State {
  currentProject: Project | null;
  projects: Project[];
  openFiles: string[];
  indexingTasks: IndexingTask[];
  searchResults: SearchResult[];
  diffResults: DiffResult[];
  logs: string[];
  wsLogs: WebSocketEvent[];
  setCurrentProject: (project: Project | null) => void;
  setProjects: (projects: Project[]) => void;
  setOpenFiles: (files: string[]) => void;
  setIndexingTasks: (tasks: IndexingTask[]) => void;
  setSearchResults: (results: SearchResult[]) => void;
  setDiffResults: (results: DiffResult[]) => void;
  addLog: (log: string) => void;
  addWsLog: (event: WebSocketEvent) => void;
}

export const useStore = create<State>((set) => ({
  currentProject: null,
  projects: [],
  openFiles: [],
  indexingTasks: [],
  searchResults: [],
  diffResults: [],
  logs: [],
  wsLogs: [],
  setCurrentProject: (project) => set({ currentProject: project }),
  setProjects: (projects) => set({ projects }),
  setOpenFiles: (files) => set({ openFiles: files }),
  setIndexingTasks: (tasks) => set({ indexingTasks: tasks }),
  setSearchResults: (results) => set({ searchResults: results }),
  setDiffResults: (results) => set({ diffResults: results }),
  addLog: (log) => set((state) => ({ logs: [...state.logs, log] })),
  addWsLog: (event) => set((state) => ({ wsLogs: [...state.wsLogs, event] })),
}));
