import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_REACT_APP_API_BASE_URL,
  withCredentials: true,
});

export const getProjects = async () => {
  const res = await api.get('/projects');
  return res.data;
};

export const getProjectDetails = async (projectId: string) => {
  const res = await api.get(`/projects/${projectId}`);
  return res.data;
};

export const triggerIndex = async (projectId: string) => {
  const res = await api.post(`/projects/${projectId}/index`);
  return res.data;
};

export const performSearch = async (projectId: string, query: string) => {
  const res = await api.get(`/projects/${projectId}/search?q=${encodeURIComponent(query)}`);
  return res.data;
};

export const computeDiff = async (projectId: string, fileA: string, fileB: string) => {
  const res = await api.post(`/projects/${projectId}/diff`, { fileA, fileB });
  return res.data;
};

export const readFile = async (projectId: string, path: string) => {
  const res = await api.get(`/projects/${projectId}/file?path=${encodeURIComponent(path)}`);
  return res.data;
};

export const writeFile = async (projectId: string, path: string, content: string) => {
  const res = await api.post(`/projects/${projectId}/file`, { path, content });
  return res.data;
};
