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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const category_entity_1 = require("./category.entity");
const typeorm_2 = require("typeorm");
let CategoriesService = class CategoriesService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async create(dto) {
        if (await this.repo.exists({ where: { name: dto.name } })) {
            throw new common_1.ConflictException('Category with this name already exists');
        }
        return this.repo.save(this.repo.create(dto));
    }
    findAll() {
        return this.repo.find({ order: { id: 'ASC' } });
    }
    async findOne(id) {
        const category = await this.repo.findOneBy({ id });
        if (!category) {
            throw new common_1.NotFoundException(`Category with ID ${id} not found`);
        }
        return category;
    }
    async update(id, dto) {
        const category = await this.findOne(id);
        return this.repo.save(Object.assign(category, dto));
    }
    async remove(id) {
        const category = await this.findOne(id);
        await this.repo.remove(category);
    }
    async getSummary() {
        const rows = await this.repo
            .createQueryBuilder('c')
            .leftJoin('c.products', 'p')
            .select('c.id', 'categoryId')
            .addSelect('c.name', 'categoryName')
            .addSelect('COUNT(p.id)', 'productCount')
            .addSelect('COALESCE(SUM(p.price * p.stock), 0)', 'totalStockValue')
            .groupBy('c.id')
            .addGroupBy('c.name')
            .orderBy('c.id', 'ASC')
            .getRawMany();
        return rows.map((r) => ({
            categoryId: r.categoryId,
            categoryName: r.categoryName,
            productCount: Number(r.productCount),
            totalStockValue: Number(r.totalStockValue),
        }));
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map