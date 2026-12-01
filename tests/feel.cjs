const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const dummy=()=>{},els=new Map();
const el=id=>{if(!els.has(id))els.set(id,{style:{},classList:{add:dummy,remove:dummy,toggle:dummy},getContext:()=>({}),getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),addEventListener:dummy,remove:dummy,before:dummy,innerHTML:"",value:"62481"});return els.get(id)};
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

load(0);room.rocks=[];let o=player;o.x=o.y=o.dir=0;o.combo=0;let pose=swingPose(o,.5);
check('swing center',Math.abs(pose.angle)<.001);
check('active blade contact',bladeContact(o,{x:55,y:0,r:10},.5,.45));
check('behind excluded',!bladeContact(o,{x:-45,y:0,r:10},.5,.45));
check('out of reach excluded',!bladeContact(o,{x:100,y:0,r:10},.5,.45));
check('inactive excluded',!bladeContact(o,{x:55,y:0,r:10},.1,.05));
room.rocks=[{x:28,y:0,r:12}];check('obstacle blocks sword',!bladeContact(o,{x:55,y:0,r:10},.5,.45));
room.rocks=[];o.vx=100;o.vy=0;o.face=0;gait(o,1/60);let foot=o.gait.feet[1],footX=foot.x,footY=foot.y;o.x+=1;gait(o,1/60);
check('stance world anchor',!foot.swing&&foot.x===footX&&foot.y===footY);

load(2);check('boss introduction blocks simulation',bossIntro>0);let oldX=player.x;keys.add('KeyD');update(1/60);keys.clear();check('intro position frozen',player.x===oldX);
bossIntro=0;room.rocks=[];let boss=enemies[0];boss.x=boss.y=0;player.x=90;player.y=0;player.inv=player.dash=player.guard=0;player.hp=100;boss.attack=0;boss.dir=0;bossRelease(boss);boss.t=.1;bossActive(boss,player,1/60);let afterCleave=player.hp;bossActive(boss,player,1/60);check('cleave single hit',afterCleave===77&&player.hp===77);
player.hp=100;player.inv=0;player.x=120;player.y=0;boss.attack=1;bossRelease(boss);for(let i=0;i<10;i++)stepShockwaves(1/60);check('pulse delayed travel',player.hp===100);for(let i=0;i<30;i++)stepShockwaves(1/60);check('pulse hits once',player.hp===81);
shockwaves=[];player.hp=100;player.inv=0;player.dash=.15;boss.attack=1;bossRelease(boss);player.x=30;stepShockwaves(1/60);check('pulse dodge',player.hp===100&&shockwaves[0].hit);player.dash=0;
boss.attack=2;boss.aim=0;player.x=145;player.y=0;player.inv=0;room.rocks=[{x:70,y:0,r:16}];bossRelease(boss);boss.t=.15;bossActive(boss,player,1/60);check('lance cover',player.hp===100);
room.rocks=[];bossRelease(boss);boss.t=.15;bossActive(boss,player,1/60);check('lance contact',player.hp===74);
boss.hp=boss.max;boss.phase=0;check('tier one repertoire',[wardenMove(boss),wardenMove(boss)].join(',')==='0,1');boss.hp=boss.max*.6;boss.phase=0;check('tier two repertoire',[wardenMove(boss),wardenMove(boss),wardenMove(boss)].join(',')==='0,2,1');
boss.hp=boss.max*.2;boss.phase=0;check('tier three repertoire',wardenMove(boss)===2&&wardenTier(boss)===2);
let motifA=Array.from({length:32},(_,i)=>phraseNote(62481,2,Math.floor(i/8),i%8)),motifB=Array.from({length:32},(_,i)=>phraseNote(62481,2,Math.floor(i/8),i%8));check('score motif deterministic',motifA.join()===motifB.join()&&motifA.every(n=>n>=0&&n<=12));check('score motif variation',new Set(motifA).size>=4);

load(0);check('two energy springs',room.devices.length===2&&room.devices.every(q=>q.kind==='spring'));let spring=room.devices[0];player.x=spring.x;player.y=spring.y;player.energy=20;stepDevices(.5);check('spring trades finite charge',player.energy===40&&spring.charge===40);player.energy=100;stepDevices(.5);check('spring no waste at full energy',spring.charge===40);
load(1);check('two archive relays',room.devices.length===2&&room.devices.every(q=>q.kind==='relay'));let relay=room.devices[0],relayEnemy=enemies[0];relayEnemy.x=relay.x;relayEnemy.y=relay.y;let before=relayEnemy.hp;player.riposte=false;damage(relayEnemy,20);check('relay shield reduces damage',before-relayEnemy.hp===13);let relayCount=skill.relays;relayHit(relay,40);check('relay destroy reward once',relay.disabled&&skill.relays===relayCount+1&&!relayHit(relay,40));before=relayEnemy.hp;damage(relayEnemy,20);check('disabled relay removes shield',before-relayEnemy.hp===20);check('rank valid',['S','A','B','C'].includes(combatRank()));
load(0);enemies=[];wavePending=[];player.x=room.gate.x;player.y=0;update(1/60);check('stage transition starts',transit>0&&level===0);for(let i=0;i<35;i++)update(1/60);check('stage transition completes',level===1&&transit===0);

