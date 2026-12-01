const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const dummy=()=>{},els=new Map();
const el=id=>{if(!els.has(id))els.set(id,{style:{},classList:{add:dummy,remove:dummy,toggle:dummy},getContext:()=>({}),addEventListener:dummy,remove:dummy,before:dummy,innerHTML:"",value:"62481"});return els.get(id)};
const test=String.raw`
draw=()=>{};let checks=[];const check=(name,ok)=>checks.push({name,ok:!!ok});
const a=window.VESPER.audit(1000);check('3000 valid unique rooms',!a.issues.length&&a.unique===3000);
start(62481);check('first wave solo',enemies.length===1&&wavePending.length===4);
let initial=player.x;keys.add('KeyD');for(let i=0;i<15;i++)update(1/60);keys.clear();check('movement',player.x>initial+10);
player.cd=.07;player.atk=0;buffers.attack=.16;for(let i=0;i<8;i++)update(1/60);check('attack buffer through cooldown',player.atk>0);
player.atk=0;player.cd=0;player.guard=.2;player.inv=0;let hp=player.hp;let status=harm(10,null);check('parry focus',status==='parry'&&player.focus>0&&player.hp===hp);
player.guard=0;player.inv=0;buffers.attack=.16;update(1/60);check('riposte consumed',player.riposte&&player.focus===0);
player.dash=.1;player.inv=.2;player.perfect=0;let d=skill.dodges;harm(10,null);harm(10,null);check('earned evade one reward',skill.dodges===d+1&&player.hp===hp);
load(1);let caster=enemies.find(e=>e.type==='caster');caster.x=player.x+200;caster.y=player.y;player.guard=.2;player.inv=0;player.dash=0;shots=[{x:player.x+3,y:player.y,vx:0,vy:0,life:3,owner:caster}];update(1/60);check('projectile reflection',shots.some(q=>q.reflected)&&skill.reflections===1);
load(0);enemies=[];for(let i=0;i<60;i++)update(1/60);check('wave advance not premature clear',enemies.length===4&&!room.cleared&&!wavePending.length);
load(2);player.x=0;player.y=0;let b=enemies[0];damage(b,120);check('boss armor stage',b.brokenMask>0);check('finite combatants',[player,...enemies].every(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.hp)));
return checks;`;
const checks=new Function("document","window","location","innerWidth","innerHeight","devicePixelRatio","addEventListener","requestAnimationFrame","matchMedia","navigator","URLSearchParams","console",js+test)({getElementById:el,createElement:()=>({style:{},getContext:()=>null,remove:dummy}),addEventListener:dummy},{},{search:"?2d=1"},844,390,2,dummy,dummy,()=>({matches:false}),{maxTouchPoints:5},class{has(){return true}},{warn:dummy});
for(const c of checks){console.log(c.ok?'PASS':'FAIL',c.name);assert(c.ok,c.name)}
