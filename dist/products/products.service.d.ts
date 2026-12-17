import { Product } from './product.entity';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { Category } from '../categories/category.entity';
export declare class ProductsService {
    private repo;
    private categoryRepo;
    constructor(repo: Repository<Product>, categoryRepo: Repository<Category>);
    create(dto: CreateProductDto): Promise<Product>;
    findAll(): Promise<Product[]>;
    private resolvecategory;
    findOne(id: number): Promise<Product>;
    update(id: number, dto: UpdateProductDto): Promise<Product>;
    remove(id: number): Promise<void>;
    adjustStock(id: number, dto: AdjustStockDto): Promise<Product | Product[]>;
}
