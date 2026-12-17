import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto as UpdateCategoryDto } from './dto/update-category.dto';
import { Repository } from 'typeorm';
import { Product } from '../products/product.entity'
import { isNumberObject } from 'util/types';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category) private repo: Repository<Category>,
    ) {} 

    async create(dto: CreateCategoryDto): Promise<Category> {
        if (await this.repo.exists({ where: { name: dto.name } })) {
            throw new ConflictException('Category with this name already exists');
        }
        return this.repo.save(this.repo.create(dto));
    }

    findAll(): Promise<Category[]> {
        return this.repo.find({ order: { id: 'ASC' } });
    }

    async findOne(id: number): Promise<Category> {
        const category = await this.repo.findOneBy({ id });
        if (!category) {
            throw new NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
    }

    async update(id: number, dto: UpdateCategoryDto): Promise<Category> {
        const category = await this.findOne(id);
        return this.repo.save(Object.assign(category, dto));
    }
    
    async remove(id: number): Promise<void> {
        const category = await this.findOne(id);
        await this.repo.remove(category);
    }

    async getSummary() {
        const rows = await this.repo
        .createQueryBuilder('c')
        .leftJoin('c.products','p')
        .select('c.id','categoryId')
        .addSelect('c.name','categoryName')
        .addSelect('COUNT(p.id)','productCount')
        .addSelect('COALESCE(SUM(p.price * p.stock), 0)', 'totalStockValue')
        .groupBy('c.id')
        .addGroupBy('c.name')
        .orderBy('c.id','ASC')
        .getRawMany();

        return rows.map((r) => ({
            categoryId: r.categoryId,
            categoryName: r.categoryName,
            productCount: Number(r.productCount),
            totalStockValue: Number(r.totalStockValue),
        }))
    }
}
