import { CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";
import { CartItem } from "./CartItem";

@Entity("cart")

export class Cart {

    @PrimaryGeneratedColumn()
    id!: number

    @OneToOne(() => User, (user) => user.cart)
    @JoinColumn({name:"userId"})
    user!: User


    @OneToMany(() =>CartItem, (ci)=>ci.cart)
    cartItem!:CartItem[]

    @CreateDateColumn()
    createdAt!: Date


}