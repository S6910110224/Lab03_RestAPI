import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './product.entity';
import { Http2ServerRequest } from 'http2';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly service: ProductsService) {}

    @Post()
    create(@Body() dto: CreateProductDto): Promise<Product> {
        return this.service.create(dto);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findone(@Param('id',ParseIntPipe) id: number) {
        return this.service.findOne(id);
    }

    @Patch(':id')
    update(@Param('id',ParseIntPipe) id: number, @Body() dto: CreateProductDto) {
        return this.service.update(id, dto);
    }

    @Patch(':id/stock')
    adjustStock(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: AdjustStockDto,
    ) {
        return this.service.adjustStock(id, dto)
    }
    

    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id',ParseIntPipe) id: number) {
        return this.service.remove(id);
    }

    @Get()
    findAll(@Query('category', new  ParseIntPipe({ optional :true})) categoryId?: number) {
        return this.service.findAll(categoryId)
    }
}
