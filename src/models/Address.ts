import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { IsNumberString, Length } from 'class-validator';
import { User } from "./User";
@Entity("address")

export class Address{
    
    @PrimaryGeneratedColumn()
    id!:number

    @Column({type:"varchar",length:20,nullable:false})
    addressLineOne!:string

      @Column({type:"varchar",length:20,nullable:true})
    addressLineTwo!:string
    
    @Column({type:"varchar",length:20})
    landmark!:string

    @Column({type:"varchar",nullable:false})
    city!:string

   @Column({type:"varchar",length:6})
   pincode!:string

   @ManyToOne(() => User,(user)=>user.address)
   
   user!:User

}