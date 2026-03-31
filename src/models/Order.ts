import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";

export type PaymentMethod = {
    "CREDITCARD" :"creditCard",
    "DEBITCARD":"debitCard",
    "CASHONDELIVERY":"cashOnDelivery",
    "BANKTRANSFER":"bankTransfer"
}
@Entity("orders")
export class Order {

    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    totalAmount!: number

    @Column({ type:"varchar" })
    status!: "Pending" | "Completed" | "Cancelled"

    @Column({ type: "varchar", length: 30 })
    shippingAddress!: string

    @Column({type:"varchar"})
    paymentMethod!:PaymentMethod

    @OneToMany(() => OrderItem,(oi) => oi.order)
    orderItems!:OrderItem[]

    @ManyToOne(() => User, (user) => user.orders)
    user!: User

    @CreateDateColumn()
    createdAt!:Date
}