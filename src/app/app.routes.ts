import { Routes } from '@angular/router';

import { PostDetailComponent } from './pages/post-detail/post-detail.component';
import { PostListComponent } from './pages/post-list/post-list.component';

export const routes: Routes = [
  {
    path: '',
    component: PostListComponent,
    title: 'Angular Blog'
  },
  {
    path: 'posts/:id',
    component: PostDetailComponent,
    title: 'Detalhes do post'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
