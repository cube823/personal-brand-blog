// ponytail: 손그림 SVG 문자열 생성기. 좌표 배열이 섞인 타입이라 JS로 둔다. 그림을 고칠 땐 /work 화면으로 확인한다.
let uid = 0;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const lg=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const T=(x,y,s,txt,o='')=>`<text x="${x}" y="${y}" font-size="${s}" ${o}>${txt}</text>`;
// each art returns inner svg; q = unique id prefix
const A={
 wall:q=>{const g=40,o=60,Y=o+60;return `<defs>${lg(q+'a','#efe6d2','#d7c9a8')}${lg(q+'w','#a0703f','#6d4521')}${rg(q+'r','#ff7a5c','#b8321b')}${rg(q+'k','#4a4743','#121110')}</defs>
  <rect width="400" height="500" fill="url(#${q}a)"/><ellipse cx="212" cy="${Y+300}" rx="180" ry="26" fill="#000" opacity=".18"/>
  <rect x="${o-18}" y="${Y-18}" width="316" height="316" rx="12" fill="url(#${q}w)"/><rect x="${o-18}" y="${Y-18}" width="316" height="6" rx="3" fill="#c8955c"/>
  <rect x="${o-8}" y="${Y-8}" width="296" height="296" rx="5" fill="#f3ead3"/>
  ${rep(8,i=>`<path d="M${o+i*g} ${Y}v280M${o} ${Y+i*g}h280" stroke="#c6b48e" stroke-width="1.3"/>`)}
  ${[[1,1,1,4],[1,4,3,4],[4,2,4,5],[3,6,6,6],[5,1,5,3],[2,0,2,1]].map(([a,b,c,d])=>`<path d="M${o+a*g+2} ${Y+b*g+3}L${o+c*g+2} ${Y+d*g+3}" stroke="#000" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/><path d="M${o+a*g} ${Y+b*g}L${o+c*g} ${Y+d*g}" stroke="#2a2622" stroke-width="7" stroke-linecap="round"/>`).join('')}
  ${[[2,2],[5,4]].map(([x,y])=>`<rect x="${o+x*g+9}" y="${Y+y*g+11}" width="24" height="24" rx="4" fill="#000" opacity=".2"/><rect x="${o+x*g+7}" y="${Y+y*g+7}" width="26" height="26" rx="4" fill="url(#${q}k)"/><rect x="${o+x*g+10}" y="${Y+y*g+9}" width="12" height="3" rx="1.5" fill="#fff" opacity=".35"/>`).join('')}
  ${[[3,5],[1,5],[4,1]].map(([x,y])=>`<ellipse cx="${o+x*g+22}" cy="${Y+y*g+26}" rx="13" ry="8" fill="#000" opacity=".2"/><circle cx="${o+x*g+20}" cy="${Y+y*g+20}" r="13" fill="url(#${q}r)"/><circle cx="${o+x*g+15}" cy="${Y+y*g+15}" r="3.5" fill="#fff" opacity=".6"/>`).join('')}
  ${T(200,462,'21','WALL&#8201;GO&#8201;Ⅱ','text-anchor="middle" font-family="Inter Tight" font-weight="500" fill="#2a2622" letter-spacing="6"')}`},
 alarm:q=>`<defs>${lg(q+'b','#9b1c1c','#3e0a0a')}${lg(q+'p','#fbeed2','#efcf9a')}${rg(q+'s','#fff6c9','#ffc24d')}${lg(q+'f','#2a201a','#0f0b09')}</defs>
  <rect width="400" height="500" fill="url(#${q}b)"/>${rep(9,i=>`<rect x="${i*46}" y="0" width="22" height="500" fill="#000" opacity=".1"/>`)}
  <rect x="76" y="58" width="260" height="400" fill="#000" opacity=".3"/><rect x="68" y="48" width="264" height="404" fill="url(#${q}p)"/>
  <circle cx="200" cy="210" r="128" fill="url(#${q}s)" opacity=".55"/>
  <circle cx="133" cy="118" r="24" fill="url(#${q}f)"/><circle cx="267" cy="118" r="24" fill="url(#${q}f)"/><path d="M150 300l-22 26M250 300l22 26" stroke="#1d1a17" stroke-width="8" stroke-linecap="round"/>
  <circle cx="200" cy="210" r="100" fill="url(#${q}f)"/><circle cx="200" cy="210" r="86" fill="#fbf3e2"/><circle cx="200" cy="210" r="86" fill="none" stroke="#e7d3ad" stroke-width="6"/>
  ${rep(12,i=>`<rect x="198.5" y="130" width="3" height="${i%3?7:15}" fill="#1d1a17" transform="rotate(${i*30} 200 210)"/>`)}
  <path d="M200 210V158" stroke="#1d1a17" stroke-width="7" stroke-linecap="round"/><path d="M200 210L240 232" stroke="#1d1a17" stroke-width="5" stroke-linecap="round"/><path d="M200 210L170 268" stroke="#c0392b" stroke-width="2"/><circle cx="200" cy="210" r="7" fill="#c0392b"/>
  ${T(200,358,'42','알람극장','text-anchor="middle" font-family="Pretendard" font-weight="800" fill="#1d1a17" letter-spacing="-2"')}
  ${T(200,388,'12','NOW SHOWING · 07:00 AM','text-anchor="middle" font-family="Inter Tight" font-weight="500" fill="#1d1a17" letter-spacing="2.5"')}
  <path d="M92 410h216" stroke="#1d1a17" stroke-width=".8"/>${T(200,430,'9','MUSIC · AI · YOUR VOICE','text-anchor="middle" font-family="Inter Tight" fill="#1d1a17" letter-spacing="1"')}`,
 mass:q=>`<defs>${lg(q+'b','#2c3870','#0b0f22')}${lg(q+'w','#f2e6c9','#cdb68a')}${rg(q+'g','#fff2b8','#fff2b800')}</defs>
  <rect width="400" height="500" fill="url(#${q}b)"/>${rep(30,i=>`<circle cx="${(i*137)%400}" cy="${(i*71)%200}" r="${i%4?1:1.8}" fill="#fff" opacity="${.3+(i%3)*.2}"/>`)}
  <path d="M50 500V215Q50 60 200 60Q350 60 350 215V500Z" fill="#1a2148"/><path d="M84 500V222Q84 100 200 100Q316 100 316 222V500Z" fill="url(#${q}w)"/>
  <circle cx="200" cy="205" r="120" fill="url(#${q}g)" opacity=".7"/>
  <circle cx="200" cy="200" r="62" fill="#1b2450"/>${rep(12,i=>{const a=i*Math.PI/6,b=(i+1)*Math.PI/6,f=n=>n.toFixed(1);return `<path d="M200 200L${f(200+58*Math.cos(a))} ${f(200+58*Math.sin(a))}A58 58 0 0 1 ${f(200+58*Math.cos(b))} ${f(200+58*Math.sin(b))}Z" fill="${['#c0392b','#f4c542','#2e6fd8','#2f9e5f','#8e44ad','#f08a24'][i%6]}" stroke="#1b2450" stroke-width="2.5"/>`})}
  <circle cx="200" cy="200" r="18" fill="#fff3c4" stroke="#1b2450" stroke-width="3"/>
  <path d="M84 330H316" stroke="#b39a6c" stroke-width="2"/><rect x="150" y="300" width="100" height="40" fill="#e9dcc0"/><rect x="186" y="270" width="28" height="34" rx="3" fill="#c8a14a"/><path d="M200 262v-14M193 255h14" stroke="#c8a14a" stroke-width="3"/>
  ${rep(7,i=>`<g transform="translate(${80+i*40} ${418+(i%2)*16})"><ellipse cx="0" cy="48" rx="16" ry="4" fill="#000" opacity=".2"/><path d="M-15 46V24Q-15 10 0 10Q15 10 15 24V46Z" fill="${['#f7f7f7','#c9d6ff','#ffd2c2','#e8f1d5'][i%4]}"/><circle r="13" fill="#f2d3b1"/><path d="M-14 -1Q-14 -15 0 -15Q14 -15 14 -1Q8 -8 0 -8Q-8 -8 -14 -1" fill="${['#3b2a1e','#1c1b19','#7a4a22'][i%3]}"/>${i==3?'<path d="M-18 -2Q0 -30 18 -2Q16 14 0 14Q-16 14 -18 -2" fill="#fff" opacity=".85"/><circle r="12" fill="#f2d3b1"/>':''}</g>`)}`,
 apt:q=>`<defs>${lg(q+'s','#0d4a45','#06201e')}${lg(q+'l','#ffd76a','#ff9d2e',0)}${lg(q+'a','#ffc83d55','#ffc83d00')}</defs>
  <rect width="400" height="500" fill="url(#${q}s)"/><circle cx="320" cy="90" r="36" fill="#f6e7b8" opacity=".9"/>
  ${rep(9,i=>{const h=[120,200,160,250,180,230,140,210,170][i],x=4+i*44;return `<rect x="${x}" y="${470-h}" width="40" height="${h}" fill="${['#12524c','#176159','#0f4540'][i%3]}"/><rect x="${x+32}" y="${470-h}" width="8" height="${h}" fill="#000" opacity=".18"/>`+rep(Math.floor((h-14)/22),j=>`<rect x="${x+6}" y="${480-h+j*22}" width="9" height="11" fill="#ffe39a" opacity="${(i*7+j*3)%5?'.12':'.85'}"/><rect x="${x+20}" y="${480-h+j*22}" width="9" height="11" fill="#ffe39a" opacity="${(i+j*2)%4?'.12':'.85'}"/>`)})}
  <rect y="470" width="400" height="30" fill="#041513"/>
  <path d="M20 330L70 300L120 315L170 250L220 265L270 190L320 170L380 110V470H20Z" fill="url(#${q}a)"/>
  <polyline points="20,330 70,300 120,315 170,250 220,265 270,190 320,170 380,110" fill="none" stroke="url(#${q}l)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  ${[[170,250],[270,190],[380,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${x==380?11:6}" fill="#06201e" stroke="#ffc83d" stroke-width="4"/>`).join('')}
  ${T(28,84,'54','+12.9%','font-family="Inter Tight" font-weight="500" fill="#eaf6f2" letter-spacing="-2.5"')}${T(30,110,'15','같은 단지 기준 · 2026.11','font-family="Pretendard" fill="#86d8c9"')}`,
 nanum:q=>`<defs>${lg(q+'b','#ffd65c','#f0b429')}${lg(q+'w','#8a5a26','#5a3714')}</defs>
  <rect width="400" height="500" fill="url(#${q}b)"/><rect x="18" y="40" width="364" height="400" rx="6" fill="#e3a51f"/>
  ${[160,280,400].map(y=>`<rect x="18" y="${y}" width="364" height="16" fill="url(#${q}w)"/><rect x="18" y="${y+16}" width="364" height="10" fill="#000" opacity=".12"/>`).join('')}
  ${[[40,92,72,68,'#e85d3c'],[122,70,58,90,'#fbfaf6'],[192,108,96,52,'#2f6bff'],[300,86,58,74,'#1c1b19'],[40,206,92,74,'#fbfaf6'],[144,226,64,54,'#1c1b19'],[222,196,112,84,'#e85d3c'],[344,230,26,50,'#2f6bff'],[50,336,62,64,'#2f6bff'],[126,316,124,84,'#fbfaf6'],[264,346,96,54,'#e85d3c']].map(([x,y,w,h,c])=>`<rect x="${x+5}" y="${y+5}" width="${w}" height="${h}" rx="3" fill="#000" opacity=".16"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${Math.min(14,h*.2)}" rx="3" fill="#000" opacity=".12"/><rect x="${x+w*.35}" y="${y+h*.45}" width="${w*.3}" height="10" rx="2" fill="${c=='#fbfaf6'?'#f0b429':'#fff'}" opacity=".85"/>`).join('')}
  ${T(200,478,'30','나눔곳간','text-anchor="middle" font-family="Pretendard" font-weight="800" fill="#1c1b19" letter-spacing="-1.2"')}`,
 keeper:q=>`<defs>${lg(q+'b','#16203d','#070a14')}${rg(q+'g','#ff4d5e55','#ff4d5e00')}</defs>
  <rect width="400" height="500" fill="url(#${q}b)"/>${rep(11,i=>`<path d="M${i*40} 0V500M0 ${i*50}H400" stroke="#fff" stroke-opacity=".04"/>`)}
  ${rep(5,i=>`<rect x="${28+i*72}" y="66" width="58" height="58" rx="9" fill="${i==3?'#29d39b':'#111a33'}" stroke="${i==3?'#29d39b':'#33437a'}" stroke-width="2.5"/>${T(57+i*72,101,'12','#'+(1841+i),'text-anchor="middle" font-family="Inter Tight" fill="'+(i==3?'#06261b':'#5f6fa8')+'"')}${i<4?`<path d="M${86+i*72} 95h14" stroke="#33437a" stroke-width="2.5"/>`:''}`)}
  <circle cx="200" cy="360" r="150" fill="url(#${q}g)"/>
  <path d="M70 360A130 130 0 0 1 330 360" fill="none" stroke="#1a2444" stroke-width="32"/>
  <path d="M70 360A130 130 0 0 1 105 271" fill="none" stroke="#ff4d5e" stroke-width="32"/><path d="M108 268A130 130 0 0 1 250 236" fill="none" stroke="#f5b83d" stroke-width="32"/><path d="M253 238A130 130 0 0 1 330 360" fill="none" stroke="#29d39b" stroke-width="32"/>
  ${rep(11,i=>`<rect x="199" y="212" width="2" height="10" fill="#fff" opacity=".5" transform="rotate(${-90+i*18} 200 360)"/>`)}
  <path d="M200 360L100 302" stroke="#f3f1ec" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="360" r="13" fill="#f3f1ec"/><circle cx="200" cy="360" r="5" fill="#16203d"/>
  ${T(200,432,'46','HF 0.98','text-anchor="middle" font-family="Inter Tight" font-weight="500" fill="#ff4d5e" letter-spacing="-1.5"')}${T(200,462,'12','FLASH LOAN → LIQUIDATE → SWAP → REPAY','text-anchor="middle" font-family="Inter Tight" fill="#7f8db8" letter-spacing="1.5"')}`,
 instinct:q=>`<defs>${lg(q+'l','#3d7bff','#1c47c9')}${lg(q+'r','#ff6d80','#e0344d')}</defs>
  <rect width="200" height="500" fill="url(#${q}l)"/><rect x="200" width="200" height="500" fill="url(#${q}r)"/>
  <circle cx="208" cy="240" r="124" fill="#000" opacity=".18"/>
  <circle cx="200" cy="232" r="124" fill="#f7f3ea"/><path d="M200 108A124 124 0 0 1 200 356A62 62 0 0 1 200 232A62 62 0 0 0 200 108Z" fill="#1c1b19"/>
  <circle cx="200" cy="170" r="15" fill="#1c1b19"/><circle cx="200" cy="294" r="15" fill="#f7f3ea"/>
  ${T(100,446,'40','생존','text-anchor="middle" font-family="Pretendard" font-weight="800" fill="#f7f3ea" letter-spacing="-1.5"')}${T(300,446,'40','번식','text-anchor="middle" font-family="Pretendard" font-weight="800" fill="#f7f3ea" letter-spacing="-1.5"')}
  ${T(100,474,'12','SURVIVAL','text-anchor="middle" font-family="Inter Tight" fill="#f7f3ea" opacity=".7" letter-spacing="3"')}${T(300,474,'12','REPRODUCTION','text-anchor="middle" font-family="Inter Tight" fill="#f7f3ea" opacity=".7" letter-spacing="3"')}`,
 dday:()=>`<rect width="400" height="500" fill="#f1ede4"/><rect x="0" y="0" width="400" height="44" fill="#1c1b19"/>${T(24,28,'13','RESIGNATION COUNTDOWN','font-family="Inter Tight" font-weight="500" fill="#f1ede4" letter-spacing="2"')}
  ${T(16,252,'188','D-87','font-family="Inter Tight" font-weight="600" fill="#1c1b19" letter-spacing="-14"')}
  <rect x="28" y="290" width="344" height="16" rx="8" fill="#ddd6c7"/><rect x="28" y="290" width="236" height="16" rx="8" fill="#ff5a1f"/>${T(372,330,'14','69%','text-anchor="end" font-family="Inter Tight" font-weight="500" fill="#1c1b19"')}
  ${['블로그 글쓰기','유튜브 영상','Web3 개발','런웨이 12개월'].map((t,i)=>`<rect x="28" y="${352+i*32}" width="18" height="18" rx="4" fill="${i<2?'#1c1b19':'none'}" stroke="#1c1b19" stroke-width="2"/>${i<2?`<path d="M32 ${361+i*32}l4 4 7-8" stroke="#f1ede4" stroke-width="2.2" fill="none"/>`:''}${T(58,366+i*32,'16',t,'font-family="Pretendard" fill="#1c1b19" '+(i<2?'opacity=".45" text-decoration="line-through"':''))}`).join('')}`,
 mine:()=>{const m=['1','2','','f','1','','1','3','*','2','','1','','2','f','1','','','1','1','1','','1','f',''];return `<rect width="400" height="500" fill="#c3c3c3"/><rect x="28" y="36" width="344" height="56" fill="#9a9a9a"/><rect x="40" y="46" width="70" height="36" fill="#1a0000"/>${T(75,74,'28','003','text-anchor="middle" font-family="Inter Tight" font-weight="600" fill="#ff2a1a"')}<rect x="290" y="46" width="70" height="36" fill="#1a0000"/>${T(325,74,'28','042','text-anchor="middle" font-family="Inter Tight" font-weight="600" fill="#ff2a1a"')}<circle cx="200" cy="64" r="20" fill="#ffd400" stroke="#1c1b19" stroke-width="2"/><circle cx="193" cy="60" r="2.5"/><circle cx="207" cy="60" r="2.5"/><path d="M191 70q9 7 18 0" stroke="#1c1b19" stroke-width="2" fill="none"/>
  <rect x="28" y="104" width="344" height="344" fill="#7b7b7b"/>`+m.map((v,i)=>{const x=34+(i%5)*67,y=110+Math.floor(i/5)*67,open=v&&v!=='f'||v===''&&i%3==0;return open?`<rect x="${x}" y="${y}" width="65" height="65" fill="${v==='*'?'#e2412f':'#d6d6d6'}"/>`+(v==='*'?`<circle cx="${x+32}" cy="${y+32}" r="13" fill="#1c1b19"/><path d="M${x+14} ${y+32}h36M${x+32} ${y+14}v36" stroke="#1c1b19" stroke-width="3"/><circle cx="${x+28}" cy="${y+28}" r="3" fill="#fff"/>`:v?T(x+32,y+45,'34',v,`text-anchor="middle" font-family="Inter Tight" font-weight="600" fill="${{1:'#1e4fd8',2:'#1f8a3a',3:'#d62b2b'}[v]}"`):''):`<rect x="${x}" y="${y}" width="65" height="65" fill="#f2f2f2"/><path d="M${x+65} ${y}v65h-65l7-7h51v-51Z" fill="#8a8a8a"/><rect x="${x+7}" y="${y+7}" width="51" height="51" fill="#c9c9c9"/>`+(v==='f'?`<path d="M${x+30} ${y+16}v32M${x+22} ${y+48}h18" stroke="#1c1b19" stroke-width="3"/><path d="M${x+30} ${y+16}l18 8-18 8Z" fill="#e2412f"/>`:'')}).join('')},
 subway:()=>`<rect width="400" height="500" fill="#fafaf7"/>${rep(9,i=>`<path d="M0 ${i*60}H400" stroke="#1c1b19" stroke-opacity=".05"/>`)}
  <path d="M-10 90H120L200 170V520" fill="none" stroke="#00a5de" stroke-width="16" stroke-linejoin="round"/>
  <path d="M410 120H300L200 220" fill="none" stroke="#e6261f" stroke-width="16" stroke-linejoin="round"/><path d="M-10 410H90L200 300" fill="none" stroke="#00a05a" stroke-width="16" stroke-linejoin="round"/>
  ${[[60,90,'홍대입구'],[120,90,''],[350,120,'잠실'],[300,120,''],[40,410,'사당'],[90,410,'']].map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#1c1b19" stroke-width="3"/>${n?T(x,y-18,'13',n,'text-anchor="middle" font-family="Pretendard" font-weight="600" fill="#1c1b19"'):''}`).join('')}
  ${[[60,90],[350,120],[40,410]].map(([x,y])=>`<path d="M${x} ${y}Q200 ${(y+260)/2} 200 260" fill="none" stroke="#1c1b19" stroke-width="1.5" stroke-dasharray="4 5" opacity=".5"/>`).join('')}
  <circle cx="200" cy="260" r="44" fill="#ffb400" opacity=".2"/><circle cx="200" cy="260" r="30" fill="#fff" stroke="#1c1b19" stroke-width="6"/><circle cx="200" cy="260" r="12" fill="#ffb400"/>
  <rect x="236" y="244" width="140" height="34" rx="17" fill="#1c1b19"/>${T(306,267,'15','여기서 만나요','text-anchor="middle" font-family="Pretendard" font-weight="700" fill="#fff"')}
  ${T(24,476,'34','Fair Subway','font-family="Inter Tight" font-weight="500" fill="#1c1b19" letter-spacing="-1.5"')}`
};

/** 프로젝트 그림을 viewBox 영역으로 잘라 SVG 문자열로 돌려준다. 원본 좌표계는 400×500. */
/** @param {string} name @param {string} [viewBox] @returns {string} */
export function artSvg(name, viewBox = "0 0 400 500") {
  return `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${A[name]("g" + uid++)}</svg>`;
}
