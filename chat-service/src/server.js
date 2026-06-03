const express =require("express");
const http = require("http");
const {Server}=require('socket.io');
const {dotenv} =require('dotenv');
const { Socket } = require("dgram");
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
console.log(`📡 A user connected! Handshake ID: ${socket.id}`);
/**
     *  1. The "join_room" Listener
     * Sockets use Rooms to isolate messages so they don't leak to everyone.
     */
})