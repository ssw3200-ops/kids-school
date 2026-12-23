/* 꼬마 놀이학교 — 그림 그리기 (도안 고르기 · 따라 그리기 · 색칠하기) */
(()=>{
const K=window.KG,$=s=>document.querySelector(s),SZ=800;

/* ---------- 도안 그리기 도구 (600x600) ---------- */
const EYE=(x,y,r=20)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#222" stroke="none"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.34}" fill="#fff" stroke="none"/>`;
const EYES=(x1,x2,y,r)=>EYE(x1,y,r)+EYE(x2,y,r);
const SMILE=(x,y,w=26)=>`<path d="M${x-w} ${y}q${w} ${w*.85} ${w*2} 0" fill="none"/>`;
const CHEEKS=(x1,x2,y)=>`<ellipse cx="${x1}" cy="${y}" rx="22" ry="13"/><ellipse cx="${x2}" cy="${y}" rx="22" ry="13"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}"${f?` fill="${f}"`:''}/>`;
const E=(x,y,rx,ry,ex='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${ex}/>`;
const P=(d,ex='')=>`<path d="${d}" ${ex}/>`;
const L=d=>`<path d="${d}" fill="none"/>`;
const R=(x,y,w,h,r,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${ex}/>`;
const mirror=d=>P(d,'transform="translate(600 0) scale(-1 1)"');
const spiral=(cx,cy,turns,maxR)=>{let d='';const n=turns*36;for(let i=6;i<=n;i++){const t=i/36*2*Math.PI,r=maxR*i/n;d+=(i>6?'L':'M')+(cx+r*Math.cos(t)).toFixed(1)+' '+(cy+r*Math.sin(t)).toFixed(1)}return L(d)};
const star=(cx,cy,R1,r1)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r1:R1;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return P(d+'Z')};
const wavy=(cx,cy,r,amp,k)=>{let d='';for(let i=0;i<=120;i++){const t=i/120*2*Math.PI,rr=r+amp*Math.sin(k*t);d+=(i?'L':'M')+(cx+rr*Math.cos(t)).toFixed(1)+' '+(cy+rr*Math.sin(t)).toFixed(1)}return P(d+'Z')};
const svg=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><g fill="#fff" stroke="#222" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;

const PAGES=[
/* 공주 */
{id:'princess',c:'princess',n:'공주님',s:P('M150 300 C130 150 200 80 300 80 C400 80 470 150 450 300 C470 400 430 470 400 480 L200 480 C170 470 130 400 150 300Z')+P('M200 470 C200 420 250 400 300 400 C350 400 400 420 400 470 L430 580 L170 580Z')+R(280,360,40,50,10)+C(300,280,120)+P('M185 250 C200 170 260 150 300 170 C340 150 400 170 415 250 C380 215 340 205 300 220 C260 205 220 215 185 250Z')+P('M240 178 L230 105 L270 140 L300 88 L330 140 L370 105 L360 178Z')+C(300,150,11)+EYES(255,345,295,20)+SMILE(300,340,24)+CHEEKS(222,378,330)+L('M255 410 q45 35 90 0')+C(300,445,11)+L('M200 520 H400')},
{id:'crown',c:'princess',n:'왕관',s:C(120,170,20)+C(300,128,22)+C(480,170,20)+P('M150 390 L120 190 L220 290 L300 150 L380 290 L480 190 L450 390Z')+R(135,380,330,75,24)+C(220,417,17)+C(300,417,22)+C(380,417,17)+EYES(255,345,320,18)+SMILE(300,352,22)+CHEEKS(215,385,350)+star(480,80,22,9)+star(110,90,16,7)},
{id:'castle',c:'princess',n:'성',s:L('M300 75 V30')+P('M300 30 L348 43 L300 56Z')+L('M140 125 V90')+P('M140 90 L178 100 L140 110Z')+L('M460 125 V90')+P('M460 90 L498 100 L460 110Z')+R(235,170,130,180,0)+P('M222 178 L300 70 L378 178Z')+C(300,240,26)+P('M170 530 V330 H200 V305 H235 V330 H275 V305 H325 V330 H365 V305 H400 V330 H430 V530Z')+R(85,225,110,305,0)+P('M72 230 L140 120 L208 230Z')+R(405,225,110,305,0)+P('M392 230 L460 120 L528 230Z')+R(120,290,40,60,20)+R(440,290,40,60,20)+P('M255 530 V450 A45 45 0 0 1 345 450 V530Z')+L('M300 405 V530')+L('M30 530 H570')+C(110,440,10)+C(490,440,10)},
{id:'dress',c:'princess',n:'드레스',s:E(212,145,42,34)+E(388,145,42,34)+P('M240 118 L360 118 L382 262 L218 262Z')+L('M262 118 q38 40 76 0')+P('M218 258 C180 380 110 470 88 540 L512 540 C490 470 420 380 382 258Z')+R(200,245,200,32,16)+P('M300 261 l-26 -16 v32Z M300 261 l26 -16 v32Z')+C(300,261,9)+L('M88 540 q35 -32 70 0 q35 -32 70 0 q35 -32 72 0 q35 -32 70 0 q35 -32 72 0')+L('M200 400 C230 430 370 430 400 400')+star(240,340,16,7)+star(360,340,16,7)+star(300,470,18,8)+star(170,480,13,6)+star(430,480,13,6)},
/* 동물 */
{id:'cat',c:'animal',n:'고양이',s:P('M170 200 L180 60 L290 140Z')+mirror('M170 200 L180 60 L290 140Z')+P('M410 500 C530 500 560 380 500 340 C485 330 470 345 478 360 C510 400 490 460 405 455Z')+E(300,470,130,100)+E(240,555,45,28)+E(360,555,45,28)+C(300,280,160)+L('M300 122 v38 M262 128 v30 M338 128 v30')+EYES(240,360,280,24)+P('M285 322 h30 l-15 14Z','fill="#222"')+L('M300 336 q-15 22 -35 8 M300 336 q15 22 35 8')+L('M150 305 h-55 M152 330 l-52 16 M450 305 h55 M448 330 l52 16')+CHEEKS(200,400,340)},
{id:'dog',c:'animal',n:'강아지',s:P('M420 440 C500 420 520 350 500 320 C480 360 450 390 410 400Z')+E(300,470,135,100)+E(235,555,45,28)+E(365,555,45,28)+E(300,265,165,150)+P('M160 180 C95 185 70 320 125 365 C165 360 185 270 180 195Z')+mirror('M160 180 C95 185 70 320 125 365 C165 360 185 270 180 195Z')+E(362,255,52,46)+EYES(240,362,260,22)+E(300,338,72,50)+E(300,314,26,17,'fill="#222"')+L('M300 331 v18 M300 349 q-18 18 -36 4 M300 349 q18 18 36 4')+CHEEKS(198,402,335)},
{id:'rabbit',c:'animal',n:'토끼',s:E(235,140,42,115,'transform="rotate(-10 235 140)"')+E(235,150,18,78,'transform="rotate(-10 235 140)"')+E(365,140,42,115,'transform="rotate(10 365 140)"')+E(365,150,18,78,'transform="rotate(10 365 140)"')+C(425,500,38)+E(300,480,125,95)+E(245,560,42,25)+E(355,560,42,25)+C(300,300,140)+EYES(248,352,295,20)+P('M288 332 h24 l-12 13Z','fill="#222"')+L('M300 346 q-14 18 -30 5 M300 346 q14 18 30 5')+CHEEKS(205,395,342)},
{id:'bear',c:'animal',n:'곰',s:C(190,150,55)+C(190,150,27)+C(410,150,55)+C(410,150,27)+E(300,480,140,100)+E(300,495,75,60)+E(235,560,45,28)+E(365,560,45,28)+C(300,285,155)+E(300,345,68,50)+E(300,322,28,18,'fill="#222"')+L('M300 340 v15 M300 355 q-15 15 -30 3 M300 355 q15 15 30 3')+EYES(240,360,270,20)+CHEEKS(200,400,330)},
{id:'pig',c:'animal',n:'돼지',s:P('M170 170 L175 80 L260 140Z')+mirror('M170 170 L175 80 L260 140Z')+E(300,470,140,100)+R(215,515,45,50,14)+R(340,515,45,50,14)+L('M440 455 q35 -5 30 -35 q-5 -22 -22 -8 q-12 15 14 24')+E(300,280,170,145)+E(300,320,62,44)+E(280,320,10,15,'fill="#222"')+E(320,320,10,15,'fill="#222"')+EYES(225,375,250,20)+SMILE(300,385,30)+CHEEKS(180,420,320)},
{id:'chick',c:'animal',n:'병아리',s:L('M250 505 l-22 55 M250 505 v60 M250 505 l22 55 M350 505 l-22 55 M350 505 v60 M350 505 l22 55')+L('M290 170 q-15 -55 15 -70 M305 170 q15 -55 55 -40')+E(300,340,165,175)+P('M145 320 C95 340 95 420 150 430 C162 400 162 350 145 320Z')+mirror('M145 320 C95 340 95 420 150 430 C162 400 162 350 145 320Z')+P('M272 300 L328 300 L300 338Z')+EYES(245,355,262,20)+CHEEKS(210,390,322)+E(300,440,80,55)},
/* 바다 */
{id:'fish',c:'sea',n:'물고기',s:P('M220 205 C250 110 340 120 370 205Z')+P('M260 395 C280 455 330 455 345 395Z')+P('M420 300 L545 205 C515 260 515 340 545 395Z')+E(270,300,175,120)+L('M175 205 C215 265 215 335 175 395')+L('M265 255 q25 25 0 50 M310 235 q25 30 0 60 M310 315 q25 30 0 60 M355 265 q25 30 0 60')+EYE(140,280,20)+L('M108 330 q20 16 40 0')+C(70,165,18)+C(110,105,26)+C(55,60,14)},
{id:'whale',c:'sea',n:'고래',s:P('M90 330 C90 180 300 150 420 230 C470 260 490 300 520 255 C540 225 575 235 562 280 C550 330 505 345 470 342 C440 430 330 470 230 470 C140 470 90 410 90 330Z')+L('M108 385 C200 445 350 445 445 372')+P('M300 395 C320 445 380 450 405 418Z')+L('M230 170 q-10 -50 -45 -72 M230 170 V82 M230 170 q10 -50 45 -72')+EYE(185,305,20)+SMILE(175,360,28)+E(250,365,22,13)+C(470,120,20)+C(520,80,12)},
{id:'octopus',c:'sea',n:'문어',s:[170,235,300,365,430].map((x,i)=>P(`M${x-30} 330 C${x-35} 430 ${x-(i%2?20:55)} 480 ${x-15} 512 C${x+20} 532 ${x+30} 470 ${x+30} 330Z`)).join('')+E(300,240,155,150)+C(230,150,18)+C(372,140,22)+C(300,108,14)+EYES(250,350,250,22)+SMILE(300,300,30)+CHEEKS(205,395,300)},
{id:'turtle',c:'sea',n:'거북이',s:C(515,330,60)+P('M110 395 L55 420 L112 432Z')+E(180,425,42,32)+E(420,425,42,32)+P('M120 390 C120 170 480 170 480 390Z')+R(105,375,390,42,21)+P('M300 255 L340 278 L340 322 L300 345 L260 322 L260 278Z')+C(185,330,28)+C(415,330,28)+L('M300 255 V232 M260 278 L205 262 M340 278 L395 262')+EYE(532,315,13)+L('M505 352 q20 15 40 -4')},
/* 곤충 */
{id:'butterfly',c:'bug',n:'나비',s:P('M300 300 C220 120 60 120 90 250 C110 330 220 330 300 300Z')+mirror('M300 300 C220 120 60 120 90 250 C110 330 220 330 300 300Z')+P('M300 310 C200 330 130 420 190 480 C250 520 300 420 300 310Z')+mirror('M300 310 C200 330 130 420 190 480 C250 520 300 420 300 310Z')+C(185,225,32)+C(415,225,32)+C(130,255,15)+C(470,255,15)+C(225,425,22)+C(375,425,22)+E(300,345,32,108)+L('M285 160 C270 110 245 92 225 86 M315 160 C330 110 355 92 375 86')+C(222,84,14,'#222')+C(378,84,14,'#222')+C(300,195,50)+EYES(282,318,190,11)+L('M286 212 q14 12 28 0')},
{id:'ladybug',c:'bug',n:'무당벌레',s:L('M270 125 C255 80 230 65 210 62 M330 125 C345 80 370 65 390 62')+C(208,60,14,'#222')+C(392,60,14,'#222')+C(300,355,170)+L('M300 285 V522')+C(215,335,32,'#222')+C(385,335,32,'#222')+C(230,445,26,'#222')+C(370,445,26,'#222')+C(300,200,95)+EYES(265,335,195,20)+SMILE(300,240,25)+E(232,236,16,10)+E(368,236,16,10)},
{id:'bee',c:'bug',n:'꿀벌',s:E(270,175,58,90,'transform="rotate(-20 270 175)"')+E(365,175,58,90,'transform="rotate(20 365 175)"')+P('M492 325 L548 340 L492 357Z')+E(330,340,170,120)+L('M300 222 Q285 340 300 458 M370 224 Q355 340 370 456 M440 249 Q455 340 440 431')+L('M150 245 C140 200 120 180 100 175 M200 240 C205 195 220 175 240 165')+C(98,172,13,'#222')+C(242,163,13,'#222')+C(175,330,95)+EYES(150,205,318,18)+SMILE(177,362,22)+CHEEKS(120,232,365)},
{id:'snail',c:'bug',n:'달팽이',s:L('M185 245 L160 152 M225 245 L245 152')+C(160,140,24)+C(165,145,11,'#222')+C(245,140,24)+C(250,145,11,'#222')+P('M120 470 C70 470 70 420 100 400 C130 380 140 330 150 280 C160 220 250 220 250 290 L250 400 L510 410 C545 412 545 470 510 470Z')+L('M178 318 q20 16 40 0')+E(165,350,16,10)+C(370,300,135)+spiral(370,300,3,118)+C(470,140,10)+C(505,95,6)},
/* 음식 */
{id:'icecream',c:'food',n:'아이스크림',s:C(300,145,90)+R(262,108,24,9,4,'transform="rotate(-30 274 112)"')+R(330,95,24,9,4,'transform="rotate(25 342 99)"')+R(290,175,24,9,4,'transform="rotate(10 302 179)"')+L('M300 25 q12 -18 32 -14')+C(300,52,28)+P('M195 300 L300 565 L405 300Z')+L('M246 420 H354 M269 480 H331 M246 420 L331 480 M354 420 L269 480')+C(300,255,120)+E(225,372,22,32)+E(300,385,22,36)+E(372,368,20,28)+EYES(255,345,250,18)+SMILE(300,290,22)+CHEEKS(215,385,290)},
{id:'cake',c:'food',n:'케이크',s:E(300,505,235,40)+R(110,330,380,170,24)+R(170,200,260,140,22)+L('M170 240 q20 30 40 0 q25 35 50 0 q25 35 50 0 q25 35 50 0 q25 35 50 0 q10 20 20 0')+[215,287,359].map(x=>R(x,120,26,80,6)+P(`M${x+13} 105 C${x-5} 85 ${x+13} 62 ${x+13} 55 C${x+13} 62 ${x+31} 85 ${x+13} 105Z`)).join('')+L('M110 470 H490')+EYES(250,350,405,18)+SMILE(300,440,25)+CHEEKS(205,395,440)},
{id:'apple',c:'food',n:'사과',s:L('M300 205 q-6 -62 20 -95')+P('M312 142 C350 92 420 100 432 122 C402 162 342 166 312 142Z')+L('M330 140 Q380 125 425 122')+P('M300 200 C220 140 110 180 110 320 C110 450 210 540 300 500 C390 540 490 450 490 320 C490 180 380 140 300 200Z')+L('M160 300 q8 -58 50 -88')+EYES(250,350,330,20)+SMILE(300,380,25)+CHEEKS(210,390,385)},
{id:'watermelon',c:'food',n:'수박',s:'<g transform="translate(0 40)">'+P('M70 230 A230 230 0 0 0 530 230Z')+L('M112 230 A188 188 0 0 0 488 230')+[[180,280],[420,280],[225,370],[375,370],[300,410]].map(([x,y])=>E(x,y,8,13,'fill="#222"')).join('')+EYES(250,350,290,18)+SMILE(300,330,25)+'</g>'},
{id:'cupcake',c:'food',n:'컵케이크',s:P('M150 330 L190 530 L410 530 L450 330Z')+L('M210 330 L230 530 M265 330 L275 530 M335 330 L325 530 M390 330 L370 530')+P('M130 345 C85 335 95 260 150 260 C140 200 210 170 250 200 C270 140 340 140 360 200 C400 170 470 200 450 260 C505 260 515 335 470 345Z')+L('M300 108 q10 -25 35 -30')+C(300,135,30)+EYES(255,345,270,18)+SMILE(300,305,25)+CHEEKS(215,385,305)},
{id:'donut',c:'food',n:'도넛',s:C(300,300,215)+wavy(300,300,172,16,9)+C(300,300,62)+[[0,215,40],[40,262,-30],[80,240,60],[130,230,20],[170,260,-50],[215,245,30],[260,232,-20],[300,255,45],[335,240,-35]].map(([a,r,rot])=>{const t=a*Math.PI/180,x=300+(r-115)*Math.cos(t)*1.1,y=300+(r-115)*Math.sin(t)*1.1;return R(x-14,y-5,28,10,5,`transform="rotate(${rot} ${x} ${y})"`)}).join('')},
/* 탈것 */
{id:'car',c:'ride',n:'자동차',s:P('M70 400 C70 340 110 320 160 320 L200 230 C210 210 230 200 260 200 L380 200 C410 200 430 215 445 240 L480 320 C530 320 540 350 540 400 C540 430 520 440 500 440 L100 440 C80 440 70 425 70 400Z')+P('M222 310 L252 235 L320 235 L320 310Z')+P('M345 310 L345 235 L402 235 L438 310Z')+L('M332 322 V430')+R(350,345,34,12,6)+E(515,368,15,22)+R(62,385,40,22,10)+C(170,445,58)+C(170,445,22)+C(430,445,58)+C(430,445,22)},
{id:'bus',c:'ride',n:'버스',s:R(60,170,480,280,40)+R(90,210,75,80,12)+R(185,210,75,80,12)+R(280,210,75,80,12)+R(375,210,70,215,10)+L('M410 210 V425')+R(462,210,55,120,12)+L('M60 340 H375 M445 340 H540')+C(522,392,15)+R(250,140,100,30,10)+C(160,452,55)+C(160,452,20)+C(430,452,55)+C(430,452,20)},
{id:'rocket',c:'ride',n:'로켓',s:P('M215 330 C150 360 140 430 150 470 L215 420Z')+mirror('M215 330 C150 360 140 430 150 470 L215 420Z')+P('M250 455 C240 520 280 540 300 585 C320 540 360 520 350 455Z')+P('M275 455 C270 500 290 515 300 545 C310 515 330 500 325 455Z')+P('M300 60 C380 140 400 260 390 420 L210 420 C200 260 220 140 300 60Z')+C(300,230,52)+C(300,230,32)+R(232,412,136,38,12)+star(95,120,30,13)+star(505,175,24,10)+star(110,330,20,8)+star(490,360,26,11)},
{id:'boat',c:'ride',n:'배',s:C(110,110,42)+L('M110 45 V30 M110 175 V190 M45 110 H30 M175 110 H190 M64 64 L54 54 M156 64 L166 54')+L('M300 400 V100')+P('M300 100 L300 60 L352 80Z')+P('M312 120 L312 370 L470 370Z')+P('M288 160 L288 370 L160 370Z')+P('M90 400 L510 400 L450 490 L150 490Z')+C(210,445,16)+C(300,445,16)+C(390,445,16)+L('M30 530 q40 -30 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0')}
];
const CATS=[{id:'animal',t:'동물',i:'dog-face'},{id:'princess',t:'공주',i:'crown'},{id:'sea',t:'바다',i:'tropical-fish'},{id:'bug',t:'곤충',i:'lady-beetle'},{id:'food',t:'음식',i:'shortcake'},{id:'ride',t:'탈것',i:'rocket'},{id:'gal',t:'내 작품',i:'framed-picture'}];
const COLORS=['#ff3b30','#ff6b6b','#ff8fab','#ffc2d1','#ff9500','#ffb347','#ffd60a','#fff07a','#a3e635','#34c759','#14a37f','#7ee8c9','#5ac8fa','#4c7dff','#1d4ed8','#a5b4fc','#af52de','#d8b4fe','#8d5a3b','#c9a27e','#ffd9b3','#ffffff','#9ca3af','#4b5563','#111827'];
const TOOLS=[{id:'fill',t:'채우기',i:'bucket'},{id:'brush',t:'붓',i:'paintbrush'},{id:'crayon',t:'크레용',i:'crayon'},{id:'glitter',t:'반짝이',i:'sparkles'},{id:'rainbow',t:'무지개',i:'rainbow'},{id:'eraser',t:'지우개',i:''}];
const SIZES=[10,22,40];
const ERASER='<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><g transform="rotate(-35 16 16)"><rect x="4" y="10" width="24" height="12" rx="3" fill="#ff8fab"/><rect x="4" y="10" width="9" height="12" rx="3" fill="#5ac8fa"/><rect x="4" y="19" width="24" height="3" rx="1.5" fill="rgba(0,0,0,.15)"/></g></svg>';

/* ---------- 상태 ---------- */
let cat=K.store.get('art-cat','animal'),page=null,mode='color',tool='fill',color=COLORS[0],size=SIZES[1],hue=0,busy=false,drawing=false,last=null,mask=null;
const undo=[];
let gcv,pcv,lcv,fcv,gctx,pctx,lctx,fctx;

function home(){document.body.classList.remove('editing');$('#artHome').classList.remove('hidden');$('#editor').classList.add('hidden');renderCats();renderPages();K.speak([['어떤 그림을 그려볼까?']])}
function renderCats(){$('#cats').innerHTML=CATS.map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="${c.id===cat}">${K.I(c.i)}<span>${c.t}</span></button>`).join('')}
function renderPages(){const box=$('#pages');
  if(cat==='gal'){const g=K.store.get('kid-gallery',[]);
    box.innerHTML=g.length?g.map(x=>`<figure class="work"><img src="${x.img.replace(/"/g,'')}" alt="${x.n.replace(/[<>"&]/g,'')}"><figcaption>${x.n.replace(/[<>"&]/g,'')}</figcaption></figure>`).join(''):`<div class="empty">${K.I('framed-picture')}<p>아직 작품이 없어요.<br>도안을 골라 완성하면 여기에 모여요!</p></div>`;return}
  box.innerHTML=PAGES.filter(p=>p.c===cat).map(p=>`<button class="tile" data-page="${p.id}">${svg(p.s)}<span>${p.n}</span></button>`).join('')}

function pickPage(id){page=PAGES.find(p=>p.id===id);$('#mPrev').innerHTML=svg(page.s);$('#mName').textContent=page.n;$('#modeSheet').classList.remove('hidden');K.speak([[page.n+'! 어떻게 놀까?']])}

/* ---------- 편집기 ---------- */
function setup(){if(pcv)return;
  [gcv,pcv,lcv,fcv]=['#gcv','#pcv','#lcv','#fcv'].map(s=>$(s));[gctx,pctx,lctx,fctx]=[gcv,pcv,lcv,fcv].map(c=>c.getContext('2d',{willReadFrequently:true}));
  $('#tools').innerHTML=TOOLS.map(t=>`<button class="tool" data-tool="${t.id}" aria-label="${t.t}">${t.i?K.I(t.i):ERASER}<span>${t.t}</span></button>`).join('')+'<span class="vsep"></span>'+SIZES.map((s,i)=>`<button class="size" data-size="${s}" aria-label="굵기 ${i+1}"><i style="width:${8+i*7}px;height:${8+i*7}px"></i></button>`).join('');
  $('#pal').innerHTML=COLORS.map(c=>`<button class="pencil" data-color="${c}" aria-label="색 ${c}"><svg viewBox="0 0 34 120" aria-hidden="true"><path d="M17 2 L32 34 H2Z" fill="#f3d3a1"/><path d="M17 2 L23.5 16 H10.5Z" fill="${c}"/><rect x="2" y="33" width="30" height="85" rx="5" fill="${c}"/><rect x="2" y="33" width="9" height="85" rx="4" fill="rgba(255,255,255,.35)"/><rect x="24" y="33" width="8" height="85" rx="4" fill="rgba(0,0,0,.12)"/><path d="M2 34 H32" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg></button>`).join('');
  const cv=fcv;
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>cv.addEventListener(ev,()=>{if(drawing){drawing=false}}));
}
function open(m){mode=m;$('#modeSheet').classList.add('hidden');setup();
  document.body.classList.add('editing');$('#artHome').classList.add('hidden');$('#editor').classList.remove('hidden');$('#eName').textContent=page.n;
  pctx.clearRect(0,0,SZ,SZ);fctx.clearRect(0,0,SZ,SZ);undo.length=0;
  tool=mode==='trace'?'brush':'fill';if(mode==='trace')color='#4c7dff';
  applyMode();sync();window.scrollTo(0,0);
  prep(svg(page.s)).then(()=>K.speak([[mode==='trace'?'흐린 선을 따라 그려 봐요':'색을 고르고 칸을 콕 눌러 봐요']]))}
function applyMode(){gcv.style.opacity=mode==='trace'?1:0;lcv.style.opacity=mode==='trace'?0:1;document.querySelector('[data-tool=fill]').classList.toggle('hidden',mode==='trace');$('#eDone').textContent=mode==='trace'?'다 그렸어요':'완성!'}
function prep(src){return new Promise(res=>{const img=new Image();img.onload=()=>{
  const c=document.createElement('canvas');c.width=c.height=SZ;const x=c.getContext('2d');x.drawImage(img,0,0,SZ,SZ);
  const p=x.getImageData(0,0,SZ,SZ).data,ln=lctx.createImageData(SZ,SZ),gd=gctx.createImageData(SZ,SZ),a2=ln.data,g2=gd.data;mask=new Uint8Array(SZ*SZ);
  for(let i=0,j=0;i<p.length;i+=4,j++){const lum=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255,a=p[i+3]*(1-lum);if(a>=110)mask[j]=1;
    a2[i]=43;a2[i+1]=45;a2[i+2]=66;a2[i+3]=a;g2[i]=150;g2[i+1]=172;g2[i+2]=235;g2[i+3]=a*.6}
  lctx.putImageData(ln,0,0);gctx.putImageData(gd,0,0);URL.revokeObjectURL(img.src);res()};img.onerror=()=>res();
  img.src=URL.createObjectURL(new Blob([src],{type:'image/svg+xml'}))})}
function sync(){document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
  document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===size));
  document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.color===color));
  $('#cwrap').style.setProperty('--cur',color)}

