import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import axios from 'axios';

export type OrderItem = { productId: string; qty: number; priceAtPurchase: number; name?: string };
export type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  customer: { name: string; email: string; gender?: string };
  createdAt: string;
  status: 'CREATED'|'PAID'|'SHIPPED'|'CANCELLED';
};

@Injectable()
export class OrderService {
  private orders: Order[] = [];
  private productServiceUrl = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

  async create(orderPayload: { items: {productId:string, qty:number}[], customer:any }) {
    if (!orderPayload.items || orderPayload.items.length===0) throw new BadRequestException('No items');
    // validate products by calling product service
    const itemDetails = await Promise.all(orderPayload.items.map(async it => {
      const res = await axios.get(`${this.productServiceUrl}/products/${it.productId}`);
      const p = res.data;
      return { productId: p.id, qty: it.qty, priceAtPurchase: p.price, name: p.name };
    }));

    const total = itemDetails.reduce((s,i)=>s + i.qty * i.priceAtPurchase, 0);
    const id = (Math.random()*1000000|0).toString();
    const order = { id, items: itemDetails, total, customer: orderPayload.customer, createdAt: new Date().toISOString(), status: 'CREATED' as Order['status'] }; ;
    this.orders.push(order);
    return order;
  }

  findAll() { return this.orders; }

  findOne(id:string) {
    const o = this.orders.find(x=>x.id===id);
    if (!o) throw new NotFoundException('Order not found');
    return o;
  }

  updateStatus(id:string, status: Order['status']) {
    const idx = this.orders.findIndex(x=>x.id===id);
    if (idx===-1) throw new NotFoundException('Order not found');
    this.orders[idx].status = status;
    return this.orders[idx];
  }
}
