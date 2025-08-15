import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ProjectList = lazy(() => import('./pages/ProjectList'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Indexing = lazy(() => import('./pages/Indexing'));
const Search = lazy(() => import('./pages/Search'));
const DiffViewer = lazy(() => import('./pages/DiffViewer'));

export const routes: RouteObject[] = [
  {
    path: '/projects',
    element: <ProjectList />,
  },
  {
    path: '/projects/:id',
    element: <ProjectDetail />,
  },
  {
    path: '/projects/:id/indexing',
    element: <Indexing />,
  },
  {
    path: '/projects/:id/search',
    element: <Search />,
  },
  {
    path: '/projects/:id/diff',
    element: <DiffViewer />,
  },
];