function pos(e){const r=fcv.getBoundingClientRect();return[(e.clientX-r.left)*SZ/r.width,(e.clientY-r.top)*SZ/r.height]}
function snap(){undo.push(pctx.getImageData(0,0,SZ,SZ));if(undo.length>10)undo.shift()}
function down(e){e.preventDefault();if(busy)return;const p=pos(e);
  if(tool==='fill'){if(mode==='color'&&mask)fill(p[0],p[1]);return}
  try{fcv.setPointerCapture(e.pointerId)}catch(x){}snap();drawing=true;last=p;seg(p,[p[0]+.1,p[1]+.1])}
function move(e){if(!drawing)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs.length?evs:[e]){const p=pos(ev);seg(last,p);last=p}}
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
function stroke(c,a,b,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
function seg(a,b){const c=pctx,d=dist(a,b);c.save();
  if(tool==='eraser'){c.globalCompositeOperation='destination-out';stroke(c,a,b,size*1.5,'#000');if(Math.random()<.3)spawn(b[0],b[1],1,'#c9d3ea',2)}
  else if(tool==='brush'){stroke(c,a,b,size,color);if(Math.random()<.35)spawn(b[0],b[1],1,color,3)}
  else if(tool==='rainbow'){hue=(hue+d*.7)%360;const col=`hsl(${hue} 95% 58%)`;stroke(c,a,b,size,col);if(Math.random()<.6)spawn(b[0],b[1],1,col,3)}
  else if(tool==='crayon'){c.globalAlpha=.5;stroke(c,a,b,size*.85,color);c.fillStyle=color;
    for(let s=0;s<=d;s+=2.5){const t=d?s/d:0,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;for(let k=0;k<size*.45;k++){const an=Math.random()*6.283,rr=Math.random()*size*.55;c.globalAlpha=.3+Math.random()*.6;c.fillRect(x+Math.cos(an)*rr,y+Math.sin(an)*rr,2.4,2.4)}}}
  else if(tool==='glitter'){stroke(c,a,b,size,color);const n=Math.max(1,d/5);for(let k=0;k<n;k++){const t=Math.random(),x=a[0]+(b[0]-a[0])*t+(Math.random()-.5)*size,y=a[1]+(b[1]-a[1])*t+(Math.random()-.5)*size;c.globalAlpha=.6+Math.random()*.4;c.fillStyle=Math.random()<.7?'#fff':'#fff6b0';const s=1.5+Math.random()*2.5;c.fillRect(x,y,s,s);if(Math.random()<.08)spark(c,x,y,5+Math.random()*5,'#fff')}
    if(Math.random()<.7)spawn(b[0],b[1],2,null,4)}
  c.restore()}
function spark(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()}

/* 채우기: 선 사이 칸을 찾아 물감이 번지듯 칠함 */
function fill(fx,fy){const sx=fx|0,sy=fy|0;if(sx<0||sy<0||sx>=SZ||sy>=SZ)return;const s=sy*SZ+sx;if(mask[s])return;
  busy=true;snap();const N=SZ*SZ,vis=new Uint8Array(N),st=[s],list=[];vis[s]=1;
  while(st.length){const i=st.pop();list.push(i);const x=i%SZ;
    if(x>0&&!vis[i-1]&&!mask[i-1]){vis[i-1]=1;st.push(i-1)}if(x<SZ-1&&!vis[i+1]&&!mask[i+1]){vis[i+1]=1;st.push(i+1)}
    if(i>=SZ&&!vis[i-SZ]&&!mask[i-SZ]){vis[i-SZ]=1;st.push(i-SZ)}if(i<N-SZ&&!vis[i+SZ]&&!mask[i+SZ]){vis[i+SZ]=1;st.push(i+SZ)}}
  const n0=list.length;for(let k=0;k<n0;k++){const i=list[k],x=i%SZ,y=(i/SZ)|0;
    if(!(mask[i-1]||mask[i+1]||mask[i-SZ]||mask[i+SZ]))continue;
    for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=SZ||yy>=SZ)continue;const j=yy*SZ+xx;if(!vis[j]&&mask[j]){vis[j]=1;list.push(j)}}}
  const Ln=list.length,dd=new Uint16Array(Ln);let maxd=0;
  for(let k=0;k<Ln;k++){const i=list[k],dx=i%SZ-sx,dy=((i/SZ)|0)-sy,v=Math.sqrt(dx*dx+dy*dy)|0;dd[k]=v;if(v>maxd)maxd=v}
  const cnt=new Uint32Array(maxd+2);for(let k=0;k<Ln;k++)cnt[dd[k]+1]++;for(let d=1;d<cnt.length;d++)cnt[d]+=cnt[d-1];
  const at=cnt.slice(),ord=new Int32Array(Ln);for(let k=0;k<Ln;k++)ord[at[dd[k]]++]=list[k];
  const r=parseInt(color.slice(1,3),16),g=parseInt(color.slice(3,5),16),b=parseInt(color.slice(5,7),16);
  const img=pctx.getImageData(0,0,SZ,SZ),D=img.data;let done=0;const t0=performance.now(),dur=Math.min(650,220+maxd*.8);
  spawn(fx,fy,22,null,9);K.tone(true,'pop');
  const step=t=>{const f=Math.min(1,(t-t0)/dur),e=1-(1-f)*(1-f),upto=f>=1?Ln:cnt[Math.min(maxd+1,Math.ceil(e*(maxd+1)))];
    for(;done<upto;done++){const p=ord[done]*4;D[p]=r;D[p+1]=g;D[p+2]=b;D[p+3]=255}pctx.putImageData(img,0,0);
    if(f<1)requestAnimationFrame(step);else busy=false};requestAnimationFrame(step)}

