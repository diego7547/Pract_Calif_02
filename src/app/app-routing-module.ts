import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { NotFound } from './view/auth/not-found/not-found';
import { authGuard } from './guards/auth-guard';

const routes: Routes = [
  {
    path:"", component: Layout,
    canActivate: [authGuard],   
    children:[
      {
        path:'pages',
        loadChildren:() => import('./view/pages/pages-module')
          .then(m => m.PagesModule)
      }
    ]
  },
  { path:"not-found", component: NotFound },
  {
    path:'login',
    loadChildren:()=>import('./view/auth/auth-module')
      .then(m => m.AuthModule)
  },
  { path: '**', redirectTo: 'login' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
