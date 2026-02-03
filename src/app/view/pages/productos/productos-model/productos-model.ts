import { Component, inject, model, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProductosService } from '../../../../core/service/productos/productos-service';
import { idText } from 'typescript';




@Component({
  selector: 'app-productos-model',
  standalone: false,
  templateUrl: './productos-model.html',
  styleUrl: './productos-model.scss',
})
export class ProductosModel implements OnInit{
  imagePreview: string | null = null;
  formData!:FormGroup;

  ngOnInit(): void {
    
      
  }
    readonly dialogRef = inject(MatDialogRef<ProductosModel>);
    readonly data = inject<any>(MAT_DIALOG_DATA);
    


   onNoClick(): void {
        this.dialogRef.close();
  }


  initForm(){
    return this.fb.group({
      id:[''],
     title:[''],
     category:['',[Validators.required]],
     price:['',[Validators.required]],
     image:['',[Validators.required]],

    
    });
    
  }

  constructor(private fb:FormBuilder , private serviceProducto:ProductosService){


    this.formData = this.initForm();
    this.imagePreview = this.data.producto.image;
    


   this.formData?.setValue({
            id:this.data.producto.id,
        title:this.data.producto.title,
        category:this.data.producto.category,
        price:this.data.producto.price,
        image:this.data.producto.image,
      });
    
  }

  submitData(){
     let dataProducto = {
      id : this.formData.get('id')?.value,
      title : this.formData.get('title')?.value,
      category : this.formData.get('category')?.value,
      price : this.formData.get('price')?.value,
      image : this.formData.get('image')?.value,

      
    }
    this.serviceProducto.update(dataProducto).subscribe({
      next:()=>{
        this.onNoClick();
      },
      error:(e)=>{
        console.log(e);
        
      }
    } )
  }

 
}
