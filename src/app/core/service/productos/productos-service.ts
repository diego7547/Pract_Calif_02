import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
    constructor(private http:HttpClient) { }

    findAll(){
    return this.http.get<any[]>(`https://dummyjson.com/products`);
  }

   update(producto:any){
    return this.http.put(`https://dummyjson.com/products/${producto.id}`,{
        title: producto.title,
        price:producto.price,
      category: producto.category,
      image: producto.image
    });
  }
}
