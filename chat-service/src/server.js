const express =require("express");
const http = require("http");
const {Server}=require('socket.io');
const {dotenv} =require('dotenv');
const { Socket } = require("dgram");
const { timeStamp } = require("console");
const app =express();
// A simple REST endpoint for health checks
app.get('/health',(req,res)=>{
    res.send(
        {
            status:"HTTP Rest gateway is working!"
        }
    );
});
// Create the standard HTTP wrapper that Socket.io attaches to
const server =http.createServer(app);

// Initialize the WebSocket Server on top of our HTTP infrastructure
const io=new Server(server,
    {
        cors:{
            origin:"*", // Allows any frontend client to connect for local testing
        }
    }
);
/**
 * the connection Event 
 * This special listener triggers whenever a new 
 * user opens your app  and successfully completes
 * the websocket "handsake".
 * **/
io.on('connection',(Socket)=>{
// Every single device that connects gets given a unique ID string
console.log(` A user connected! Handshake ID: ${socket.id}`);
/**
     *  1. The "join_room" Listener
     * Sockets use Rooms to isolate messages so they don't leak to everyone.
     */
    socket.on('join_room',(roomId)=>{
        // This native method traps this specific user inside a virtual room channel
        socket.join(roomId);
        console.log(`User [${Socket.id} entered  Chat Room :${roomId} ]`)
    });
    /**
     * 2.The "send_message" Listener
     * This catches incoming data shoved into the pipe by a client 
     */
    socket.on('send_message',(data)=>{
        //Expected data payload format :{ room: "room123", sender: "Abhishek", text: "Hey!" }
        console.log(`📨 Message received from client:`, data);
        /**
         *  The Broadcast (Emit)
         * We tell the engine to shout "receive_message" ONLY to the sockets 
         * trapped inside that specific room.
         */
        io.to(data.room).emit('receive_message',{
            sender:data.sender,
            text:data.text,
            timeStamp:Date.now()
        });
    });
   /**
     *  The Disconnect Listener
     * Triggers automatically when a user closes the tab or loses internet connection.
     */
    socket.on('disconnect', () => {
        console.log(`❌ User left the network. ID: ${socket.id}`);
    });
})
// Start our unified network gateway on port 5000
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`🚀 Unified Server running on http://localhost:${PORT}`);
    console.log(`🔌 WebSockets listening for handshakes on ws://localhost:${PORT}`);
});