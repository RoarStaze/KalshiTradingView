const {selectMarket}=require('./market.cjs');
function runTests(selectMarket){
const assert=(c,n)=>{if(!c)throw Error(n)},now=Date.parse('2026-12-03T07:05:00Z'),row={ticker:'KXBTC15M-TEST',status:'active',open_time:'2026-12-03T07:00:00Z',close_time:'2026-12-03T07:15:00Z',floor_strike:56000.12,yes_ask_dollars:'0.4500',yes_bid_dollars:'0.4300',no_ask_dollars:'0.5700',no_bid_dollars:'0.5500',volume_fp:'123.50',open_interest_fp:'12.00'};
assert(selectMarket([row],now)?.strike===56000.12,'official strike');
assert(selectMarket([row],now)?.yesAsk===.45,'dollar quote');
assert(selectMarket([row],now)?.noBid===.55,'NO bid');
assert(selectMarket([row],now)?.volume===123.5,'fractional volume');
assert(selectMarket([{...row,floor_strike:null}],now)===null,'missing strike');
assert(selectMarket([{...row,status:'finalized'}],now)===null,'settled');
assert(selectMarket([{...row,ticker:'KXBTC-TEST'}],now)===null,'other series');
assert(selectMarket([row],Date.parse(row.close_time))===null,'expiry');
assert(selectMarket([row],Date.parse(row.open_time)-1)===null,'future');
assert(selectMarket([{...row,yes_ask_dollars:null}],now)?.yesAsk===null,'missing quote');
assert(selectMarket([{...row,no_bid_dollars:'2.0'}],now)?.noBid===null,'invalid quote');
const next={...row,ticker:'KXBTC15M-NEXT',open_time:row.close_time,close_time:'2026-12-03T07:30:00Z',floor_strike:56123};
assert(selectMarket([row,next],Date.parse(row.close_time))?.ticker===next.ticker,'rollover');
}
runTests(selectMarket);console.log('12 market normalization assertions passed');
