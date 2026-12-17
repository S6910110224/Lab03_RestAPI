import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './category.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { get } from 'http';

@Controller('categories')
export class CategoriesController {
    constructor(private readonly service: CategoriesService) {}

    @Post()
    create(@Body() dto: CreateCategoryDto): Promise<Category> {
        return this.service.create(dto);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get('summary')
    getSummary() {
        return this.service.getSummary();
    }
    
    @Get(':id')
    findone(@Param('id',ParseIntPipe) id: number) {
        return this.service.findOne(id);
    }

    @Patch(':id')
    update(@Param('id',ParseIntPipe) id: number, @Body() dto: UpdateCategoryDto) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id',ParseIntPipe) id: number) {
        return this.service.remove(id);
    }


}



