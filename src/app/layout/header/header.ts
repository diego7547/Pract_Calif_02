import { Component, Input } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
 @Input()
  sidenav!:MatSidenav;
  cerrarSesion(){
    // Redirige al usuario a la página de inicio de sesión
    
    
  }

  constructor(private router:Router){
    
  }
}
