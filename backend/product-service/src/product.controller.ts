import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ProductService, Product } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly svc: ProductService) {}

  @Post()
  create(@Body() body: Partial<Product>) {
    // basic validation
    if (!body.name || typeof body.price !== 'number') {
      return { error: 'name and price required (price number)' };
    }
    return this.svc.create({
      name: body.name,
      description: body.description || '',
      price: body.price,
      stock: body.stock ?? 0,
      tags: body.tags || [],
    });
  }

  @Get()
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: Partial<Product>) {
    return this.svc.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.svc.remove(id); }
}
