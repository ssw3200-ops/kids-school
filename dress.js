/* 꼬마 놀이학교 — 꾸미기 놀이 (공주님·왕자님·고양이·강아지·토끼·곰돌이) */
(()=>{
const K=window.KG,$=s=>document.querySelector(s);
const shade=(hex,p)=>{let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,t=p<0?0:255,a=Math.abs(p);r=Math.round(r+(t-r)*a);g=Math.round(g+(t-g)*a);b=Math.round(b+(t-b)*a);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};
const OL='#4a3a52',ST=(w=4)=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,c,w,ex='')=>`<path d="${d}" fill="${c}" ${w===0?'':ST(w)} ${ex}/>`;
const C=(x,y,r,c,w,ex='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${w===0?'':ST(w)} ${ex}/>`;
const E=(x,y,rx,ry,c,w,ex='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${w===0?'':ST(w)} ${ex}/>`;
const R=(x,y,w,h,r,c,sw,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${sw===0?'':ST(sw)} ${ex}/>`;
const LN=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TUBE=(d,c,w)=>LN(d,OL,w+8)+LN(d,c,w);
const MIR=s=>`<g transform="translate(400 0) scale(-1 1)">${s}</g>`;
const star=(cx,cy,R1,r1,c,w=3)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r1:R1;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return P(d+'Z',c,w)};
const heart=(x,y,s,c,w=3)=>P(`M${x} ${y+s*.9}C${x-s*1.6} ${y-s*.1} ${x-s*.7} ${y-s*1.3} ${x} ${y-s*.4}C${x+s*.7} ${y-s*1.3} ${x+s*1.6} ${y-s*.1} ${x} ${y+s*.9}Z`,c,w);
const sp4=(x,y,r,c)=>P(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,c,0,'class="tw"');
const bow=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0 C-20 -26 -48 -18 -44 2 C-48 22 -20 26 0 0Z',c,4)}${P('M0 0 C20 -26 48 -18 44 2 C48 22 20 26 0 0Z',c,4)}${P('M-6 4 L-16 34 L-4 28 L2 38 Z M6 4 L16 34 L4 28 L-2 38Z',shade(c,-.1),3)}${C(0,0,9,shade(c,-.08),4)}</g>`;
const flower=(x,y,s,c)=>{let o=`<g transform="translate(${x} ${y}) scale(${s})">`;for(let k=0;k<5;k++)o+=E(0,-9,7,10,c,2.5,`transform="rotate(${k*72})"`);return o+C(0,0,5,'#ffd34d',2.5)+'</g>'};

/* ---------- 데이터 ---------- */
const SKINS=['#ffeee4','#ffe3d3','#f8d6bf','#ebba96','#c98e66','#8d5a3b'];
const FURS=['#ffb873','#ffffff','#e8c39e','#b07a50','#9ca3af','#4b4453','#ffd6e8','#cfe8ff','#fff2b3'];
const HAIRC=['#ffd36e','#8a5a3b','#2c2230','#ff9ad5','#b98cf0','#8fc8ff','#ff8a6a','#f2f0f5'];
const CLOTH=['#ff9cc8','#ff6b6b','#ffb347','#ffd60a','#8fe0c0','#34c759','#5ac8fa','#4c7dff','#b07cff','#ffffff','#3b2f4a','#e0245e'];
const CH=[
 {id:'princess',n:'공주님',kind:'human',lash:1,d:{skin:'#ffe3d3',hair:0,hairC:'#ffd36e',outfit:0,outfitC:'#ff9cc8',hat:1,hatC:'#ffd34d',neck:1,neckC:'#ffffff',glass:0,back:1,backC:'#c9a7ff',hand:1,shoes:4,shoesC:'#8fd3ff',ex:0,bg:2}},
 {id:'prince',n:'왕자님',kind:'human',lash:0,d:{skin:'#ffe3d3',hair:4,hairC:'#8a5a3b',outfit:3,outfitC:'#4c7dff',hat:2,hatC:'#ffd34d',neck:0,neckC:'#ffffff',glass:0,back:4,backC:'#e0245e',hand:5,shoes:2,shoesC:'#3b2f4a',ex:0,bg:2}},
 {id:'cat',n:'고양이',kind:'cat',lash:1,d:{skin:'#ffb873',outfit:5,outfitC:'#ff9cc8',hat:4,hatC:'#ff6b6b',neck:0,neckC:'#ffffff',glass:0,back:0,backC:'#c9a7ff',hand:4,shoes:3,shoesC:'#ff9cc8',ex:1,bg:1}},
 {id:'dog',n:'강아지',kind:'dog',lash:0,d:{skin:'#e8c39e',outfit:4,outfitC:'#5ac8fa',hat:7,hatC:'#ff6b6b',neck:3,neckC:'#ff6b6b',glass:0,back:0,backC:'#c9a7ff',hand:3,shoes:3,shoesC:'#ffd60a',ex:0,bg:3}},
 {id:'rabbit',n:'토끼',kind:'rabbit',lash:1,d:{skin:'#ffffff',outfit:2,outfitC:'#ffc2d1',hat:3,hatC:'#ff9cc8',neck:2,neckC:'#ff6b6b',glass:0,back:3,backC:'#b07cff',hand:2,shoes:1,shoesC:'#ff9cc8',ex:3,bg:3}},
 {id:'bear',n:'곰돌이',kind:'bear',lash:0,d:{skin:'#b07a50',outfit:3,outfitC:'#34c759',hat:6,hatC:'#4c7dff',neck:3,neckC:'#ffd60a',glass:1,back:0,backC:'#c9a7ff',hand:3,shoes:0,shoesC:'#ff6b6b',ex:1,bg:6}}
];
const NAMES={outfit:['볼가운','미니 드레스','발레복','왕자 옷','멜빵바지','후드티'],hair:['긴머리','단발','양갈래','올림머리','짧은머리','곱슬머리'],ex:['방긋','행복','윙크','반짝','깜짝'],
 hat:['없음','티아라','왕관','꽃관','리본','마법 모자','고깔모자','야구모자'],neck:['없음','진주','하트','나비넥타이','리본','스카프'],glass:['없음','동그란 안경','하트 안경','별 안경','선글라스'],
 back:['없음','요정 날개','천사 날개','나비 날개','망토'],hand:['없음','요술봉','꽃다발','풍선','막대사탕','장난감 칼'],shoes:['구두','리본 구두','부츠','운동화','유리 구두'],bg:['하늘','핑크 방','성','꽃밭','별밤','바닷가','무지개']};

/* ---------- 몸 ---------- */
const human=ch=>ch.kind==='human';
function backParts(st,ch){const k=st.skin,l=shade(k,.55),pink='#ffb3c8';
 if(human(ch))return hairBack(st.hair,st.hairC);
 if(ch.kind==='cat')return TUBE('M245 440 C330 445 335 350 300 318',k,22)+P('M118 140 L118 48 L190 102Z',k)+P('M132 124 L132 74 L172 104Z',pink,0)+MIR(P('M118 140 L118 48 L190 102Z',k)+P('M132 124 L132 74 L172 104Z',pink,0));
 if(ch.kind==='dog')return TUBE('M248 430 C290 420 305 390 300 360',k,18);
 if(ch.kind==='rabbit')return C(258,445,24,k)+E(158,70,28,78,k,4,'transform="rotate(-12 158 120)"')+E(158,76,13,56,pink,0,'transform="rotate(-12 158 120)"')+E(242,70,28,78,k,4,'transform="rotate(12 242 120)"')+E(242,76,13,56,pink,0,'transform="rotate(12 242 120)"');
 if(ch.kind==='bear')return C(250,450,16,k)+C(115,112,36,k)+C(115,112,19,l,0)+C(285,112,36,k)+C(285,112,19,l,0);
 return''}
function bodyParts(st){const k=st.skin;
 return R(160,430,34,112,15,k)+R(206,430,34,112,15,k)+TUBE('M160 305 C135 340 126 376 123 414',k,26)+C(122,420,16,k)+TUBE('M240 305 C265 340 274 376 277 414',k,26)+C(278,420,16,k)
  +R(184,262,32,44,12,k)+P('M158 296 Q200 284 242 296 L250 456 Q200 468 150 456Z',k)}
function headParts(st,ch){const k=st.skin,l=shade(k,.55);let o='';
 if(human(ch))o+=C(99,205,15,k)+C(301,205,15,k);
 o+=C(200,190,100,k);
 if(ch.kind==='dog'||ch.kind==='bear')o+=E(200,240,44,32,l,3)+E(200,226,14,10,OL,0);
 if(ch.kind==='cat'||ch.kind==='rabbit')o+=P('M192 226 h16 l-8 9Z','#ff8fb0',2.5)+(ch.kind==='cat'?LN('M128 232 h-42 M130 246 l-40 12 M272 232 h42 M270 246 l40 12',OL,3):'');
 o+=face(st.ex,ch);
 if(ch.kind==='dog'){const d=shade(k,-.25);o+=P('M110 140 C62 150 56 262 96 290 C128 284 132 204 128 152Z',d)+MIR(P('M110 140 C62 150 56 262 96 290 C128 284 132 204 128 152Z',d))}
 return o}
function face(ex,ch){const my=(ch.kind==='dog'||ch.kind==='bear')?252:human(ch)?246:244;let o='';
 const eye=(x,big)=>E(x,202,14,big?20:17,OL,0)+C(x+5,194,big?6:5,'#fff',0)+C(x-5,210,2.6,'#fff',0)+(big?star(x-4,208,5,2,'#fff',0):'');
 const arc=x=>LN(`M${x-14} 206 q14 -16 28 0`,OL,5);
 const lash=x=>ch.lash?LN(`M${x+(x<200?-13:13)} 192 l${x<200?-9:9} -7 M${x+(x<200?-15:15)} 200 l${x<200?-10:10} -2`,OL,3.5):'';
 if(ex===1)o+=arc(160)+arc(240)+P(`M186 ${my-4} q14 22 28 0Z`,'#ff6f8a',3);
 else if(ex===2)o+=`<g class="blink">${eye(160)}</g>`+lash(160)+arc(240)+LN(`M188 ${my} q12 10 24 0`,OL,4);
 else if(ex===3)o+=`<g class="blink">${eye(160,1)+eye(240,1)}</g>`+lash(160)+lash(240)+P(`M188 ${my-3} q12 16 24 0Z`,'#ff6f8a',3);
 else if(ex===4)o+=`<g class="blink">${eye(160)+eye(240)}</g>`+lash(160)+lash(240)+E(200,my+4,8,10,OL,0);
 else o+=`<g class="blink">${eye(160)+eye(240)}</g>`+lash(160)+lash(240)+LN(`M188 ${my} q12 12 24 0`,OL,4);
 return o+E(138,236,17,10,'#ff9fb8',0,'opacity=".65"')+E(262,236,17,10,'#ff9fb8',0,'opacity=".65"')}

/* ---------- 머리 ---------- */
function hairBack(i,c){const d=shade(c,-.15);
 if(i===0)return P('M95 195 C88 88 312 88 305 195 L322 405 C302 436 262 428 250 412 L150 412 C138 428 98 436 78 405Z',c)+LN('M120 260 C118 320 112 360 100 400 M280 260 C282 320 288 360 300 400',d,4);
 if(i===1)return P('M95 195 C88 88 312 88 305 195 L314 292 C292 308 108 308 86 292Z',c);
 if(i===2)return P('M95 195 C88 88 312 88 305 195 L308 250 L92 250Z',c)+P('M100 200 C52 222 44 330 76 392 C98 352 110 300 128 242Z',c)+MIR(P('M100 200 C52 222 44 330 76 392 C98 352 110 300 128 242Z',c))+C(104,212,10,'#ff6fa9')+C(296,212,10,'#ff6fa9');
 if(i===3)return C(200,86,44,c)+LN('M170 80 q30 -26 60 0',d,4)+P('M95 195 C88 88 312 88 305 195 L302 240 L98 240Z',c);
 if(i===4)return P('M98 200 C90 92 310 92 302 200 L300 228 L100 228Z',c);
 if(i===5){let o='';for(let a=150;a<=390;a+=20){const t=a*Math.PI/180;o+=C(200+112*Math.cos(t),200+112*Math.sin(t)*(a>180&&a<360?1:1.15),36,c)}return o+P('M100 210 L96 330 C120 350 280 350 304 330 L300 210Z',c,0)}
 return''}
function hairFront(i,c){
 if(i===4)return P('M100 196 C92 110 150 70 205 75 C262 78 308 115 300 196 C292 170 280 150 262 140 L256 162 L240 134 L222 160 L205 130 L186 158 L170 134 L152 162 L140 142 C120 156 108 176 100 196Z',c);
 if(i===3)return P('M100 205 C92 110 160 75 215 82 C268 88 310 130 300 205 C280 150 230 125 175 140 C140 150 115 175 100 205Z',c);
 if(i===5){let o='';for(let a=195;a<=345;a+=15){const t=a*Math.PI/180;o+=C(200+88*Math.cos(t),178+80*Math.sin(t),26,c)}return o}
 return P('M100 205 C92 115 150 78 200 80 C250 78 308 115 300 205 C290 165 262 140 236 132 C222 162 188 168 166 148 C146 165 116 178 100 205Z',c)}

/* ---------- 옷 ---------- */
const longSleeves=c=>TUBE('M160 303 C136 338 127 372 124 400',c,32)+E(124,404,19,9,shade(c,.5))+TUBE('M240 303 C264 338 273 372 276 400',c,32)+E(276,404,19,9,shade(c,.5));
function outfit(i,c){const d=shade(c,-.15),l=shade(c,.5);
 if(i===0)return E(150,306,28,22,l)+E(250,306,28,22,l)+P('M154 365 C120 420 78 495 66 545 Q200 588 334 545 C322 495 280 420 246 365Z',c)+LN('M78 540 q20 18 40 6 q20 18 40 6 q20 18 40 6 q20 18 42 6 q20 18 40 6 q20 18 40 6',l,7)+LN('M182 385 C172 450 152 500 142 556 M218 385 C228 450 248 500 258 556 M200 390 V568',d,3)+P('M158 293 Q200 282 242 293 L246 372 L154 372Z',c)+R(150,360,100,18,9,l)+bow(200,368,.45,l)+LN('M176 300 q24 22 48 0',l,4);
 if(i===1)return E(152,306,22,17,c)+E(248,306,22,17,c)+P('M154 368 L116 474 Q200 494 284 474 L246 368Z',c)+LN('M122 466 q13 10 26 2 q13 10 26 2 q13 10 26 2 q13 10 26 2 q13 10 26 2 q13 10 28 2',l,6)+P('M158 293 Q200 282 242 293 L246 372 L154 372Z',c)+P('M172 292 Q200 318 228 292 Q200 302 172 292Z','#fff',3)+C(200,330,5,l,2.5)+C(200,350,5,l,2.5);
 if(i===2)return P('M158 293 Q200 282 242 293 L248 420 L152 420Z',c)+E(200,420,104,30,l)+E(200,408,92,24,c)+LN('M110 412 l12 10 l12 -10 l12 10 l12 -10 l12 10 l12 -10 l12 10 l12 -10 l12 10 l12 -10 l12 10 l12 -10 l12 10 l12 -10',l,4)+LN('M172 293 V280 M228 293 V280',c,8)+star(200,330,12,5,'#fff',2.5)+flower(200,392,1,l);
 if(i===3){const pants=shade(c,-.55);return R(158,432,38,94,12,pants)+R(204,432,38,94,12,pants)+P('M148 292 Q200 280 252 292 L262 470 L138 470Z',c)+longSleeves(c)+P('M180 291 L200 348 L220 291Z','#fff',3)+P('M184 291 L200 318 L216 291 L200 304Z',l,2.5)+[372,400,428].map(y=>C(200,y,6,'#ffd34d',2.5)).join('')+P('M160 300 L248 446 L232 458 L148 316Z','#ffd34d',3)+E(150,298,24,11,'#ffd34d')+E(250,298,24,11,'#ffd34d')+R(138,455,124,16,8,d)}
 if(i===4){const sh='#fffaf2';return P('M158 293 Q200 282 242 293 L246 392 L154 392Z',sh)+E(150,310,22,17,sh)+E(250,310,22,17,sh)+P('M148 382 L252 382 L258 482 L206 482 L200 458 L194 482 L142 482Z',c)+R(164,328,72,64,12,c)+LN('M170 330 L160 296 M230 330 L240 296',c,9)+C(172,338,6,'#ffd34d',2.5)+C(228,338,6,'#ffd34d',2.5)+R(184,346,32,24,7,l,3)}
 if(i===5)return R(150,432,100,46,14,shade(c,-.5))+E(200,296,60,22,d)+P('M148 292 Q200 280 252 292 L258 444 Q200 456 142 444Z',c)+longSleeves(c)+P('M166 392 L234 392 L242 430 L158 430Z',d,3)+LN('M186 300 V336 M214 300 V336',l,4)+C(186,340,5,l,2.5)+C(214,340,5,l,2.5)+heart(200,360,10,l,2.5);
 return''}
function shoes(i,c){const sh=(x,col)=>P(`M${x-26} 548 Q${x-26} 520 ${x} 520 Q${x+30} 522 ${x+32} 548 Z`,col);let o='';
 if(i===2)return R(156,470,42,64,14,c)+R(202,470,42,64,14,c)+sh(177,c)+sh(223,c)+LN('M156 484 H198 M202 484 H244',shade(c,.4),5);
 o=sh(177,i===4?'#d6f2ff':c)+sh(223,i===4?'#d6f2ff':c);
 if(i===1)o+=bow(170,524,.25,shade(c,.4))+bow(216,524,.25,shade(c,.4));
 if(i===3)o+=LN('M156 538 H198 M202 538 H244',shade(c,.6),5)+LN('M170 526 l10 6 M216 526 l10 6',OL,2.5);
 if(i===4)o+=sp4(165,530,8,'#fff')+sp4(232,528,8,'#fff');
 return o}
function backItem(i,c){const l=shade(c,.5);
 if(i===1)return`<g opacity=".88">${E(130,330,72,46,shade(c,.6),4,'transform="rotate(-35 130 330)"')+E(140,400,48,32,l,4,'transform="rotate(30 140 400)"')+E(270,330,72,46,shade(c,.6),4,'transform="rotate(35 270 330)"')+E(260,400,48,32,l,4,'transform="rotate(-30 260 400)"')}</g>`+sp4(100,300,9,'#fff')+sp4(300,300,9,'#fff');
 if(i===2){const w=P('M190 330 C120 260 40 270 46 330 C30 360 62 380 80 372 C66 400 98 420 118 404 C112 430 150 442 166 420 C176 400 186 370 190 330Z','#fff')+LN('M70 340 q20 6 40 0 M92 384 q18 2 32 -8 M128 414 q16 -4 26 -16',shade('#c9d9ff',-.1),3);return w+MIR(w)}
 if(i===3){const w=P('M195 330 C150 230 50 230 62 320 C70 370 150 360 195 340Z',c)+P('M195 350 C150 360 96 400 120 450 C146 480 190 420 195 360Z',l)+C(112,300,14,'#fff',3)+C(132,416,10,'#fff',3);return w+MIR(w)}
 if(i===4)return P('M152 300 L100 548 Q200 576 300 548 L248 300Z',c)+LN('M200 310 V560',shade(c,-.2),3);
 return''}
function neckItem(i,c){
 if(i===1){let o='';for(let k=0;k<9;k++){const t=k/8,x=168+t*64,y=300+Math.sin(t*Math.PI)*20;o+=C(x,y,6,'#fffaf2',2.5)}return o}
 if(i===2)return LN('M170 298 Q200 330 230 298','#ffd34d',3)+heart(200,330,12,c==='#ffffff'?'#ff6b6b':c,3);
 if(i===3)return P('M200 304 L170 288 L170 320Z',c,3)+P('M200 304 L230 288 L230 320Z',c,3)+C(200,304,7,shade(c,-.15),3);
 if(i===4)return bow(200,304,.5,c);
 if(i===5)return P('M160 292 Q200 312 240 292 L236 310 Q200 330 164 310Z',c,3)+P('M214 312 L240 360 L222 362 L206 318Z',c,3);
 return''}
function glassItem(i){
 if(i===1)return C(160,204,27,'rgba(220,240,255,.35)',5)+C(240,204,27,'rgba(220,240,255,.35)',5)+LN('M187 200 q13 -8 26 0 M133 198 L104 190 M267 198 L296 190',OL,5);
 if(i===2)return heart(160,208,22,'rgba(255,111,169,.75)',4)+heart(240,208,22,'rgba(255,111,169,.75)',4)+LN('M184 200 q16 -8 32 0',OL,4);
 if(i===3)return star(160,204,30,15,'rgba(255,214,10,.8)',4)+star(240,204,30,15,'rgba(255,214,10,.8)',4)+LN('M188 200 h24',OL,4);
 if(i===4)return R(128,186,64,40,18,'#2b2340',4)+R(208,186,64,40,18,'#2b2340',4)+LN('M192 198 q8 -6 16 0 M128 196 L104 190 M272 196 L296 190',OL,5)+LN('M142 196 l12 -6 M222 196 l12 -6','#fff',4);
 return''}
function hatItem(i,c){const d=shade(c,-.18),l=shade(c,.5);
 if(i===1)return P('M138 112 Q200 74 262 112 Q200 98 138 112Z',c)+P('M168 98 L176 72 L186 92 L200 58 L214 92 L224 72 L232 98Z',c)+C(200,74,7,'#ff6fa9',2.5)+C(176,88,4.5,'#8fd3ff',2)+C(224,88,4.5,'#8fd3ff',2);
 if(i===2)return P('M146 118 L136 42 L172 76 L200 26 L228 76 L264 42 L254 118Z',c)+R(144,104,112,22,8,d)+[170,200,230].map((x,k)=>C(x,115,6,['#ff4f86','#4c7dff','#34c759'][k],2.5)).join('')+C(136,40,7,'#fff',2.5)+C(200,24,8,'#fff',2.5)+C(264,40,7,'#fff',2.5);
 if(i===3){let o=LN('M110 140 Q200 70 290 140','#58b85c',6);[[112,138],[134,112],[164,94],[200,88],[236,94],[266,112],[288,138]].forEach(([x,y],k)=>{o+=flower(x,y,1.1,[c,'#fff',l,'#ffd60a'][k%4])});return o}
 if(i===4)return bow(262,104,1,c);
 if(i===5)return E(200,112,122,22,c)+P('M132 110 C160 60 186 -6 226 -24 C222 22 248 66 268 110Z',c)+R(140,96,122,18,8,d)+star(205,50,13,6,'#ffd60a',2.5)+star(170,82,8,4,'#ffd60a',2)+sp4(236,26,7,'#fff');
 if(i===6)return P('M168 108 L222 -14 L250 104Z',c)+LN('M184 72 L238 60 M196 42 L232 34',l,6)+C(222,-16,13,'#fff',3)+E(209,106,44,10,d,3);
 if(i===7)return P('M108 142 C108 54 292 54 292 142Z',c)+P('M210 136 Q300 124 326 146 Q296 160 210 150Z',d)+C(200,62,8,d,3)+LN('M200 66 V138',d,3);
 return''}
function handItem(i,c){
 if(i===1)return LN('M280 424 L320 300','#c9a7ff',8)+LN('M280 424 L320 300',OL,0)+star(322,290,26,11,'#ffd60a',4)+sp4(352,262,8,'#fff')+sp4(292,270,6,'#fff');
 if(i===2)return P('M268 430 L300 340 L320 344 L290 434Z','#8fe0c0',3)+flower(296,330,1.6,'#ff6b6b')+flower(326,346,1.4,'#ffd60a')+flower(274,346,1.4,'#ff9cc8')+flower(306,302,1.3,'#b07cff')+bow(284,410,.35,'#ff9cc8');
 if(i===3)return LN('M280 422 C300 330 290 250 316 176',OL,2.5)+E(318,130,40,48,c==='#ffffff'?'#ff6b6b':'#ff6b6b')+P('M312 176 L324 176 L318 186Z','#ff6b6b',3)+P('M300 104 q8 -14 22 -12','none',0)+LN('M298 106 q8 -12 20 -10','#fff',6);
 if(i===4)return LN('M280 424 L300 330','#fff',8)+LN('M280 424 L300 330',OL,0)+C(304,312,34,'#ff9cc8')+LN('M304 312 m-20 0 a20 20 0 1 1 40 0 a14 14 0 1 1 -28 0 a8 8 0 1 1 16 0','#fff',5);
 if(i===5)return P('M284 412 L312 230 L330 232 L304 414Z','#d6e4f5',3)+R(268,402,52,12,6,'#ffd34d',3)+R(286,412,14,28,6,'#8a5a3b',3)+C(293,446,7,'#ffd34d',2.5);
 return''}
const LG=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-10" y="-40" width="420" height="650" fill="url(#${id})"/>`;
function bgItem(i){let o='';const tw=(n,c='#fff')=>{let s='';for(let k=0;k<n;k++)s+=sp4(20+((k*137)%360),-10+((k*89)%300),5+(k%3)*3,c);return s};
 if(i===0)o=LG('b0','#bfe8ff','#fff3fb')+C(330,40,40,'#fff3a8',0)+E(80,70,50,20,'#fff',0)+E(110,60,32,22,'#fff',0)+E(300,150,40,15,'#fff',0)+R(-10,520,420,80,0,'#c8f0c0',0);
 if(i===1)o=LG('b1','#ffe0f0','#efe3ff')+R(130,30,140,170,70,'#c9ecff',6)+LN('M200 32 V198 M132 115 H268','#fff',5)+R(-10,500,420,100,0,'#ffd2e6',0)+E(200,548,170,26,'#fff',0,'opacity=".6"')+tw(10)+[40,360].map(x=>P(`M${x-20} 260 L${x+20} 260 L${x+14} 320 L${x-14} 320Z`,'#ffc6e0',3)+flower(x,250,1.5,'#ff9cc8')).join('');
 if(i===2){const w='#f3e4ff';o=LG('b2','#ffd6ec','#d9c8ff')+R(40,250,320,280,0,w,3)+R(14,170,76,360,0,w,3)+R(310,170,76,360,0,w,3)+R(158,116,84,420,0,w,3)+P('M8 176 L52 82 L96 176Z','#ff9cc8',3)+P('M304 176 L348 82 L392 176Z','#ff9cc8',3)+P('M150 122 L200 22 L250 122Z','#ff9cc8',3)+R(36,210,30,44,15,'#c9ecff',3)+R(334,210,30,44,15,'#c9ecff',3)+R(185,160,30,44,15,'#c9ecff',3)+LN('M200 22 V2','#4a3a52',3)+P('M200 2 L226 10 L200 18Z','#ff6fa9',2.5)+R(-10,515,420,90,0,'#ffc8e2',0)+tw(12)}
 if(i===3)o=LG('b3','#bfe8ff','#eefaff')+C(340,60,34,'#fff3a8',0)+E(-40,520,260,90,'#a8e6b0',0)+E(440,530,260,90,'#93dea0',0)+R(-10,540,420,70,0,'#93dea0',0)+[[40,520],[90,560],[150,540],[260,555],[320,520],[360,565],[20,575],[210,580]].map(([x,y],k)=>flower(x,y,1.3,['#ff8fb1','#ffd56b','#b18cff','#fff'][k%4])).join('');
 if(i===4)o=LG('b4','#262457','#6a4fa3')+C(320,70,34,'#fff6c8',0)+C(336,60,30,'#2f2c66',0)+tw(18,'#fff6c8')+R(-10,520,420,90,0,'#3b2f6e',0);
 if(i===5)o=LG('b5','#a8f1ff','#e8fbff')+R(-10,330,420,170,0,'#5ac4ec',0)+LN('M0 360 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0','#fff',4)+R(-10,480,420,130,0,'#ffe4b5',0)+C(80,90,36,'#fff3a8',0)+star(60,560,16,8,'#ff8a6a',3)+star(350,575,13,6,'#ffb347',3);
 if(i===6){o=LG('b6','#fff0f7','#dff3ff');['#ff8a8a','#ffc07a','#ffe680','#9be7a8','#8fd3ff','#c9a7ff'].forEach((c,k)=>{o+=`<path d="M${-30+k*16} 380 A${230-k*16} ${230-k*16} 0 0 1 ${430-k*16} 380" fill="none" stroke="${c}" stroke-width="16"/>`});o+=E(10,385,60,28,'#fff',0)+E(390,385,60,28,'#fff',0)+E(200,580,320,70,'#fff',0)+tw(8)}
 return o}

/* ---------- 조립 ---------- */
function render(st,ch,withBg=true){
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -30 400 630">${withBg?bgItem(st.bg):''}<ellipse cx="200" cy="552" rx="120" ry="14" fill="#000" opacity=".1"/><g class="char">`
  +backItem(st.back,st.backC)+backParts(st,ch)+bodyParts(st)+shoes(st.shoes,st.shoesC)+outfit(st.outfit,st.outfitC)+neckItem(st.neck,st.neckC)+headParts(st,ch)+glassItem(st.glass)
  +(human(ch)?hairFront(st.hair,st.hairC):'')+hatItem(st.hat,st.hatC)+handItem(st.hand,st.hatC)+'</g></svg>'}
const TABS=[
 {id:'outfit',t:'옷',vb:'50 270 300 320',ck:'outfitC',pal:CLOTH,a:[200,380]},
 {id:'hair',t:'머리',vb:'60 30 280 420',ck:'hairC',pal:HAIRC,a:[200,120],human:1},
 {id:'fur',t:'털색',a:[200,200],animal:1},
 {id:'ex',t:'표정',vb:'90 110 220 170',a:[200,215]},
 {id:'hat',t:'모자',vb:'90 -30 240 180',ck:'hatC',pal:CLOTH,a:[200,80]},
 {id:'neck',t:'목걸이',vb:'130 262 140 110',ck:'neckC',pal:CLOTH,a:[200,300]},
 {id:'glass',t:'안경',vb:'95 160 210 90',a:[200,200]},
 {id:'back',t:'날개·망토',vb:'30 220 340 370',ck:'backC',pal:CLOTH,a:[200,340]},
 {id:'hand',t:'손에 들기',vb:'230 70 150 400',a:[300,330]},
 {id:'shoes',t:'신발',vb:'140 460 120 100',ck:'shoesC',pal:CLOTH,a:[200,535]},
 {id:'bg',t:'배경',vb:'0 -30 400 630',a:[200,250]}
];
function thumb(tab,i){const s=Object.assign({},ch.d,st);let inner='';
 if(i===0&&['hat','neck','glass','back','hand'].includes(tab.id))return'<span class="none">없음</span>';
 if(tab.id==='outfit')inner=outfit(i,s.outfitC);
 if(tab.id==='hair')inner=hairBack(i,s.hairC)+C(200,190,100,s.skin)+hairFront(i,s.hairC);
 if(tab.id==='ex')inner=headParts(Object.assign({},s,{ex:i}),ch);
 if(tab.id==='hat')inner=hatItem(i,s.hatC);
 if(tab.id==='neck')inner=neckItem(i,s.neckC);
 if(tab.id==='glass')inner=C(200,200,100,s.skin,4)+glassItem(i);
 if(tab.id==='back')inner=backItem(i,s.backC);
 if(tab.id==='hand')inner=handItem(i,s.hatC);
 if(tab.id==='shoes')inner=shoes(i,s.shoesC);
 if(tab.id==='bg')inner=bgItem(i);
 return`<svg viewBox="${tab.vb}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`}

/* ---------- 상태·화면 ---------- */
let ch=CH[0],st={},tab='outfit';
const load=c=>Object.assign({},c.d,K.store.get('dress-'+c.id,{}));
function home(){$('#dHome').classList.remove('hidden');$('#dEdit').classList.add('hidden');document.body.classList.remove('editing');
 $('#chars').innerHTML=CH.map(c=>`<button class="dcard" data-ch="${c.id}">${render(load(c),c)}<span>${c.n}</span></button>`).join('');
 K.speak([['누구를 꾸며 볼까?']])}
function open(id){ch=CH.find(c=>c.id===id);st=load(ch);tab='outfit';
 $('#dHome').classList.add('hidden');$('#dEdit').classList.remove('hidden');document.body.classList.add('editing');$('#dName').textContent=ch.n+' 꾸미기';
 draw();tabs();opts();window.scrollTo(0,0);K.speak([[ch.n+'를 예쁘게 꾸며 줘!']])}
function draw(){$('#dStage').innerHTML=render(st,ch)}
function visibleTabs(){return TABS.filter(t=>!(t.human&&!human(ch))&&!(t.animal&&human(ch)))}
function tabs(){$('#dTabs').innerHTML=visibleTabs().map(t=>`<button class="chip" data-dtab="${t.id}" aria-pressed="${t.id===tab}"><span>${t.t}</span></button>`).join('')}
function opts(){const t=TABS.find(x=>x.id===tab);let h='';
 const sw=(key,label,pal)=>`<div class="swl">${label}</div><div class="swrow">${pal.map(c=>`<button class="dsw" data-key="${key}" data-c="${c}" style="background:${c}" aria-pressed="${st[key]===c}" aria-label="${label} ${c}"></button>`).join('')}</div>`;
 if(tab==='fur')h=sw('skin','털 색깔',FURS);
 else{const n=NAMES[tab].length;h=`<div class="items">${Array.from({length:n},(_,i)=>`<button class="item" data-dset="${i}" aria-pressed="${st[tab]===i}">${thumb(t,i)}<span>${NAMES[tab][i]}</span></button>`).join('')}</div>`;
  if(t.ck)h+=sw(t.ck,'색깔 바꾸기',t.pal);if(tab==='hair')h+=sw('skin','피부색',SKINS)}
 $('#dOpts').innerHTML=h}
function spark(){const t=TABS.find(x=>x.id===tab),box=$('#dFx'),cs=['#ff6fa9','#ffd60a','#5ac8fa','#b07cff','#34c759','#fff'];let h='';
 for(let k=0;k<14;k++){const a=Math.random()*6.283,r=30+Math.random()*60;h+=`<i style="left:${t.a[0]/4}%;top:${(t.a[1]+30)/6.3}%;--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r).toFixed(0)}px;background:${cs[k%cs.length]};animation-delay:${k*12}ms"></i>`}
 box.innerHTML=h;setTimeout(()=>{if(box.innerHTML===h)box.innerHTML=''},900);K.tone(true,'pop')}
function save(){K.store.set('dress-'+ch.id,st)}
function randomize(){const r=a=>a[Math.floor(Math.random()*a.length)],rn=n=>Math.floor(Math.random()*n);
 st=Object.assign({},st,{outfit:rn(6),outfitC:r(CLOTH),hat:rn(8),hatC:r(CLOTH),neck:rn(6),neckC:r(CLOTH),glass:Math.random()<.7?0:rn(5),back:rn(5),backC:r(CLOTH),hand:rn(6),shoes:rn(5),shoesC:r(CLOTH),ex:rn(5),bg:rn(7)});
 if(human(ch)){st.hair=rn(6);st.hairC=r(HAIRC)}save();draw();opts();spark();K.speak([['짜잔! 새 옷이에요!']])}
function finish(){const svg=render(st,ch),img=new Image();
 img.onload=()=>{const W=400,H=630,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(img,0,0,W,H);
  const g=K.store.get('kid-gallery',[]);g.unshift({n:ch.n+' 꾸미기',img:c.toDataURL('image/jpeg',.82)});K.store.set('kid-gallery',g.slice(0,12));URL.revokeObjectURL(img.src)};
 img.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
 $('#ddPic').innerHTML=svg;$('#dressDone').classList.remove('hidden');K.confetti();K.tone(true);K.speak([['짜잔! '+ch.n+' 완성! 정말 멋져요!']])}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ch){open(b.dataset.ch);return}
 if(b.dataset.dtab){tab=b.dataset.dtab;tabs();opts();return}
 if(b.dataset.dset!=null){st[tab]=+b.dataset.dset;save();draw();opts();spark();return}
 if(b.dataset.key){st[b.dataset.key]=b.dataset.c;save();draw();opts();spark();return}
 if(b.id==='dBack'){home();return}
 if(b.id==='dRand'){randomize();return}
 if(b.id==='dReset'){st=Object.assign({},ch.d);save();draw();opts();spark();return}
 if(b.id==='dDone'){finish();return}
 if(b.id==='ddMore'){$('#dressDone').classList.add('hidden');return}
 if(b.id==='ddNew'){$('#dressDone').classList.add('hidden');home();return}
});
document.addEventListener('pointerdown',e=>{if(e.target.closest('#dStage .char')){const g=$('#dStage');g.classList.remove('hop');void g.offsetWidth;g.classList.add('hop');K.tone(true,'tick');K.speak([[['헤헤!','간지러워!','나 예뻐?','고마워!'][Math.floor(Math.random()*4)]]])}});
window.DRESS={home,svg:id=>{const c=CH.find(x=>x.id===id);return render(load(c),c,false)}};
})();
