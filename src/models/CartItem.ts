import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./Product";
import { Cart } from "./Cart";

@Entity("cartItem")

export class CartItem{

    @PrimaryGeneratedColumn()
    id!:number

    @Column({type:"int",unsigned:true})
    quantity!:number

    @OneToOne(() => Product,(product)=>product.cartItem)
    product!:Product

    @ManyToOne(() => Cart,(cart)=>cart.cartItem)
    @JoinColumn({name:"cartId"})
    cart!:Cart
}