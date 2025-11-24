import { Routes } from '@angular/router';
import {TaskList} from './components/task-list/task-list';
import {Home} from './components/home/home';
import {TaskDetail} from './components/task-detail/task-detail';
import {Layout} from './components/layout/layout';

export const routes: Routes = [
  {
    path:'',
    component: Layout,
    children: [
      { path: 'tasks', component: TaskList },
      { path: '', component: Home },
      { path: 'tasks/:index', component: TaskDetail },
    ]
  }

];
