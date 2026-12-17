import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto as UpdateCategoryDto } from './dto/update-category.dto';
import { Repository } from 'typeorm';
export declare class CategoriesService {
    private repo;
    constructor(repo: Repository<Category>);
    create(dto: CreateCategoryDto): Promise<Category>;
    findAll(): Promise<Category[]>;
    findOne(id: number): Promise<Category>;
    update(id: number, dto: UpdateCategoryDto): Promise<Category>;
    remove(id: number): Promise<void>;
    getSummary(): Promise<{
        categoryId: any;
        categoryName: any;
        productCount: number;
        totalStockValue: number;
    }[]>;
}
