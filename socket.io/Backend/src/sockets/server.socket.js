import { Server } from "socket.io";

let io;

export const initSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log(socket.id);  //connecting to socket, frontend

        socket.on("message",(data)=>{
            console.log(data) //message from frontnend
        })
        socket.emit("reply", "hello form backend") //reply to fronend

        socket.on("disconnect", () => {
            console.log("Disconnected:", socket.id); //disconnet socket 
        });
    });


};

export { io };