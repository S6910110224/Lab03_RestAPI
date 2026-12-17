import { BadRequestException, Injectable } from '@nestjs/common';
import { Product } from './product.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { NotFoundException } from '@nestjs/common/exceptions/not-found.exception.js';
import { Category } from '../categories/category.entity';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product) private repo: Repository<Product>,
        @InjectRepository(Category) private categoryRepo: Repository<Category>
    ) {}

    async create(dto: CreateProductDto): Promise<Product> {
        const category = await this.resolvecategory(dto.categoryId);
        return this.repo.save(this.repo.create({ ...dto, ...(category && { category }) }));
    }

    findAll(): Promise<Product[]> {
        return this.repo.find({ relations: { category: true }, order: { id: 'ASC' } });
    }
    
    private async resolvecategory(categoryId?: number): Promise<Category | null> {
        if (categoryId === undefined) return null;
        const category = await this.categoryRepo.findOneBy({ id: categoryId });
        if (!category) {
            throw new NotFoundException(`Category with ID ${categoryId} not found`);
        }
        return category;
    }

    async findOne(id: number): Promise<Product> {
        const product = await this.repo.findOne({where: { id }, relations: { category: true }});
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async update(id: number, dto: UpdateProductDto): Promise<Product> {
        const category = await this.resolvecategory(dto.categoryId);
        const product = await this.findOne(id);
        Object.assign(product, dto);
        if (category) {
            product.category = category;
        }
        return this.repo.save(product);
        }

    async remove(id: number): Promise<void> {
        const product = await this.findOne(id);
        await this.repo.remove(product);
    }
        async adjustStock(id:number,dto:AdjustStockDto) {
        const result = await this.repo
        .createQueryBuilder()
        .update(Product)
        .set({stock: () => 'stock + :qty'})
        .where('id = :id AND stock + :qty >= 0',{id , qty: dto.quantity})
        .execute();
        if (result.affected === 0) {
            const product = await this.repo.findOneBy({id})
            if (!product) throw new NotFoundException('Product ${id} not found')
            throw new BadRequestException(
            'Insufficient stock: have ${product.stock}, change ${dto.quantity}'
            );
        return this.findOne(id);
        }

        this.findAll(categoryId?: number) {
            return this.repo.find({
                where: categoryId ? { category: { id : categoryId }} : {},
                retlations: {category:true},
                order: {id: 'ASC'}
            })
        }
    }
}
