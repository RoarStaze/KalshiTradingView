'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {selectMarket}=require('./market.cjs');
const endpoint='https://external-api.kalshi.com/trade-api/v2/markets?series_ticker=KXBTC15M&status=open&limit=200';
let pending=null,cache=null;
async function getMarket(){
 if(cache&&Date.now()-cache.fetchedAt<1500)return cache;
 if(pending)return pending;
 pending=(async()=>{const r=await fetch(endpoint,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(5000)});
 if(!r.ok)throw Error('Kalshi HTTP '+r.status);
 const j=await r.json();if(!Array.isArray(j.markets))throw Error('Invalid market response');
 const fetchedAt=Date.now();cache={market:selectMarket(j.markets,fetchedAt),fetchedAt};return cache;})();
 try{return await pending;}finally{pending=null;}
}
const html=fs.readFileSync(path.join(__dirname,'index.html'));
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='GET'){res.writeHead(405);return res.end();}
 if(req.url==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html);}
 if(req.url==='/api/market'){res.setHeader('Content-Type','application/json');try{return res.end(JSON.stringify(await getMarket()));}catch(e){res.writeHead(502);return res.end(JSON.stringify({error:e.message}));}}
 res.writeHead(404);res.end('Not found');
});
server.listen(8765,'127.0.0.1',()=>console.log('KalshiTradingView: http://127.0.0.1:8765'));
