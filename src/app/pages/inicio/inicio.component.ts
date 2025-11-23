import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  templateUrl: './inicio.component.html'
})
export class InicioComponent {

  constructor(private router: Router) {}

  verProductos() {
    this.router.navigate(['/productos']);
  }
}
