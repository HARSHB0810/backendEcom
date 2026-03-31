import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./Address";
import { Order } from "./Order";
import { Product } from "./Product";

@Entity("orderItem")
export class OrderItem{

    @PrimaryGeneratedColumn()
    id!:number

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    priceAtPurchase!: number

    @Column({type:"int",unsigned:true})
    quantity!:number

    @ManyToOne(() => Order,(order) => order.orderItems)
    @JoinColumn({name:"orderId"})
    order!:Order
   
    @OneToOne(() => Product,(product)=>product.orderItem)
    @JoinColumn({name:"productId"})
    product!:Product

  


}