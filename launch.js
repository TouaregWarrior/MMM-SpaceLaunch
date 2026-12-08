'use strict';
function select(results, now=Date.now()) {
 return results.filter(x=>x && Number.isFinite(Date.parse(x.net)) && ![3,4,7].includes(x.status?.id) && (Date.parse(x.net)>=now || Date.parse(x.window_end)>=now || [2,5,6,8].includes(x.status?.id))).sort((a,b)=>Date.parse(a.net)-Date.parse(b.net));
}
function urlFor(input) { const u=new URL(input); if(u.protocol!=='https:') throw Error('HTTPS required'); u.searchParams.set('hide_recent_previous','true'); u.searchParams.set('limit','50'); return u.href; }
module.exports={select,urlFor};
