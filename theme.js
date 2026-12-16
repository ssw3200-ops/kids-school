/* 꼬마 놀이학교 — 궁전 테마: 배경 장면, 떠다니는 반짝이, 타이틀 화면 */
(()=>{
const $=s=>document.querySelector(s);
const rng=s=>()=>(s=(s*9301+49297)%233280)/233280;
const puff=(x,y,w,c='#fff')=>[[0,0,1],[-.34,.16,.72],[.34,.12,.78],[-.64,.34,.5],[.64,.34,.52]].map(([a,b,s])=>`<circle cx="${x+a*w}" cy="${y+b*w*.5}" r="${w*.32*s}" fill="${c}"/>`).join('')+`<rect x="${x-w*.8}" y="${y+w*.12}" width="${w*1.6}" height="${w*.22}" rx="${w*.11}" fill="${c}"/>`;
const sp4=(x,y,r,c='#fff',cls='tw')=>`<path class="${cls}" style="animation-delay:${((x*7+y)%30)/10}s" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${c}"/>`;
const rose=(x,y,s)=>{let o=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="18" rx="62" ry="14" fill="#000" opacity=".08"/><path d="M-60 10 C-70 -40 -20 -60 0 -50 C25 -66 72 -40 60 10Z" fill="#4fae5c"/>`;const r=rng(x+y);for(let k=0;k<9;k++){const a=r()*6.28,d=r()*36;o+=`<circle cx="${Math.cos(a)*d}" cy="${-18+Math.sin(a)*d*.6}" r="${13+r()*6}" fill="${['#ff8fc0','#ff6fae','#ffb3d6'][k%3]}"/><circle cx="${Math.cos(a)*d}" cy="${-18+Math.sin(a)*d*.6}" r="5" fill="#e2337f" opacity=".6"/>`}return o+'</g>'};
const tree=(x,y,s,c='#5cbf5a')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-10" width="12" height="34" rx="4" fill="#a8744f"/><circle cy="-40" r="34" fill="${c}"/><circle cx="-24" cy="-22" r="24" fill="${c}"/><circle cx="24" cy="-22" r="24" fill="${c}"/><circle cx="-10" cy="-52" r="12" fill="#fff" opacity=".18"/></g>`;
const tower=(x,w,top,base,roofH,flag)=>{const cx=x+w/2;let o=`<rect x="${x}" y="${top}" width="${w}" height="${base-top}" fill="url(#gWall)"/><rect x="${x}" y="${top}" width="${w*.18}" height="${base-top}" fill="#fff" opacity=".35"/>`;
 for(let k=0;k<Math.floor(w/26);k++)o+=`<rect x="${x+4+k*26}" y="${top-18}" width="16" height="20" fill="url(#gWall)"/>`;
 o+=`<path d="M${x-14} ${top-14} L${cx} ${top-14-roofH} L${x+w+14} ${top-14}Z" fill="url(#gRoof)"/><path d="M${cx} ${top-14-roofH} L${x+w+14} ${top-14} L${cx+w*.15} ${top-14}Z" fill="#000" opacity=".12"/><rect x="${x-16}" y="${top-20}" width="${w+32}" height="12" rx="6" fill="#7b3fe0"/>`;
 o+=`<path d="M${cx-w*.16} ${top+70} v-24 a${w*.16} ${w*.16} 0 0 1 ${w*.32} 0 v24Z" fill="#4a2a6a"/>`;
 if(flag)o+=`<path d="M${cx} ${top-14-roofH} v-50" stroke="#c99a3a" stroke-width="4"/><path d="M${cx} ${top-14-roofH-50} l40 12 l-40 12Z" fill="#ff4f6e"/>`;
 return o};
function garden(){const r=rng(5);let o=`<defs><linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc8ff"/><stop offset=".6" stop-color="#bfeaff"/><stop offset="1" stop-color="#e8f8ff"/></linearGradient>
<linearGradient id="gWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbe9e4"/><stop offset="1" stop-color="#ecc9c6"/></linearGradient>
<linearGradient id="gRoof" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c595ff"/><stop offset=".55" stop-color="#9a55f0"/><stop offset="1" stop-color="#7a35d8"/></linearGradient>
<linearGradient id="gRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6ff"/><stop offset="1" stop-color="#b9ecff"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#gSky)"/>`;
 o+=puff(260,150,170)+puff(1320,120,200)+puff(820,70,110,'#f4fbff')+puff(560,230,120,'#f8fdff');
 o+=`<path d="M0 520 C200 380 420 420 600 480 C760 400 980 380 1200 470 C1380 400 1520 420 1600 460 V640 H0Z" fill="#a6e38a"/><path d="M0 560 C260 470 500 500 760 550 C1000 500 1300 480 1600 540 V640 H0Z" fill="#82d26a"/>`;
 for(let k=0;k<16;k++)o+=tree(40+k*100+r()*30,520+r()*50,.6+r()*.5,k%2?'#4fb35a':'#5fc767');
 o+=`<rect y="600" width="1600" height="70" fill="url(#gRiver)"/>`;for(let k=0;k<14;k++)o+=`<rect x="${k*120+r()*40}" y="${612+r()*40}" width="${40+r()*40}" height="5" rx="2.5" fill="#fff" opacity=".8"/>`;
 o+=`<rect y="660" width="1600" height="240" fill="#93dc72"/><rect y="652" width="1600" height="16" rx="8" fill="#fff"/>`;for(let k=0;k<33;k++)o+=`<rect x="${k*50}" y="664" width="16" height="26" rx="5" fill="#fff"/>`;o+=`<rect y="686" width="1600" height="10" fill="#e8e0f0"/>`;
 o+=`<path d="M1040 690 L1160 690 L1400 900 L800 900Z" fill="#f6e2d6"/><path d="M1060 720 H1140 M1030 770 H1170 M990 830 H1210" stroke="#ecd0c0" stroke-width="5"/>`;
 o+=tower(880,90,300,690,150,1)+tower(1330,90,320,690,140,1)+`<rect x="950" y="430" width="380" height="260" fill="url(#gWall)"/>`;for(let k=0;k<14;k++)o+=`<rect x="${954+k*27}" y="412" width="17" height="20" fill="url(#gWall)"/>`;
 o+=tower(1040,200,240,690,190,1)+tower(970,70,380,600,90,0)+tower(1240,70,380,600,90,0);
 o+=`<path d="M1110 690 V610 a30 30 0 0 1 60 0 V690Z" fill="#ffd34d" stroke="#e8a400" stroke-width="5"/><path d="M1140 600 V690" stroke="#e8a400" stroke-width="4"/>`;
 o+=`<path d="M1140 330 C1120 312 1100 330 1140 358 C1180 330 1160 312 1140 330Z" fill="#ff6fae" stroke="#ffd34d" stroke-width="6"/>`;
 [[990,520],[1270,520],[1060,520],[1210,520]].forEach(([x,y])=>{o+=`<path d="M${x-14} ${y+40} v-26 a14 14 0 0 1 28 0 v26Z" fill="#4a2a6a"/>`});
 o+=rose(880,760,1.4)+rose(1390,770,1.4)+rose(120,840,1.8)+rose(1500,850,1.7)+rose(620,860,1.2)+rose(330,760,1);
 for(let k=0;k<40;k++){const x=r()*1600,y=720+r()*170,c=['#ff6fae','#b77dff','#ffd34d','#fff','#ff8a5c'][k%5];if(x>780&&x<1420&&y<840)continue;o+=`<path d="M${x} ${y} v18" stroke="#4fae5c" stroke-width="3"/><ellipse cx="${x}" cy="${y-4}" rx="7" ry="10" fill="${c}"/>`}
 for(let k=0;k<14;k++)o+=sp4(r()*1600,r()*500,6+r()*10);
 return`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>`}
function palace(){const r=rng(9);let o=`<defs><linearGradient id="pWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb8cf"/><stop offset="1" stop-color="#ffd3e0"/></linearGradient>
<linearGradient id="pGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fe3ff"/><stop offset="1" stop-color="#c8fbff"/></linearGradient>
<linearGradient id="pFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e0ff"/><stop offset="1" stop-color="#d4b5ff"/></linearGradient>
<linearGradient id="pCurt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a3fd0"/><stop offset=".5" stop-color="#8f63ff"/><stop offset="1" stop-color="#6a3fd0"/></linearGradient>
<radialGradient id="pRug"><stop offset="0" stop-color="#b48cff"/><stop offset=".85" stop-color="#9a6af5"/><stop offset="1" stop-color="#8455e6"/></radialGradient>
<pattern id="pTile" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 30 L60 0 L120 30 L60 60Z" fill="#fff" opacity=".28"/></pattern></defs>
<rect width="1600" height="900" fill="url(#pWall)"/>`;
 for(let k=0;k<8;k++)o+=`<rect x="${k*200+20}" y="420" width="160" height="150" rx="10" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/>`;
 [[180,'a'],[700,'b'],[1220,'c']].forEach(([x])=>{o+=`<path d="M${x} 560 V170 a100 100 0 0 1 200 0 V560Z" fill="url(#pGlass)" stroke="#ffcf3f" stroke-width="16"/><path d="M${x+100} 70 V560 M${x} 330 H${x+200}" stroke="#ffcf3f" stroke-width="10"/><path d="M${x+30} 520 L${x+150} 230 M${x+80} 540 L${x+190} 280" stroke="#fff" stroke-width="12" opacity=".5"/><rect x="${x-20}" y="556" width="240" height="22" rx="8" fill="#ffcf3f"/>`});
 [[540],[1060]].forEach(([x])=>{o+=`<path d="M${x} 90 H${x+100} V250 L${x+50} 285 L${x} 250Z" fill="#8f3fe0" stroke="#ffcf3f" stroke-width="7"/><path d="M${x+22} 205 L${x+18} 150 L${x+36} 172 L${x+50} 138 L${x+64} 172 L${x+82} 150 L${x+78} 205Z" fill="#ffcf3f"/>`});
 o+=`<path d="M0 0 H150 C130 200 160 420 120 600 H0Z" fill="url(#pCurt)"/><path d="M1600 0 H1450 C1470 200 1440 420 1480 600 H1600Z" fill="url(#pCurt)"/><path d="M0 0 H1600 V40 Q800 90 0 40Z" fill="#7b4be6"/>`;
 o+=`<rect y="590" width="1600" height="310" fill="url(#pFloor)"/><rect y="590" width="1600" height="310" fill="url(#pTile)"/><rect y="584" width="1600" height="14" fill="#ffcf3f"/>`;
 o+=`<ellipse cx="800" cy="770" rx="700" ry="120" fill="url(#pRug)"/><ellipse cx="800" cy="770" rx="620" ry="98" fill="none" stroke="#fff" stroke-width="6" opacity=".4" stroke-dasharray="4 18" stroke-linecap="round"/>`;
 const vase=x=>`<g transform="translate(${x} 640)"><path d="M-40 0 H40 L30 90 H-30Z" fill="#ffcf3f" stroke="#e8a400" stroke-width="4"/>${rose(0,0,1).replace('<g transform="translate(0 0) scale(1)">','<g>')}</g>`;
 o+=vase(70)+vase(1530);
 for(let k=0;k<16;k++)o+=sp4(r()*1600,r()*560,6+r()*10);
 return`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>`}
function logo(){return`<svg class="tlogo" viewBox="0 0 760 330" role="img" aria-label="꼬마 놀이학교"><defs>
<linearGradient id="lgT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff59a"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8fc8"/></linearGradient>
<linearGradient id="lgC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#f2a900"/></linearGradient>
<filter id="lgS" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="8" stdDeviation="0" flood-color="#6a1fb0" flood-opacity=".55"/></filter></defs>
<g text-anchor="middle" font-family="Jua, sans-serif">
<text x="380" y="98" font-size="84" fill="#5a3326" stroke="#fff" stroke-width="18" paint-order="stroke" stroke-linejoin="round">꼬마</text>
<g filter="url(#lgS)"><text x="380" y="268" font-size="176" fill="none" stroke="#fff" stroke-width="46" stroke-linejoin="round">놀이학교</text>
<text x="380" y="268" font-size="176" fill="url(#lgT)" stroke="#b13cd8" stroke-width="22" paint-order="stroke" stroke-linejoin="round">놀이학교</text></g>
<text x="380" y="268" font-size="176" fill="none" stroke="#fff" stroke-width="3" opacity=".5">놀이학교</text>
</g>
<path d="M112 138 L100 70 L132 98 L152 54 L172 98 L204 70 L192 138Z" fill="url(#lgC)" stroke="#d28a00" stroke-width="6" stroke-linejoin="round" transform="rotate(-14 152 100)"/>
<path d="M152 104 c-6 -8 -16 -2 0 10 c16 -12 6 -18 0 -10Z" fill="#ff4f8b" transform="rotate(-14 152 100)"/>
${sp4(640,70,22,'#fff')}${sp4(690,140,12,'#fff')}${sp4(70,250,16,'#fff')}${sp4(470,300,10,'#fff')}</svg>`}

/* 장면 + 떠다니는 깃털·반짝이 */
const scene=document.createElement('div');scene.className='scene';scene.innerHTML=`<div class="sc sc-g">${garden()}</div><div class="sc sc-p">${palace()}</div>`;
document.body.prepend(scene);
const fl=document.createElement('div');fl.className='floaty';const r=rng(3);let h='';
for(let k=0;k<14;k++){const left=(r()*100).toFixed(1),dur=(9+r()*9).toFixed(1),del=(-r()*18).toFixed(1),s=(10+r()*14).toFixed(0);
 h+=k%2?`<i class="fe" style="left:${left}%;animation-duration:${dur}s;animation-delay:${del}s;width:${s}px;height:${(s*2.4).toFixed(0)}px"></i>`:`<b class="sp" style="left:${left}%;animation-duration:${dur}s;animation-delay:${del}s;width:${s}px;height:${s}px"></b>`}
fl.innerHTML=h;document.body.prepend(fl);
$('#tLogo').innerHTML=logo();
window.THEME={garden:on=>document.body.classList.toggle('garden',on)};
})();
