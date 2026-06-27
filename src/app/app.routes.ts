import { Routes } from '@angular/router';
import { Login } from './login/login';

import { Body } from './body/body';
import { Signup } from './signup/signup';
import { Application } from './application/application';
import { Profile } from './profile/profile';

export const routes: Routes = [
     { path: 'body', component: Body },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
   { path: 'application', component: Application },
    { path: 'profile', component: Profile },
  { path: '', redirectTo: '/', pathMatch: 'full' }
];
