import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {path:"productos",loadChildren:()=>import('./productos/productos-module').then(m => m.ProductosModule)    },
    {path:"reporte",loadChildren:()=>import('./reportes/reportes-module').then(m => m.ReportesModule)    },

]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
