import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'pedidos-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  isAuthenticated$: Observable<boolean>

  constructor(private auth: AuthService, private router: Router) {
    this.isAuthenticated$ = this.auth.isAuthenticated$;
  }
  
  logout(){
    this.auth.logout()
    this.router.navigate(['/login'])
  }
}
