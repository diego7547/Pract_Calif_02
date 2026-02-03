import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportesRoutingModule } from './reportes-routing-module';
import { Reportes } from './reportes';
import { NgChartsModule } from 'ng2-charts';


@NgModule({
  declarations: [
    Reportes
  ],
  imports: [
    CommonModule,
    ReportesRoutingModule,
    NgChartsModule 
  ]
})
export class ReportesModule { }
