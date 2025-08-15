import { Column, Entity,OneToMany,PrimaryGeneratedColumn } from "typeorm";
import { Session } from "./Session";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!:number;

    @Column({unique:true})
    email!:string

    @Column()
    password!:string;

    @OneToMany(()=>Session ,session=>session.user)
    sessions!:Session[];


}