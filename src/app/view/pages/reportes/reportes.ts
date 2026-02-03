import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { ProductosService } from '../../../core/service/productos/productos-service';


@Component({
  selector: 'app-reportes',
  standalone: false,
  templateUrl: './reportes.html',
  styleUrl: './reportes.scss'
})
export class Reportes implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }


  labels: string[] = [
    'Beauty','Fragrances','Furniture','Groceries','Home Decoration',
    'Kitchen Accessories','Laptops','Mens Shirts','Mens Shoes','Mens Watches',
    'Mobile Accessories','Motorcycle','Skin Care','Smartphones','Sports Accessories',
    'Sunglasses','Tablets','Tops','Vehicle','Womens Bags',
    'Womens Dresses','Womens Jewellery','Womens Shoes','Womens Watches'
  ];

  ventasPorCategoria = this.labels.map(() => Math.floor(Math.random() * 500) + 50);
  productosDisponibles = this.labels.map(() => Math.floor(Math.random() * 200) + 10);
  visitasCategoria = this.labels.map(() => Math.floor(Math.random() * 1000) + 100);

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: this.labels,
    datasets: [
      {
        data: this.ventasPorCategoria,
        label: 'Ventas por categoría'
      }
    ]
  };

  barChartType: ChartType = 'bar';

  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: this.labels,
    datasets: [
      {
        data: this.productosDisponibles
      }
    ]
  };

  pieChartType: ChartType = 'pie';

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: this.labels,
    datasets: [
      {
        data: this.visitasCategoria,
        label: 'Visitas por categoría',
        fill: true,
        tension: 0.4
      }
    ]
  };

  lineChartType: ChartType = 'line';

}
