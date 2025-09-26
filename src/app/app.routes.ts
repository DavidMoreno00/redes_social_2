import { Routes } from '@angular/router';
import { Home } from '../home/home';   
import { LoginComponent } from '../login/login';
import { Perfil } from '../perfil/perfil';   //importar componente perfil

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  },
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'home', 
    component: Home
  },
  {
    path: 'perfil',
    component: Perfil
  }
];
