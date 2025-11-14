import { Injectable, NotFoundException } from '@nestjs/common';

export type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  tags?: string[];
};

@Injectable()
export class ProductService {
  private products: Product[] = [];

  create(product: Omit<Product,'id'>) {
    const id = (Math.random()*1000000|0).toString();
    const p = { id, ...product };
    this.products.push(p);
    return p;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string) {
    const p = this.products.find(x => x.id === id);
    if (!p) throw new NotFoundException('Product not found');
    return p;
  }

  update(id: string, update: Partial<Product>) {
    const idx = this.products.findIndex(x => x.id === id);
    if (idx === -1) throw new NotFoundException('Product not found');
    this.products[idx] = { ...this.products[idx], ...update };
    return this.products[idx];
  }

  remove(id: string) {
    const idx = this.products.findIndex(x => x.id === id);
    if (idx === -1) throw new NotFoundException('Product not found');
    const removed = this.products.splice(idx,1)[0];
    return removed;
  }
}
