import { Component, signal } from '@angular/core';

export interface Item {
  id: number;
  name: string;
  price: number;
  isInStock: boolean;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('directives');

   items: Item[] = [
    { id: 1, name: 'Chair', price: 40, isInStock: true },
    { id: 2, name: 'Table', price: 75, isInStock: false },
    { id: 3, name: 'Lamp', price: 25, isInStock: true },
    { id: 4, name: 'Sofa', price: 120, isInStock: false },
    { id: 5, name: 'Cupboard' ,price: 22 , isInStock: true},
    { id: 6, name: 'Torch' ,price: 51 , isInStock: true},

  ];

  toggleStockStatus(item: Item): void {
    item.isInStock = !item.isInStock;
  }
}
