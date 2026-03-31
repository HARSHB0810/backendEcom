import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Type } from "./Type";
import { SubCategory } from "./SubCategory";

@Entity("category")

export class Category{

    @PrimaryGeneratedColumn()
    id!:number


    @Column({type:"varchar"})
    name!:string

    @ManyToOne(() => Type,(type)=>type.categories,{onDelete:"CASCADE"})
    @JoinColumn({ name: 'TypeId' })
    type!:Type

    @OneToMany(() => SubCategory,(subcategory)=>subcategory.category)
    subcategories!:SubCategory[]

}