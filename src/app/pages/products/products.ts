import { Component } from '@angular/core';
// Utilizamos la interface Product Y la clase Producto(servicio)
import { Product, Producto } from '../../services/producto';


@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  public productos: Product[] = [];

  constructor(private productoService: Producto) { // Inyeccion de dependencias
    this.productos = this.productoService.getProducts();
  }
  // Método para manejar la carga de imágenes
  onImageLoad(event: Event) {
    const img = event.target as HTMLImageElement;
    img.classList.add('loaded');
  }
}
