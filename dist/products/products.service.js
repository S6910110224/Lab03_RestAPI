"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const product_entity_1 = require("./product.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const not_found_exception_js_1 = require("@nestjs/common/exceptions/not-found.exception.js");
const category_entity_1 = require("../categories/category.entity");
let ProductsService = class ProductsService {
    repo;
    categoryRepo;
    constructor(repo, categoryRepo) {
        this.repo = repo;
        this.categoryRepo = categoryRepo;
    }
    async create(dto) {
        const category = await this.resolvecategory(dto.categoryId);
        return this.repo.save(this.repo.create({ ...dto, ...(category && { category }) }));
    }
    findAll() {
        return this.repo.find({ relations: { category: true }, order: { id: 'ASC' } });
    }
    async resolvecategory(categoryId) {
        if (categoryId === undefined)
            return null;
        const category = await this.categoryRepo.findOneBy({ id: categoryId });
        if (!category) {
            throw new not_found_exception_js_1.NotFoundException(`Category with ID ${categoryId} not found`);
        }
        return category;
    }
    async findOne(id) {
        const product = await this.repo.findOne({ where: { id }, relations: { category: true } });
        if (!product) {
            throw new not_found_exception_js_1.NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }
    async update(id, dto) {
        const category = await this.resolvecategory(dto.categoryId);
        const product = await this.findOne(id);
        Object.assign(product, dto);
        if (category) {
            product.category = category;
        }
        return this.repo.save(product);
    }
    async remove(id) {
        const product = await this.findOne(id);
        await this.repo.remove(product);
    }
    async adjustStock(id, dto) {
        const result = await this.repo
            .createQueryBuilder()
            .update(product_entity_1.Product)
            .set({ stock: () => 'stock + :qty' })
            .where('id = :id AND stock + :qty >= 0', { id, qty: dto.quantity })
            .execute();
        if (result.affected === 0) {
            const product = await this.repo.findOneBy({ id });
            if (!product)
                throw new not_found_exception_js_1.NotFoundException('Product ${id} not found');
            throw new common_1.BadRequestException('Insufficient stock: have ${product.stock}, change ${dto.quantity}');
            return this.findOne(id);
        }
        this.findAll(categoryId ?  : number);
        {
            return this.repo.find({
                where: categoryId ? { category: { id: categoryId } } : {},
                retlations: { category: true },
                order: { id: 'ASC' }
            });
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(product_entity_1.Product)),
    __param(1, (0, typeorm_2.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], ProductsService);
//# sourceMappingURL=products.service.js.map