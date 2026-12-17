import { Category } from '../categories/category.entity';
export declare class Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    createdAt: Date;
    category: Category | null;
}
