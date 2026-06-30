import { Routes } from '@angular/router';
import { Home } from './dashboard/home/home';
import { About } from './dashboard/about/about';
import { Project } from './dashboard/project/project';
import { Contact } from './dashboard/contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'project', component: Project },
  { path: 'contact', component: Contact },
];
