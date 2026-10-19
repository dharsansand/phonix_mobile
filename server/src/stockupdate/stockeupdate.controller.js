import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Dependencies,
  Bind,
  UseGuards,
} from '@nestjs/common';
import { StockUpdateService } from './stcokupdate.service';
import { AuthGuard } from '../users/auth.guard';

@Controller('stock-update')
@Dependencies(StockUpdateService)
@UseGuards(AuthGuard)
export class StockUpdateController {
  constructor(stockUpdateService) {
    this.stockUpdateService = stockUpdateService;
  }
  @Post()
  @Bind(Body())
  async createStockUpdate(body) {
    return await this.stockUpdateService.create(body);
  }

  @Get()
  async getAllStockUpdates() {
    return await this.stockUpdateService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  async getSingleStockUpdate(id) {
    return await this.stockUpdateService.findOne(id);
  }

  @Put(':id')
  @Bind(Param('id'), Body())
  async updateStockUpdate(id, body) {
    return await this.stockUpdateService.update(id, body);
  }

  @Delete(':id')
  @Bind(Param('id'))
  async deleteStockUpdate(id) {
    return await this.stockUpdateService.delete(id);
  }
}
