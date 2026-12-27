import { redirect, type RouteObject } from 'react-router';
import { ProjectPage } from './components/ProjectPage/ProjectPage';
import { WorkList } from './components/WorkList/WorkList';
import { projectPath } from './config';

const FRONT_PAGE: string = '..';

/** Every page of a language; an unknown one goes to its front page. */
export const pages: RouteObject[] = [
  { index: true, Component: WorkList },
  { path: projectPath(':id').slice(1), Component: ProjectPage },
  { path: '*', loader: (): Response => redirect(FRONT_PAGE) },
];
