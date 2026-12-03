function selectMarket(markets,now){
const numeric=v=>v===null||v===undefined||v===''?null:Number.isFinite(Number(v))?Number(v):null;
const quote=v=>{const n=numeric(v);return n!==null&&n>=0&&n<=1?n:null};
const rows=markets.filter(m=>typeof m.ticker==='string'&&m.ticker.startsWith('KXBTC15M-')&&['active','open'].includes(m.status)).map(m=>({ticker:m.ticker,title:m.title,openMs:Date.parse(m.open_time),closeMs:Date.parse(m.close_time),strike:numeric(m.floor_strike),yesAsk:quote(m.yes_ask_dollars),yesBid:quote(m.yes_bid_dollars),noAsk:quote(m.no_ask_dollars),noBid:quote(m.no_bid_dollars),volume:numeric(m.volume_fp),openInterest:numeric(m.open_interest_fp)})).filter(m=>m.openMs<=now&&now<m.closeMs&&m.strike!==null&&m.strike>0);
rows.sort((a,b)=>a.closeMs-b.closeMs);return rows[0]??null;
}
module.exports={selectMarket};
