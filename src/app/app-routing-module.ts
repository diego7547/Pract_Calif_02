import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { NotFound } from './view/auth/not-found/not-found';

const routes: Routes = [
  {
    path:"",component:Layout,
    children:[
      {path:'pages',loadChildren:() => import('./view/pages/pages-module').then(m => m.PagesModule)}
    ]
  },
  {path:"not-found",component:NotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
