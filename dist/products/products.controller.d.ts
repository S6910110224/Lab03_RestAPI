import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './product.entity';
import { AdjustStockDto } from './dto/adjust-stock.dto';
export declare class ProductsController {
    private readonly service;
    constructor(service: ProductsService);
    create(dto: CreateProductDto): Promise<Product>;
    findone(id: number): Promise<Product>;
    update(id: number, dto: CreateProductDto): Promise<Product>;
    adjustStock(id: number, dto: AdjustStockDto): Promise<Product | Product[]>;
    remove(id: number): Promise<void>;
}
