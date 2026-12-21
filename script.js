'use strict';
const menuToggle=document.querySelector('#menuToggle'),nav=document.querySelector('#navigation');
if(menuToggle&&nav)menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰'});
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰'}));
const palette={outline:'#392f4e',white:'#fffaf4',black:'#302d40',pink:'#f4aac9',rose:'#cb739c',mint:'#9dd5bd',green:'#6fa991',sky:'#d8dcff',gold:'#ffdc82'};
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);}
function sprite(c,pattern,x,y,scale=1,flip=false,colors={}){const width=Math.max(...pattern.map(r=>r.length));c.save();c.translate(Math.round(x)+(flip?width*scale:0),Math.round(y));c.scale(flip?-scale:scale,scale);pattern.forEach((row,yy)=>[...row].forEach((ch,xx)=>{if(ch!=='.'&&colors[ch])rect(c,xx,yy,1,1,colors[ch])}));c.restore()}
// A custom pixel-art interpretation of the white, black-eared comic beagle.
const dog=[
'..........#####.................',
'........##WWWWW##...............',
'.......#WWWWWWWWW#..............',
'......#WWWWWWWWWWW#.............',
'.....#WWWWWWWWWWWWW#............',
'.....#WWWWWWWWWWWWWW########....',
'....#WWBBBBBWWWWWWWWWWWWWWWW#...',
'....#WBBBBBBBWWWWWWWWWWWWWWWB#..',
'....#WBBBBBBBWWWWWWWBWWWWWWBB#..',
'....#WBBBBBBBWWWWWWWBWWWWWWBB#..',
'....#WBBBBBBBWWWWWWWWWWWWWW#....',
'....#WBBBBBWWWWWWWWWWWWWW##.....',
'.....#WBBBBWWWWWWWWWWW###.......',
'.....#WWWWWWWWWWW#####..........',
'......##WWWWWW###...............',
'........#RRRRR#.................',
'.......#RRRRRRR#................',
'......#WWWWWWWWW#...............',
'..##.#WWWWWWWWWWW#..............',
'.#WW##WWWWWWWWWWW#..............',
'.#WWWWWWWWWWWWWWW#..............',
'..##WWWWWWWWWWWWW#..............',
'....#WWWWWWWWWWWW#..............',
'.....#WWWWWWWWWWW#..............',
'......#WWWWWWWWW#...............',
'.......##WWWWWW#................',
'........#WW#WWW#................',
'........#WW#WWW#................',
'........#WW#WWW##...............',
'........#WWW#WWWW#..............',
'........####.#####..............'
];
const dogColors={'#':palette.outline,W:palette.white,B:palette.black,R:'#d96b78'};
const bird=['....#........','...#Y#.......','..#YY#.......','..#YYYY##....','..#YYYYYY#...','...#YBYOO#...','...#YYYYY#...','....#YYY#....','..##YYYY#....','.#YYYYYY#....','..######.....','....#.#......'];
const birdColors={'#':'#7c644e',Y:'#ffe177',B:'#3d3548',O:'#ed9871'};
const starPattern=['....##....','....YY....','...#YY#...','####YY####','#YYYYYYYY#','.#YYYYYY#.','..#YYYY#..','..#Y##Y#..','.#Y#..#Y#.','.##....##.'];
function star(c,x,y,scale=1){sprite(c,starPattern,x,y,scale,false,{'#':'#8d674a',Y:'#ffe58c'})}
function cloud(c,x,y,w=1){const p=['....######.........','..##########.......','..#############....','################...','###################','###################','..###############..'];sprite(c,p,x,y,w,false,{'#':'#fff9fb'})}
function hills(c,x,y,col){rect(c,x+10,y,30,5,col);rect(c,x+5,y+5,42,8,col);rect(c,x,y+13,54,12,col);rect(c,x-6,y+25,67,40,col)}
function flower(c,x,y,color){rect(c,x,y,2,8,'#70a68e');rect(c,x-3,y+4,4,2,'#70a68e');rect(c,x+1,y+2,4,2,'#70a68e');rect(c,x-3,y-4,8,7,color);rect(c,x-1,y-6,4,11,color);rect(c,x,y-2,2,2,'#ffdf92')}
function platform(c,x,y,w){rect(c,x,y,w,4,'#526d62');rect(c,x,y+4,w,6,'#b3d8bb');rect(c,x,y+10,w,9,'#d8b5b7');for(let i=x+3;i<x+w-2;i+=12){rect(c,i,y+13,5,3,'#bf929a')}rect(c,x,y+19,w,2,'#997a90')}
function drawHouse(c,x,y){rect(c,x+5,y+14,42,30,'#f3c9c5');rect(c,x+5,y+14,42,3,palette.outline);rect(c,x+5,y+14,3,30,palette.outline);rect(c,x+44,y+14,3,30,palette.outline);rect(c,x+5,y+42,42,3,palette.outline);for(let i=0;i<6;i++){rect(c,x+24-i*5,y+i*3,5+i*10,3,'#7b4b6d');rect(c,x+26-i*5,y+i*3,1+i*10,2,'#e690a8')}rect(c,x+2,y+16,48,4,'#b95d88');rect(c,x+19,y+25,17,19,palette.outline);rect(c,x+22,y+22,11,4,palette.outline);rect(c,x+22,y+27,11,17,'#8f648d')}
if(document.querySelector('#titleScene')){
 const titleCanvas=document.querySelector('#titleScene'),tc=titleCanvas.getContext('2d');
 tc.imageSmoothingEnabled=false;
 function renderTitle(time){
  rect(tc,0,0,480,300,'#d4cafa');
  rect(tc,0,0,480,34,'#c5b9ef');rect(tc,0,106,480,139,'#eddffc');
  cloud(tc,24,37,3);cloud(tc,373,43,3);cloud(tc,91,97,2);cloud(tc,311,94,2);
  rect(tc,404,105,25,4,'#fff0ae');rect(tc,398,109,37,26,'#fff0ae');rect(tc,404,135,25,5,'#fff0ae');
  for(const [x,y] of [[40,15],[156,29],[316,32],[454,14],[104,133],[352,127],[32,130],[444,167]]){
    star(tc,x,y+Math.round(Math.sin(time/450+x)*2),1);
  }
  hills(tc,0,188,'#c6b5e7');hills(tc,61,170,'#cebbe8');hills(tc,143,179,'#c1b2e2');hills(tc,229,168,'#cbb9e8');hills(tc,314,179,'#c0b0e5');hills(tc,406,166,'#d0bcea');
  hills(tc,28,216,'#b6dfc5');hills(tc,110,218,'#a9d6c3');hills(tc,316,216,'#b2ddc9');hills(tc,410,215,'#b9e0cd');
  tc.save();tc.translate(38,168);tc.scale(1.65,1.65);drawHouse(tc,0,0);tc.restore();
  rect(tc,0,243,480,5,'#536e64');rect(tc,0,248,480,9,'#bce0c4');rect(tc,0,257,480,43,'#e1bacb');
  for(let x=0;x<480;x+=24){rect(tc,x+4,263,10,4,'#cb9eb8');rect(tc,x+13,280,10,5,'#f4d5dc');rect(tc,x+4,296,10,4,'#cb9eb8')}
  for(const [x,col] of [[12,'#f7a8c8'],[140,'#f8d88b'],[169,'#f2add1'],[332,'#c6b0ef'],[363,'#ffe3a5'],[461,'#f1a9c8']])flower(tc,x,235,col);
  let bob=Math.round(Math.sin(time/650)*1.5);
  rect(tc,198,241,79,3,'#7d9d89');sprite(tc,dog,194,150+bob,3,false,dogColors);
  sprite(tc,bird,303,220+Math.round(Math.sin(time/400)*2),2,false,birdColors);
  star(tc,177,131,2);star(tc,293,133,2);star(tc,314,172,1);
  requestAnimationFrame(renderTitle);
 }
 requestAnimationFrame(renderTitle);
}
if(document.querySelector('#welcomePortrait')){
 const wc=document.querySelector('#welcomePortrait').getContext('2d');
 wc.imageSmoothingEnabled=false;rect(wc,0,0,180,180,'#f7d7ea');rect(wc,0,128,180,52,'#cce7d8');rect(wc,0,128,180,3,'#5a7468');
 cloud(wc,5,16,2);cloud(wc,130,25,2);star(wc,25,43,2);star(wc,136,52,2);star(wc,108,15,1);
 sprite(wc,dog,40,35,3,false,dogColors);sprite(wc,bird,131,105,2,false,birdColors);
 flower(wc,17,120,'#e9a8cf');flower(wc,163,120,'#f7d478');
 for(let x=4;x<180;x+=20){rect(wc,x,143,7,3,'#9ec6ae');rect(wc,x+8,166,8,3,'#b2d5c2')}
}
if(document.querySelector('#world')){
const c=document.querySelector('#world'),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;const W=c.width,H=c.height;
const platforms=[{x:100,y:157,w:62},{x:182,y:128,w:58},{x:257,y:157,w:56},{x:0,y:193,w:384}];
const initialStars=[{x:68,y:173},{x:132,y:139},{x:208,y:110},{x:280,y:139},{x:345,y:173}];
let stars=initialStars.map(s=>({...s,found:false})),player={x:13,y:161,vx:0,vy:0,grounded:true,dir:1},score=0,done=false;
const held={left:false,right:false};
function reset(){stars=initialStars.map(s=>({...s,found:false}));player={x:13,y:161,vx:0,vy:0,grounded:true,dir:1};score=0;done=false;held.left=held.right=false;document.querySelector('#score').textContent='0 / 5';document.querySelector('#complete').hidden=true}
function jump(){if(player.grounded&&!done){player.vy=-5.8;player.grounded=false}}
function bg(time){
rect(ctx,0,0,W,H,'#d8dcff');rect(ctx,0,0,W,22,'#c9c3f7');rect(ctx,0,22,W,66,'#d8dcff');rect(ctx,0,88,W,105,'#eee0fc');
rect(ctx,310,25,19,3,'#fef1b2');rect(ctx,305,30,29,19,'#fef1b2');rect(ctx,310,49,19,5,'#fef1b2');rect(ctx,308,34,3,12,'#fff6d3');
cloud(ctx,25,24,2);cloud(ctx,150,16,2);cloud(ctx,258,63,1);cloud(ctx,96,70,1);cloud(ctx,332,92,1);
for(const [x,y] of [[80,14],[133,46],[238,23],[295,78],[48,76],[360,16]]){rect(ctx,x,y,2,2,'#fff9df');}
hills(ctx,4,137,'#c4b4e7');hills(ctx,57,119,'#c5b8eb');hills(ctx,127,137,'#c3b4e5');hills(ctx,193,110,'#d3b7e8');hills(ctx,268,127,'#c5b2e4');hills(ctx,330,124,'#ceb9df');
hills(ctx,42,159,'#addbc5');hills(ctx,116,164,'#b8e0d0');hills(ctx,222,156,'#a7d5c1');hills(ctx,315,150,'#b9e2d0');
drawHouse(ctx,21,148);sprite(ctx,bird,57,133,1,false,birdColors);
for(const p of platforms.slice(0,-1))platform(ctx,p.x,p.y,p.w);
rect(ctx,0,193,W,4,'#536e64');rect(ctx,0,197,W,7,'#bfe2c9');rect(ctx,0,204,W,20,'#d8b8bf');
for(let i=0;i<W;i+=15){rect(ctx,i+3,209,7,3,'#c6a0ad');rect(ctx,i+10,219,5,3,'#eecfd2');}
for(const [x,y,color] of [[8,185,'#f7a8c8'],[90,185,'#e5aaca'],[174,185,'#f8d88b'],[247,185,'#bfa8ef'],[323,185,'#f0a8c5'],[374,185,'#ffe7a5'],[103,149,'#ffe4a1'],[228,120,'#f2afd2'],[306,149,'#fff0b2']])flower(ctx,x,y,color);
for(const s of stars)if(!s.found)star(ctx,s.x,s.y+Math.round(Math.sin(time/350+s.x)*2),1);
}
function update(dt){if(done)return;let target=(held.right?1:0)-(held.left?1:0);player.vx=target*2.2;if(target)player.dir=target;player.x=Math.max(0,Math.min(W-31,player.x+player.vx*dt));let oldY=player.y;player.vy+=.22*dt;player.y+=player.vy*dt;player.grounded=false;for(const p of platforms){if(player.vy>=0&&oldY+31<=p.y+1&&player.y+31>=p.y&&player.x+23>p.x&&player.x+8<p.x+p.w){player.y=p.y-31;player.vy=0;player.grounded=true;break}}
if(player.y>H){player.y=162;player.vy=0}
for(const s of stars){if(!s.found&&Math.abs(player.x+17-(s.x+5))<20&&Math.abs(player.y+15-(s.y+5))<23){s.found=true;score++;document.querySelector('#score').textContent=score+' / 5';if(score===5){done=true;document.querySelector('#complete').hidden=false}}}}
let last=performance.now();
function loop(time){let dt=Math.min(2,(time-last)/16.666);last=time;update(dt);bg(time);sprite(ctx,dog,player.x,player.y,1,player.dir<0,dogColors);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const gameButtons=[document.querySelector('#left'),document.querySelector('#right'),document.querySelector('#jump')];
function gameKey(e,down){if(![c,...gameButtons].includes(document.activeElement))return;const key=e.key;if(['ArrowLeft','ArrowRight',' ','ArrowUp'].includes(key)){e.preventDefault();if(key==='ArrowLeft')held.left=down;if(key==='ArrowRight')held.right=down;if(down&&(key===' '||key==='ArrowUp'))jump()}}
window.addEventListener('keydown',e=>gameKey(e,true));window.addEventListener('keyup',e=>gameKey(e,false));window.addEventListener('blur',()=>{held.left=held.right=false});c.addEventListener('click',()=>{c.focus();jump()});
for(const [id,direction] of [['left','left'],['right','right']]){const b=document.querySelector('#'+id);b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);held[direction]=true});for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,()=>held[direction]=false);b.addEventListener('keydown',e=>{if(e.key==='Enter'){held[direction]=true;e.preventDefault()}});b.addEventListener('keyup',e=>{if(e.key==='Enter')held[direction]=false})}
document.querySelector('#jump').addEventListener('click',jump);document.querySelector('#playAgain').addEventListener('click',()=>{reset();c.focus()});
}
if(document.querySelector('#portrait')){
const portrait=document.querySelector('#portrait').getContext('2d');portrait.imageSmoothingEnabled=false;rect(portrait,0,0,64,64,'#fce5f0');star(portrait,46,8,1);sprite(portrait,dog,15,12,1,false,dogColors);sprite(portrait,bird,43,42,1,false,birdColors);
}
if(document.querySelector('#moon')){
const moon=document.querySelector('#moon').getContext('2d');moon.imageSmoothingEnabled=false;rect(moon,0,0,240,156,'#302b53');for(let i=0;i<55;i++){let x=(i*67+11)%240,y=(i*31+27)%156;rect(moon,x,y,2+(i%4===0?1:0),2,i%3?'#aaa0dd':'#ffdb91')};for(let y=0;y<100;y++){for(let x=0;x<100;x++){let dx=x-50,dy=y-50;if(dx*dx+dy*dy<2350){let shade=dx>17?'#827eaa':dx>4?'#b0a8cf':'#ede3bb';if((x*13+y*17)%97<4)shade='#c5b9ac';rect(moon,70+x,24+y,1,1,shade)}}}for(const [x,y,r] of [[91,52,7],[119,74,11],[97,97,5],[138,42,6],[145,108,8]]){for(let j=-r;j<r;j++)for(let i=-r;i<r;i++)if(i*i+j*j<r*r)rect(moon,x+i,y+j,1,1,'#c5b9ac')}star(moon,27,31,2);star(moon,188,89,2);
}
if(document.querySelector('#fileDialog')){
const fileDialog=document.querySelector('#fileDialog');document.querySelector('#closeDialog').addEventListener('click',()=>fileDialog.close());document.querySelector('#okayDialog').addEventListener('click',()=>fileDialog.close());
document.querySelectorAll('.work-open').forEach(button=>button.addEventListener('click',async()=>{
const file=button.dataset.file;
if(location.protocol!=='file:'){
try{const response=await fetch(file,{method:'HEAD'});if(response.ok&&!response.headers.get('content-type')?.includes('text/html')){location.href=file;return}}catch(e){}
}
document.querySelector('#fileMessage').textContent='This assignment document has not been uploaded yet.';fileDialog.showModal();
}));

}
