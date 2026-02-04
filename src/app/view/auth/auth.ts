import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
 usuario: string = '';
  password: string = '';

  ingresar() {
    if(this.usuario === 'ADMIN' && this.password === 'ADMIN'){
      localStorage.setItem("user","ADMIN");
      this.router.navigate(['/pages/productos']);
    }
  }

  constructor(private router:Router){}
}
