import { Column, CreateDateColumn, Entity, JoinColumn, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Category } from '../categories/category.entity';
import { ManyToOne } from 'typeorm/decorator/relations/ManyToOne.js';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column('numeric',{
    precision: 10,
    scale: 2,
    transformer: { to : (v: number) => v, from: (v: string) => parseFloat(v) },
    })
    price: number;

  @Column({ type: 'int', default: 0 })
    stock: number;

  @CreateDateColumn() 
    createdAt: Date;

  @ManyToOne(() => Category, (category: Category) => category.products,{
    nullable: true, 
    onDelete: 'SET NULL' 
    })
    @JoinColumn({ name: 'categoryId' })
    category: Category | null;
}