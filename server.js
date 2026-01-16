const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: process.env.PORT || 3000 });


const rooms = {};


wss.on('connection', ws => {
ws.on('message', msg => {
const data = JSON.parse(msg);
const room = data.room;
rooms[room] = rooms[room] || [];
if(!rooms[room].includes(ws)) rooms[room].push(ws);


rooms[room].forEach(c => {
if(c !== ws && c.readyState === WebSocket.OPEN){
c.send(JSON.stringify(data));
}
});
});
});


console.log('Server running');