load(0);let defender=enemies[0];defender.type='blade';defender.state='idle';defender.brace=.5;defender.x=defender.y=0;defender.dir=0;player.x=40;player.y=0;player.combo=0;player.riposte=false;
check('front defense mitigates',shieldFactor(defender,player)===.32);
player.x=-40;check('rear bypasses defense',shieldFactor(defender,player)===1);
player.x=40;player.combo=2;check('heavy breaks defense',shieldFactor(defender,player)===1);
player.combo=0;player.riposte=true;check('riposte bypasses defense',shieldFactor(defender,player)===1);
player.riposte=false;player.combo=0;player.dir=0;check('windup crouches',attackWeight(player,.11).hip<18);check('release weight forward',attackWeight(player,.5).lean>0);check('windup no forward thrust',attackAdvance(player,.05,1/60).x===0);let lightDrive=attackAdvance(player,.5,1/60).x;player.combo=2;check('heavy attack greater drive',attackAdvance(player,.5,1/60).x>lightDrive);

let recordA={seed:42,mission:'sprint',seconds:50,score:1000,rank:'A'},recordB={seed:42,mission:'sprint',seconds:60,score:1500,rank:'S'};let merged=recordResult([recordA],recordB);check('separate best score and time',merged[0].bestTime===50&&merged[0].bestScore===1500);check('records separate modes',recordResult(merged,{...recordB,mission:'pilgrimage'}).length===2);
start(42,'pilgrimage');check('full mission trial locked',trialState==='locked');enemies=[];wavePending=[];player.x=-220;player.y=0;update(1/60);check('altar required after regular waves',trialState==='await'&&!room.cleared);player.x=room.beacon.x;player.y=room.beacon.y;update(1/60);check('altar spawns extra encounter',trialState==='active'&&enemies.length===3&&!room.cleared);enemies=[];update(1/60);check('altar completion opens exit',trialState==='done'&&room.cleared);start(42,'sprint');check('sprint remains available',trialState==='none');

start(42,'sprint');resetControls();check('stick acquires its touch',beginControl('stick','t:1',{clientX:90,clientY:50})&&joy.x>.9);check('attack with independent touch',beginControl('atk','t:2',{})&&held&&joy.x>.9);check('other touch cannot steal stick',!beginControl('stick','t:3',{clientX:10,clientY:50}));releaseToken('t:2');check('attack release preserves stick',!held&&joy.x>.9);beginControl('atk','t:4',{});releaseToken('t:1');check('stick release preserves attack',joy.id===null&&joy.x===0&&joy.y===0&&held);releaseToken('t:4');beginControl('stick','t:5',{clientX:10,clientY:50});reconcileTouches([{identifier:6}]);check('missing touch clears stick',joy.x===0&&owners.stick===null);beginControl('stick','p:9',{clientX:90,clientY:50});releaseToken('p:9');check('global pointer release',joy.x===0&&joy.id===null);beginControl('stick','t:7',{clientX:90,clientY:50});beginControl('atk','t:8',{});resetControls();check('lifecycle resets all controls',!held&&joy.id===null&&controlIds.every(k=>owners[k]===null)&&!attackRequest);cameraZoom=1;cameraStep(1/60);check('gameplay camera fixed zoom',cameraZoom===1);menu('pause');check('paused controls reject touch',!beginControl('stick','t:1',{clientX:90,clientY:50}));resume();

start(42,'sprint');resetControls();let eventPrevented=false;
let ta={identifier:21,clientX:90,clientY:50,target:{closest:()=>({id:'stick'})}},tb={identifier:22,target:{closest:()=>({id:'atk'})}};
startTouches({cancelable:true,preventDefault(){eventPrevented=true},touches:[ta,tb],changedTouches:[ta,tb]});
check('delegated simultaneous start',eventPrevented&&joy.x>.9&&held);
finishTouches({cancelable:true,preventDefault(){},touches:[ta],changedTouches:[tb],type:'touchend'});
check('delegated single release preserves other finger',!held&&joy.x>.9);
finishTouches({cancelable:true,preventDefault(){},touches:[],changedTouches:[ta],type:'touchcancel'});
check('delegated cancellation resets stick',joy.x===0&&owners.stick===null);
beginControl('stick','t:23',{clientX:90,clientY:50});let priorH=innerHeight;innerHeight=priorH-25;viewportChanged();check('minor Safari viewport resize preserves touch',joy.x>.9);innerHeight=innerWidth+100;viewportChanged();check('rotation resets touch',joy.x===0&&owners.stick===null);innerHeight=priorH;viewportChanged();
hudFingers.pause=8;hudFingers.mute=9;resetControls();check('HUD lifecycle ownership reset',hudFingers.pause===null&&hudFingers.mute===null);
beginControl('stick','t:24',{clientX:NaN,clientY:50});check('invalid coordinates cannot latch stick',joy.x===0&&owners.stick===null);
return checks;`;
const checks=new Function("document","window","location","innerWidth","innerHeight","devicePixelRatio","addEventListener","requestAnimationFrame","matchMedia","navigator","URLSearchParams","console",js+test)({getElementById:el,createElement:()=>({style:{},getContext:()=>null,remove:dummy}),addEventListener:dummy},{},{search:"?2d=1"},844,390,2,dummy,dummy,()=>({matches:false}),{maxTouchPoints:5},class{has(){return true}},{warn:dummy});
for(const c of checks){console.log(c.ok?'PASS':'FAIL',c.name);assert(c.ok,c.name)}
