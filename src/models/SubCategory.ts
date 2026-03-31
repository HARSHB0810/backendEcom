import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "./Category";
import { Product } from "./Product";

@Entity("subacategory")

export class SubCategory{
    @PrimaryGeneratedColumn()
    id!:number


    @Column({type:"varchar"})
    name!:string

    @ManyToOne(() => Category, (category)=>category.subcategories,{onDelete:"CASCADE"})
    @JoinColumn({ name: 'categoryId' })
    category!:Category

    @OneToMany(() => Product,(product)=>product.subCategory)
    products!:Product[]
}