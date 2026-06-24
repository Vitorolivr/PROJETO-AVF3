import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../services/product.service';
import { IonHeader, IonToolbar, IonTitle, IonContent,
         IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
         IonCardContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBack, chevronForward } from 'ionicons/icons';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
    IonCardContent, IonButton, IonIcon
  ],
})
export class Tab2Page implements OnInit {
  products: Product[] = [];
  currentIndex = 0;

  constructor(private productService: ProductService) {
    addIcons({ chevronBack, chevronForward });
  }

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  get current(): Product | null {
    return this.products[this.currentIndex] || null;
  }

  next() { this.currentIndex++; }
  prev() { this.currentIndex--; }
}