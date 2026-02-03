import {AfterViewInit, Component, ViewChild,inject} from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatTableDataSource} from '@angular/material/table';

import products from '../../../core/utils/Products.json';
import { MatDialog } from '@angular/material/dialog';
import { ProductosModel } from './productos-model/productos-model';
import { ProductosService } from '../../../core/service/productos/productos-service';
import Swal from 'sweetalert2';

interface Producto {
  id: number;
}

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
})
export class Productos   implements AfterViewInit {

    readonly dialog = inject(MatDialog);
   isLoadingResults = false;
  productos!: MatTableDataSource<any[]>;

  columnsHorario = [
    { label: 'id', dataKey: 'id', def: 'id' },
    { label: 'title', dataKey: 'title', def: 'title' },
    { label: 'category', dataKey: 'category', def: 'category' },
    { label: 'price', dataKey: 'price', def: 'price' },
    { label: 'image', dataKey: 'image', def: 'image' },


    
  ];

  tableDisplayColumns!: string[];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private productosService:ProductosService) {
    this.productosService.findAll().subscribe({
    next: (data:any) => {
      this.tableDisplayColumns = this.columnsHorario.map(c => c.def);
      this.tableDisplayColumns.push('actions');
      this.productos = new MatTableDataSource(this.isLoading(data.products));
      this.productos.paginator = this.paginator;
      this.isLoadingResults = true;
      this.productos.sort = this.sort;
    },
    error: () => {
      this.isLoadingResults = false;
    }
  });
  }

  ngAfterViewInit(): void {
      this.isLoadingResults = true;
   this.productosService.findAll().subscribe({
    next: (data:any) => {
      this.tableDisplayColumns = this.columnsHorario.map(c => c.def);
      this.tableDisplayColumns.push('actions');
      this.productos = new MatTableDataSource(this.isLoading(data.products));
      this.productos.paginator = this.paginator;
      this.isLoadingResults = true;
      this.productos.sort = this.sort;
    },
    error: () => {
      this.isLoadingResults = false;
    }
  });


  }

  eliminar(producto: any) {
 Swal.fire({
    title: '¿Eliminar producto?',
    text: 'Esta acción no se puede deshacer',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#d33',
  }).then((result) => {

    if (result.isConfirmed) {

      // 👉 aquí llamas a tu servicio
      this.productosService.delete(producto.id).subscribe(() => {

        Swal.fire({
          title: 'Eliminado',
          text: 'El producto fue eliminado correctamente',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });

       this.isLoadingResults = true;
   this.productosService.findAll().subscribe({
    next: (data:any) => {
      this.tableDisplayColumns = this.columnsHorario.map(c => c.def);
      this.tableDisplayColumns.push('actions');
      this.productos = new MatTableDataSource(this.isLoading(data.products));
      this.productos.paginator = this.paginator;
      this.isLoadingResults = true;
      this.productos.sort = this.sort;
    },
    error: () => {
      this.isLoadingResults = false;
    }
  });


      });

    }

  });
  }

  edit(producto: Producto) {
    const dialogRef = this.dialog.open(ProductosModel,{
      data: {producto,state:1},
    });
  }

   openDialog() {
    const dialogRef = this.dialog.open(ProductosModel,{
      data:{state:0}
    });

    
  }

  

   

  isLoading(data:any[]):any[]{
    return data.map((productos)=>({
      ...productos,
      image:productos.images
      


      
    }))
  }

  
}