import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Session } from '../entities/Session';



export const AppDataSource=new DataSource({
    type:'mysql',
    host:'localhost',
    port:3306,
    username:'root',
    password:'',
    database:'test-task',
    synchronize:true,
    logging:false,
    entities:[User,Session],
    migrations:[],
    subscribers:[]
})

