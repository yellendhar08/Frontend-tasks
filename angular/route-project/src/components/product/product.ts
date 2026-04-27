import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileService } from '../../share/profile-service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
})
export class Product implements OnInit {

  products: any[] = [];

  constructor(private service: ProfileService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getUsers().subscribe((res: any) => {
      this.products = res.slice(0, 6);
    });
  }

  add() {
    const newProduct = {
      title: 'Water bottle',
      price: 25,
      description: 'water product',
      categoryId: 2,
      images: ['https://t3.ftcdn.net/jpg/07/86/76/06/360_F_786760607_IwcScz3k7Efj42i1S7mnewhWQXrhAa0o.jpg']
    };

    this.service.addUser(newProduct).subscribe((res: any) => {
      this.products.unshift(res); // real API returns created object
    });
  }

  update(id: number) {
    this.service.updateUser(id, {
      title: 'Updated Product'
    }).subscribe(() => {
      this.products = this.products.map(p =>
        p.id === id ? { ...p, title: 'Updated Product' } : p
      );
    });
  }

  delete(id: number) {
    this.service.deleteUser(id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== id);
    });
  }
}