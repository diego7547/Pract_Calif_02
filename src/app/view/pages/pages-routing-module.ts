import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../../guards/auth-guard';

const routes: Routes = [
    {path:"productos",loadChildren:()=>import('./productos/productos-module').then(m => m.ProductosModule) ,  canActivate: [authGuard]
   },
    {path:"reporte",loadChildren:()=>import('./reportes/reportes-module').then(m => m.ReportesModule) ,  canActivate: [authGuard]
   },

]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
