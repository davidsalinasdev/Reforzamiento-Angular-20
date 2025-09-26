import { Injectable } from '@angular/core';

/*
Una interfaz es un contrato que define la forma que debe tener un objeto.
Especifica qué propiedades debe tener un objeto y qué tipos de datos deben ser.
*/
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class Producto {
  private products: Product[] = [
    {
      id: 1,
      name: 'Moto 1',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 100,
      image: '/img/honda-traffic.jpg'
    },
    {
      id: 2,
      name: 'Moto 2',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 200,
      image: '/img/honda-transalp.jpg'
    },
    {
      id: 3,
      name: 'Moto 3',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 300,
      image: '/img/kawasaky 600.jpg'
    },
    {
      id: 4,
      name: 'Moto 4',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 400,
      image: '/img/kawasaky-kx250.jpg'
    },
    {
      id: 5,
      name: 'Moto 5',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 500,
      image: '/img/suzuki-1200.jpg'
    },
    {
      id: 6,
      name: 'Moto 6',
      description: 'lorem ipsum dolor sit amet consectetur adipisicing elit',
      price: 600,
      image: '/img/suzuki-gixxer-sf-720.jpg'
    }

  ]
  constructor() { }

  // Metodo que retorna todos los productos para servir componentes
  getProducts(): Product[] {
    return this.products;
  }

}

