import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { PageNotFoundComponent } from './features/auth/page-not-found/page-not-found.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: 'users-list',
    loadComponent: () =>
      import('./features/user/users-list/users-list.component').then(
        (m) => m.UsersListComponent,
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'social-media',
    loadComponent: () =>
      import('./features/settings/social-media/social-media.component').then(
        (m) => m.SocialMediaComponent,
      ),
    canActivate: [AuthGuard],
  },

  { path: '**', component: PageNotFoundComponent },
];
