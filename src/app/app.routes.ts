import { Routes } from '@angular/router';
import { Board } from './components/board/board';
import { TaskForm } from './components/task-form/task-form';

export const routes: Routes = [
  { path: '', redirectTo: 'board', pathMatch: 'full' },
  { path: 'board', component: Board },
  { path: 'new-task', component: TaskForm }
];
