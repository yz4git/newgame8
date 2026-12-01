const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const dummy=()=>{},els=new Map();
const el=id=>{if(!els.has(id))els.set(id,{style:{},classList:{add:dummy,remove:dummy,toggle:dummy},getContext:()=>({}),addEventListener:dummy,remove:dummy,before:dummy,innerHTML:"",value:"62481"});return els.get(id)};
const test=String.raw`
draw=()=>{};const out=[];
for(let seedValue of [0,1,42,62481,12345,4294967295])for(let policy of ['attack','counter']){
 start(seedValue,'pilgrimage');let stages=[],previous=-1,frames=0;
 while(mode==='play'&&frames++<60*180){
  time+=1/60;if(level!==previous){stages.push(room.grammar);previous=level}
  let p=player,targets=enemies.filter(e=>e.hp>0),e=targets.sort((a,b)=>dist(p,a)-dist(p,b))[0];
  let target=e||(trialState==='await'?room.beacon:!wavePending.length&&room.cleared?room.gate:null);joy.x=joy.y=0;held=false;
  if(target){let d=dist(p,target),a=navAim(p,target,12);
   if(!e||d>(e.type==='boss'?72:49)||!lineClear(p,target,room.rocks,12)){joy.x=Math.cos(a);joy.y=Math.sin(a);}
   else if(p.atk<=0&&p.dash<=0)p.dir=ang(p,e);
   if(e&&d<105&&lineClear(p,e,room.rocks,4))held=true;
   if(policy==='counter'&&p.guardCD<=0&&p.dash<=0&&p.atk<=0){
    let threat=targets.some(q=>q.state==='wind'&&q.t<.15&&dist(q,p)<(q.type==='boss'?145:95)&&!(q.type==='boss'&&q.attack===1))
      ||shots.some(q=>!q.reflected&&dist(p,q)<45)
      ||shockwaves.some(w=>!w.hit&&Math.abs(dist(p,w)-w.r)<w.width+24);
    if(threat){buffers.guard=.13;held=false;}
   }
  }
  if(freeze>0){freeze=Math.max(0,freeze-1/60);}else update(1/60);
 }
 out.push({seed:seedValue,policy,result:mode,level,seconds:Math.round(frames/60),hp:Math.round(player.hp),hits:skill.hits,hurt:skill.hurt,parry:skill.parries,stages});
}
return out;`;
const checks=new Function("document","window","location","innerWidth","innerHeight","devicePixelRatio","addEventListener","requestAnimationFrame","matchMedia","navigator","URLSearchParams","console",js+test)({getElementById:el,createElement:()=>({style:{},getContext:()=>null,remove:dummy}),addEventListener:dummy},{},{search:"?2d=1"},844,390,2,dummy,dummy,()=>({matches:false}),{maxTouchPoints:5},class{has(){return true}},{warn:dummy});
console.log(JSON.stringify(checks,null,2));
assert(checks.every(x=>x.result==='win'),'canonical routes must be playable');
const attack=checks.filter(x=>x.policy==='attack'),counter=checks.filter(x=>x.policy==='counter');
assert(counter.reduce((n,x)=>n+x.hurt,0)<attack.reduce((n,x)=>n+x.hurt,0),'counter policy should reduce damage exposure');
