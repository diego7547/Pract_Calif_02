import { Component } from '@angular/core';
import { DATANAVBAR } from '../../core/utils/DataNavbar';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  collapse = false;
  navData = DATANAVBAR;
}
