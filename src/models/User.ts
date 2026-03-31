import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./Address";
import { Order } from "./Order";
import { Cart } from "./Cart";

@Entity("user")
export class User {

    @PrimaryGeneratedColumn()
    id!:number


    @Column({type:"varchar",length:20,nullable:false})
    username!:string

    @Column({type:"varchar",length:20,nullable:false})
    email!:string

    @Column({type:"varchar",length:10,nullable:true})
    phoneNumber!:string

    @Column({type:"boolean",default:true})
    isActive!:boolean
    @OneToMany(() => Address , (address) => address.user)
    address!:Address[]

    @Column({type:"varchar",length:15,nullable:false})
    password!:string

    @OneToMany(() => Order,(order) => order.user)
    orders!:Order[]
    
    @OneToOne(() => Cart,(cart) => cart.user)
    cart!:Cart
}

declare global{
    namespace Express{
        interface Request{
            user ?: User
        }
    }
}