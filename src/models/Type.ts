import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "./Category";

@Entity("type")

export class Type{
    @PrimaryGeneratedColumn()
    id!:number

    @Column({type:"varchar",unique:true})
    name!:string

    @OneToMany(() => Category , (category)=>category.type)
    categories!:Category[]
}