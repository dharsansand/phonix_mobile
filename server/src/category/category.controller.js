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
import { CategoryService } from './category.service.js';
import { AuthGuard } from '../users/auth.guard.js';

@Controller('category')
@Dependencies(CategoryService)
export class CategoryController {
  constructor(categoryService) {
    this.categoryService = categoryService;
  }

  @UseGuards(AuthGuard)
  @Post()
  @Bind(Body())
  async createCategory(body) {
    return await this.categoryService.create(body);
  }

  @Get()
  async getAllCategories() {
    return await this.categoryService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  async getSingleCategory(id) {
    return await this.categoryService.findOne(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  @Bind(Param('id'), Body())
  async updateCategory(id, body) {
    return await this.categoryService.update(id, body);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  @Bind(Param('id'))
  async deleteCategory(id) {
    return await this.categoryService.delete(id);
  }
}