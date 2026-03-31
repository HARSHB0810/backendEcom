import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { SubCategory } from "./SubCategory";
import { OrderItem } from "./OrderItem";
import { CartItem } from "./CartItem";

@Entity("product")
export class Product {
    @PrimaryGeneratedColumn()
    id!: number

    @Column('text', { nullable: false })
    name!: string

    @Column('text', { nullable: false })
    description!: string

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    price!: number

    @Column({ default: 0 })
    stockQuantity!: number;

    @Column({ default: true })
    available!: boolean;

    @ManyToOne(() => SubCategory, (subcategory) => subcategory.products, { onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'subCategoryId' })
    subCategory!: SubCategory;


    @OneToOne(() => OrderItem,(oi) => oi.product)
    orderItem!:OrderItem

    @OneToOne(() => CartItem,(ci) => ci.product)
    cartItem!:CartItem
}