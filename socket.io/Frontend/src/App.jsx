import React, { useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

const App = () => {

  useEffect(() => {

    socket.on('connect', () => {
      console.log('Connected:', socket.id); //connect to backend

      socket.emit("message","Hello from Frontend") //message backend
    });


    socket.on("reply",(data)=>{ //message from backend
      console.log(data)
    })


    return () => {
      socket.off('connect'); //disconnect socket 
    };

  }, []);

  return (
    <div>App</div>
  );
};

export default App;