/* 반짝 효과 */
const parts=[];let raf=0;const BR=['#ff6b6b','#ffd60a','#5ac8fa','#34c759','#af52de','#ff9500'];
function spawn(x,y,n,col,sp){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*sp,vy:(Math.random()-.5)*sp-1.2,l:1,s:6+Math.random()*10,c:col||BR[(Math.random()*BR.length)|0]});if(!raf)raf=requestAnimationFrame(tick)}
function tick(){fctx.clearRect(0,0,SZ,SZ);for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.l-=.028;if(p.l<=0){parts.splice(i,1);continue}
    fctx.globalAlpha=p.l;spark(fctx,p.x,p.y,p.s*p.l+2,p.c)}fctx.globalAlpha=1;raf=parts.length?requestAnimationFrame(tick):0}

function compose(sz,withLines){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,sz,sz);x.drawImage(pcv,0,0,sz,sz);if(withLines)x.drawImage(lcv,0,0,sz,sz);return c}
function finish(){
  if(mode==='trace'){mode='color';lcv.style.opacity=1;applyMode();tool='fill';sync();
    spawn(SZ/2,SZ/2,40,null,14);K.confetti();K.tone(true);K.speak([['잘 따라 그렸어요! 이제 색칠해 볼까?']]);return}
  const img=compose(360,true).toDataURL('image/jpeg',.82);
  const g=K.store.get('kid-gallery',[]);g.unshift({n:page.n,img});K.store.set('kid-gallery',g.slice(0,12));
  $('#dImg').src=compose(600,true).toDataURL('image/png');$('#artDone').classList.remove('hidden');K.confetti();K.tone(true);K.speak([['와! 멋진 작품이에요!']])}

/* 이벤트 */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.cat){cat=b.dataset.cat;K.store.set('art-cat',cat);renderCats();renderPages();return}
  if(b.dataset.page){pickPage(b.dataset.page);return}
  if(b.dataset.open){open(b.dataset.open);return}
  if(b.id==='mClose'){$('#modeSheet').classList.add('hidden');return}
  if(b.dataset.tool){tool=b.dataset.tool;sync();return}
  if(b.dataset.size){size=+b.dataset.size;if(tool==='fill')tool='brush';sync();return}
  if(b.dataset.color){color=b.dataset.color;if(tool==='eraser'||tool==='rainbow')tool=mode==='color'?'fill':'brush';sync();K.tone(true,'tick');return}
  if(b.id==='eBack'){home();return}
  if(b.id==='eUndo'){if(busy)return;const h=undo.pop();if(h)pctx.putImageData(h,0,0);return}
  if(b.id==='eClear'){if(busy)return;snap();pctx.clearRect(0,0,SZ,SZ);return}
  if(b.id==='eDone'){finish();return}
  if(b.id==='dMore'){$('#artDone').classList.add('hidden');return}
  if(b.id==='dNew'){$('#artDone').classList.add('hidden');home();return}
});
window.ART={home};
})();
