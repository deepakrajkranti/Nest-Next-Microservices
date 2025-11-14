import { Controller, Post, Body, Get, Param, Put } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('orders')
export class OrderController {
  constructor(private readonly svc: OrderService) {}

  @Post()
  async create(@Body() body: any) {
    return this.svc.create(body);
  }

  @Get()
  findAll() { return this.svc.findAll(); }

  @Get(':id')
  findOne(@Param('id') id:string) { return this.svc.findOne(id); }

  @Put(':id/status')
  updateStatus(@Param('id') id:string, @Body() body:{status:string}) {
    return this.svc.updateStatus(id, "Created" as any);
  }
}
