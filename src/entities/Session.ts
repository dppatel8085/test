import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import {User} from './User';

@Entity()
export class Session {
    @PrimaryGeneratedColumn()
    id!:number;

    @Column()
    token!:string

    @ManyToOne(()=>User,user=>user.sessions,{onDelete:'CASCADE'})
    user!:User
}