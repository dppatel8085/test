import 'reflect-metadata'
import { createServer } from 'http'
import {Server} from 'socket.io'
import app from './app'
import { AppDataSource } from './config/data-source'

const httpServer=createServer(app)
const io=new Server(httpServer,{
    cors:{origin:'*'}
})

io.on('connection',(socket)=>{
    socket.on('joinRoom',(room)=>{
        socket.join(room)
    })
    socket.on('message',({room,message})=>{
        io.to(room).emit('message',message)
    })
    socket.on('disconnect',()=>{
        console.log("user disconnect")
    })
})

AppDataSource.initialize().then(()=>{
    httpServer.listen(3000,()=>console.log("server running on http 3000"))
})