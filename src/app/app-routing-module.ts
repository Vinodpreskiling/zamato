import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { About } from './about/about';
import { Galary } from './galary/galary';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Veg } from './veg/veg';
import { Nonveg } from './nonveg/nonveg';
import { Drinks } from './drinks/drinks';
import { Landing } from './landing/landing';

// import { Landing } from './landing/landing';  // only if you have it

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'gallery', component: Galary },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'veg', component: Veg },
  { path: 'nonveg', component: Nonveg },
  { path: 'drinks', component: Drinks },
  { path: 'landing', component: Landing },


  // { path: 'landing', component: Landing }, // only if exists

  { path: '', component: Home }   // default page
  // OR
  // { path: '', redirectTo: 'home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }