// XNK Battle: serves the game and connects players in the same room.
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  let p=decodeURIComponent((req.url||'/').split('?')[0]);if(p==='/')p='/index.html';
  const f=path.join(__dirname,path.normalize(p).replace(/^(\.\.[\/\\])+/,''));
  if(!f.startsWith(__dirname)||['server.js','package.json'].includes(path.basename(f))){res.writeHead(404);return res.end('Not found')}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('Not found')}
    res.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});res.end(d)})});
const wss=new WebSocketServer({server});
const rooms=new Map(),dirty=new Set();
wss.on('connection',ws=>{let room=null,id=null;
  ws.on('message',d=>{let m;try{m=JSON.parse(d)}catch{return}
    if(m.t==='join'&&typeof m.room==='string'&&typeof m.id==='string'){
      room=m.room.slice(0,40);id=m.id.slice(0,20);
      if(!rooms.has(room))rooms.set(room,new Map());
      const r=rooms.get(room);if(r.size>=40){ws.close();return}
      r.set(id,{ws,p:{}});dirty.add(room)}
    else if(m.t==='pres'&&room){const c=rooms.get(room)&&rooms.get(room).get(id);
      if(c&&JSON.stringify(m.p||{}).length<8000){c.p=m.p;dirty.add(room)}}});
  ws.on('close',()=>{if(!room)return;const r=rooms.get(room);if(r){r.delete(id);if(!r.size)rooms.delete(room)}dirty.add(room)});
  ws.on('error',()=>{})});
setInterval(()=>{for(const name of dirty){const r=rooms.get(name);if(!r)continue;
  const msg=JSON.stringify({t:'peers',peers:[...r].map(([id,c])=>({id,p:c.p}))});
  for(const c of r.values())if(c.ws.readyState===1)c.ws.send(msg)}dirty.clear()},60);
server.listen(process.env.PORT||8080,()=>console.log('XNK Battle running on port '+(process.env.PORT||8080)));
