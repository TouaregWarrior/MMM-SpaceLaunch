const NodeHelper=require('node_helper');
const fs=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
const {select,urlFor}=require('./launch');
module.exports=NodeHelper.create({
 start(){this.feeds=new Map();},
 async socketNotificationReceived(notification,p){
  if(notification!=='SPACE_FETCH'||!p?.id)return;
  let url; try{url=urlFor(p.url);}catch(e){this.sendSocketNotification('SPACE_DATA',{id:p.id,error:e.message});return;}
  let state=this.feeds.get(url); if(!state){state={};this.feeds.set(url,state);}
  const file=path.join(__dirname,'.cache',crypto.createHash('sha256').update(url).digest('hex')+'.json');
  if(!state.pending)state.pending=(async()=>{
   if(!state.loaded){state.loaded=true;try{state.data=JSON.parse(await fs.readFile(file,'utf8'));}catch{}}
   if(state.data && Date.now()-state.data.fetchedAt<Math.max(300000,Number(p.interval)||3600000))return { ...state.data, error:state.error};
   if(state.lastAttempt && Date.now()-state.lastAttempt<300000)return {...state.data,error:state.error||'Waiting to retry'};
   state.lastAttempt=Date.now();
   try{const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{Accept:'application/json'}});if(!response.ok)throw Error('HTTP '+response.status);const body=await response.json();if(!Array.isArray(body.results))throw Error('Invalid response');state.data={results:body.results,fetchedAt:Date.now()};state.error=null;try{await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file+'.tmp',JSON.stringify(state.data));await fs.rename(file+'.tmp',file);}catch(e){console.warn('MMM-SpaceLaunch cache:',e.message);}}
   catch(e){state.error=e.message;}
   return {...state.data,error:state.error};
  })().finally(()=>{state.pending=null;});
  const data=await state.pending;this.sendSocketNotification('SPACE_DATA',{...data,id:p.id});
 }
});
