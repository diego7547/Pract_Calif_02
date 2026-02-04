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
    localStorage.clear();
    this.router.navigate(['/login']);
    
    
  }

  constructor(private router:Router){
    
  }
}
