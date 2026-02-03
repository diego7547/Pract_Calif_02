import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductosRoutingModule } from './productos-routing-module';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSortModule } from '@angular/material/sort';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Productos } from './productos';
import { ProductosModel } from './productos-model/productos-model';
import {MatDialogClose, MatDialogContent, MatDialogModule, MatDialogTitle} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';


/**
 * @title Data table with sorting, pagination, and filtering.
 */

@NgModule({
  declarations: [
    Productos,
    ProductosModel
  ],
  imports: [
    CommonModule,
    ProductosRoutingModule,
     ReactiveFormsModule,
    MatTableModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatButtonModule,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle
  ]
})
export class ProductosModule { }
