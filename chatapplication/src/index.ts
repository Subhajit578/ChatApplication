import { WebSocketServer,WebSocket } from "ws";
const wss = new WebSocketServer({port:8080})
let userCount = 0 
interface User {
    socket :WebSocket;
    room:string
}
let allSockets:User[] = [];
wss.on("connection",(socket)=>{
    userCount+=1
    console.log("user Connected" +userCount)
    socket.on("message",(message)=> {
        const m = JSON.parse(message as unknown as string);
        if(!m){
            console.log("ERROR")
        }
        if(m.type =="join"){
            allSockets.push({socket,room:m.payload.roomId})
        }
        if(m.type =="chat"){
            let currentUserRoom = null;
            for(let i=0;i<allSockets.length;i++){
                const s= allSockets[i]
                if(s && s.socket==socket){
                    currentUserRoom = s.room
                }
            }
            for(let i=0;i<allSockets.length;i++){
                const s = allSockets[i]
                if(s && s.room == currentUserRoom){
                    s.socket.send(m.payload.message)
                }
            }
        }
    })
    // socket.on("disconnect",()=>{
    //     allSockets = allSockets.filter(x => x != socket)
    // })
})