import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ExploreComponent } from './pages/explore/explore.component';
import { MentorDetailsComponent } from './pages/mentor-details/mentor-details.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { AuthGuard, GuestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'explore', component: ExploreComponent },
  { path: 'mentors', component: ExploreComponent }, // Can be a separate mentor list component
  { path: 'mentor-details/:id', component: MentorDetailsComponent },
  { path: 'mentor-details', component: MentorDetailsComponent }, // Keep existing route for compatibility
  { path: 'login', component: LoginComponent, canActivate: [GuestGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [GuestGuard] },
  
  // Admin routes
  { path: 'dashboard', component: AdminDashboardComponent, canActivate: [AuthGuard], data: { role: 'ADMIN' } },
  
  // TODO: Create these components later
  // { path: 'my-classes', loadComponent: () => import('./pages/my-classes/my-classes.component').then(m => m.MyClassesComponent), canActivate: [AuthGuard] },
  // { path: 'profile', loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent), canActivate: [AuthGuard] },
  
  { path: '**', redirectTo: '' }
];
