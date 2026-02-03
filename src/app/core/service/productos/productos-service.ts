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

  add(producto:any){
 return this.http.post(`https://dummyjson.com/products/add`,{
        title: producto.title,
        price:producto.price,
      category: producto.category,
      image: producto.image
    });
  }

  getCategory(){
        return this.http.get<any[]>(`https://dummyjson.com/products/categories`);
  }

  getTotal(){
            return this.http.get<any[]>(`https://dummyjson.com/products/categories`);
  }

  delete(id:any){
            return this.http.delete<any[]>(`https://dummyjson.com/products/${id}`);

  }
}
