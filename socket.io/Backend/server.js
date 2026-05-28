import app from './src/app.js'
import http from 'http'
import { initSocket } from './src/sockets/server.socket.js'


const httpServer = http.createServer(app) //accesing http access

initSocket(httpServer)

httpServer.listen(3000,()=>{
    console.log("Sever is running on port 3000")
})