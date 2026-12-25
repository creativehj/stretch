/* 스트레칭 앱 화면. 저장한 영상과 순서는 이 폰 안에만 있고, 서버에는 알림 요일과 시간만 보낸다 */
(()=>{'use strict';
const SRV=false; /* 알림 서버가 있는 판이면 true, 깃허브에 올리는 시험판은 build_pages.py 가 false 로 바꾼다 */
const P=['목·어깨','등·허리','골반·고관절','허벅지·엉덩이','종아리·발목','전신'],DAY=[...'월화수목금토일'],WH=['아침','자기 전'],T0={'아침':'07:00','자기 전':'22:30'};
const plan=(s,w,days,on=true,n=s.v.length)=>{s.pl[w]={v:s.v.slice(0,n),days:[...days],t:T0[w],on}};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),on=b=>`aria-pressed="${!!b}"`;
const vidId=u=>{const m=u.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([\w-]+)/)||u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]+)/);return m?m[1]:''};
const ic=d=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,UP=ic('M5 12l5-5 5 5'),DN=ic('M5 8l5 5 5-5');
const play='<svg viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="27" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M23 18l19 11-19 11z" fill="currentColor"/></svg>';
const tm=t=>{const[h,m]=t.split(':').map(Number);return `${h<12?'오전':'오후'} ${h%12||12}:${String(m).padStart(2,'0')}`},dy=d=>d.length===7?'매일':DAY.filter(x=>d.includes(x)).join('·');
const B=(a,t,c='line',dis)=>`<button class="${c}" type="button" data-a="${a}" ${dis?'disabled':''}>${t}</button>`;
const top=(t,b,a)=>`<div class="hd3"><b>${t}</b>${b?`<button type="button" data-a="${a}">${b}</button>`:''}</div>`,gap='<div style="margin-top:auto"></div>';
const base=s=>s.pl[s.w]?s.pl[s.w].v:s.v,shown=s=>s.f?base(s).filter(x=>x.p.includes(s.f)):base(s);
const inPl=(s,x)=>WH.filter(w=>s.pl[w]&&s.pl[w].v.includes(x));
const isYt=u=>/youtu/.test(u),siteOf=u=>isYt(u)?'유튜브':'인스타';
const frame=(u,n)=>{const id=vidId(u);return `<div class="vid fr1"><iframe title="${esc(n)}" src="${isYt(u)?`https://www.youtube.com/embed/${id}?playsinline=1&rel=0`:`https://www.instagram.com/reel/${id}/embed/`}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`};
const link=(u,c)=>`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${siteOf(u)}에서 보기</a>`;
const XI=ic('M5 5l10 10M15 5L5 15'),PI=ic('M10 4v12M4 10h12');
const T1='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.6" r="2"/><path d="M4 5.5l5 4.5h6l5-4.5M12 10v5M12 15l-4 6M12 15l4 6"/></g></svg>',T2='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10.4 9.2l4.6 2.8-4.6 2.8z" fill="currentColor"/></g></svg>';
const CK=ic('M4 10.5l4 4 8-9'),GT=ic('M7 3l7 7-7 7');
const addB=`<button class="plus" type="button" data-a="add" aria-label="영상 추가">${PI}</button>`,tl=(t,r='')=>`<div class="tl"><b>${t}</b>${r}</div>`;
const seg=(a,l)=>`<div class="seg" role="group" aria-label="${l}">${a.map(([d,v,t,o])=>`<button type="button" data-${d}="${v}" ${on(o)}>${t}</button>`).join('')}</div>`;
const chp=a=>`<div class="chips">${a.map(([d,t,o])=>`<button type="button" data-${d}="${t}" ${on(o)}>${CK}${t}</button>`).join('')}</div>`;
const row=(at,a,b)=>`<button class="row" type="button" ${at}><span>${a}</span>${b?`<em>${b}</em>`:''}${GT}</button>`,pt=x=>(x.p.join(', ')||'부위를 안 골랐어요')+(x.x?', 앱 밖에서 보기':'');
const flt=s=>{const v=base(s),h=P.filter(p=>v.some(x=>x.p.includes(p)));return v.length>1&&h.length>1?`<div class="fr"><p class="lab">뻐근한 곳만 하기</p>${chp(h.map(p=>['f',p,s.f===p]))}</div>`:''};
const tbar=c=>`<div class="tbar" role="group" aria-label="메뉴"><button type="button" data-a="home" ${c==='home'?'aria-current="page"':''}>${T1}스트레칭</button><button type="button" data-a="mng" ${c==='mng'?'aria-current="page"':''}>${T2}영상</button></div>`;
const back=s=>s.from||'home';
/* 화면 */
const none=(h,p,b)=>`<div class="none"><h3>${h}</h3><p>${p}</p>${b}</div>`,msgs=(h,a)=>`<div class="msg"><h3>${h}</h3>${a.map(x=>`<p>${x}</p>`).join('')}</div>`;
const R={
inst:s=>`${tl('시작하기 전에')}${msgs('홈 화면에 추가해 주세요',['사파리에서 공유를 누르고 ‘홈 화면에 추가’를 골라요.','추가한 뒤에는 홈 화면의 스트레칭 앱을 눌러서 열어 주세요. '+(SRV?'그래야 알림을 받을 수 있고, 저장한 영상이 한곳에 모여요.':'그래야 저장한 영상이 한곳에 모여요.')])}${B('inst','여기서 둘러보기','b2')}`,
home:s=>{const n=s.v.length;if(!n)return tl('스트레칭')+none('첫 영상을 넣어 주세요','인스타나 유튜브에서 링크를 복사해 오면 돼요.',B('add','링크 넣기','b1')+B('bi','백업 불러오기','b2'));
const pl=s.pl[s.w],any=WH.some(w=>s.pl[w]),v=shown(s),tabs=any?seg(WH.map(w=>['w',w,w,s.w===w]),'시간대'):'';
if(any&&!pl)return tl('스트레칭',addB)+tabs+none(s.w+'에도 해 볼까요?',`저장한 영상 ${n}개로 바로 정할 수 있어요.`,B('set',s.w+(SRV?' 알림 정하기':' 스트레칭 정하기'),'b1'));
return `${tl('스트레칭',addB)}${tabs}<div class="gp today"><h3>${pl?s.w+' 스트레칭':n>1?`저장한 영상 ${n}개`:esc(s.v[0].n)}</h3>${pl||n>1?`<ol>${v.map(x=>`<li class="li">${esc(x.n)}<small>${pt(x)}</small></li>`).join('')}</ol>`:`<small>${pt(s.v[0])}</small>`}${B('go',v.length>1?'시작':'영상 보기','go')}</div><div class="gp al">${!SRV?row('data-a="set"','영상과 순서',pl?`영상 ${pl.v.length}개`:'정하기'):row('data-a="set"','알림',pl?(pl.on?`${dy(pl.days)} ${tm(pl.t)}`:'꺼져 있어요'):'정하기')}</div>${flt(s)}`},
mng:s=>s.v.length?`${tl('영상',addB)}<div class="gp">${s.v.map((x,i)=>row(`data-ed="${i}"`,`${esc(x.n)}<small>${pt(x)}</small>`)).join('')}</div><div class="gp al">${row('data-a="bk"','백업')}</div>`:tl('영상',addB)+none('저장한 영상이 없어요','링크를 넣으면 여기에 모여요.',B('add','링크 넣기','b1')+B('bi','백업 불러오기','b2')),
play:s=>{const v=s.q,x=v[s.i],z=s.i>=v.length-1;return `${x.x?`<div class="vid"><div>${siteOf(x.u)}에서 보고 돌아와 주세요.${link(x.u,'b1')}</div></div>`:frame(x.u,x.n)}<h3>${esc(x.n)}</h3><p class="cnt">${v.length>1?`${v.length}개 중 ${s.i+1}번째`:'영상 1개'}</p><div style="margin-top:auto"></div><div class="two">${x.x?link(x.u,'b2'):B('re','다시 보기','b2')}<button class="b2" type="button" data-a="home">그만하기</button></div>${B('nx',z?'끝내기':'다음 영상',x.x?'b2':'b1')}`},
end:s=>`<div class="none"><h3>오늘 스트레칭을 마쳤어요</h3></div>${B('home','홈으로','b1')}`};
/* 아래에서 올라오는 창: [제목, 내용, 아래 버튼, 닫으면 갈 곳] */
const ps=a=>a.map(x=>`<p class="big">${x}</p>`).join('');
const S={
a1:s=>['영상 추가',`<label><span class="lab" >링크</span><input data-in="u" value="${esc(s.d.u)}" inputmode="url" autocomplete="off" ${s.err?'aria-invalid="true" aria-describedby="er11"':''}></label>${s.err?`<p class="err" id="er11">${s.err===1?'인스타나 유튜브 영상 링크가 아니에요. 다시 복사해 넣어 주세요.':`이미 저장한 영상이에요. 이름은 ‘${esc(s.dup)}’예요.`}</p>`:''}`,B('chk','다음','b1'),back(s)],
a2:s=>['한 번 틀어 보기',`${frame(s.d.u,'저장할 영상')}<p class="lab">영상이 여기에서 나오나요?</p>`,B('yes','잘 나와요','b1')+B('no','안 나와요','b2'),back(s)],
a3:s=>{const w=WH.filter(w=>s.pl[w]);return ['영상 추가',`${s.d.x?'<p class="nt">이 영상은 앱 밖에서 보기로 표시했어요.</p>':''}<label><span class="lab" >이름</span><input data-in="n" value="${esc(s.d.n)}" autocomplete="off"></label><p class="lab">어디에 좋은 영상이에요?</p>${chp(P.map(p=>['p',p,s.d.p.includes(p)]))}${w.length?`<p class="lab">언제 할 때 넣을까요?</p>${chp(w.map(w=>['to',w,s.d.to.includes(w)]))}`:''}`,B('save','저장하기','b1',!s.d.n),back(s)]},
set:s=>{const d=s.d,pl=s.pl[d.w];return [SRV?'알림 정하기':'스트레칭 정하기',`${seg(WH.map(w=>['sw',w,w,d.w===w]),'시간대')}${s.v.length>1?`<p class="lab">할 영상과 순서</p><div class="gp">${d.v.map((x,i)=>`<div class="or"><button type="button" data-in2="${s.v.indexOf(x)}" ${on(true)}><i class="ck">${CK}</i>${esc(x.n)}</button><button type="button" data-m="${i},-1" aria-label="${esc(x.n)} 위로" ${i?'':'disabled'}>${UP}</button><button type="button" data-m="${i},1" aria-label="${esc(x.n)} 아래로" ${i<d.v.length-1?'':'disabled'}>${DN}</button></div>`).join('')}${s.v.filter(x=>!d.v.includes(x)).map(x=>`<div class="or off"><button type="button" data-in2="${s.v.indexOf(x)}" ${on(false)}><i class="ck">${CK}</i>${esc(x.n)}</button></div>`).join('')}</div>`:''}${!SRV?'<p class="nt">알림은 아직 없어요. 시험이 끝나면 넣을게요.</p>':`<p class="lab">무슨 요일에 할까요?</p><div class="days">${DAY.map(x=>`<button type="button" data-d="${x}" ${on(d.days.includes(x))}>${x}</button>`).join('')}</div><label class="tr"><span>알림 시간</span><input type="time" data-in="t" value="${d.t}"></label>`}`,B('sv',!d.v.length?'영상을 골라 주세요':d.days.length?'저장하기':'요일을 골라 주세요','b1',!d.v.length||!d.days.length)+(pl&&pl.on?B('offp','알림 끄기','b2')+(s.ok?B('tst','1분 뒤에 시험 알림 받기','b2'):''):''),'home']},
perm:s=>['알림을 받을까요?',ps([`${dy(s.d.days)} ${tm(s.d.t)}에 알려 드려요.`,'허용하지 않아도 영상과 순서는 저장돼요. 나중에 다시 켤 수 있어요.']),B('py','허용하기','b1')+B('pn','허용 안 함','b2'),'set'],
edit:s=>['영상 고치기',`<label><span class="lab" >이름</span><input data-in="n" value="${esc(s.d.n)}" autocomplete="off"></label><p class="lab">어디에 좋은 영상이에요?</p>${chp(P.map(p=>['p',p,s.d.p.includes(p)]))}<p class="lab">어디에서 볼까요?</p>${seg([['x',0,'앱에서',!s.d.x],['x',1,'앱 밖에서',!!s.d.x]],'어디에서 볼까요?')}`,B('es','저장하기','b1',!s.d.n)+`<button class="b3" type="button" data-del="${s.i}">영상 지우기</button>`,'mng'],
del:s=>{const x=s.v[s.i],w=inPl(s,x),last=w.filter(k=>s.pl[k].v.length===1);return [`${esc(x.n)}, 지울까요?`,ps([w.length?`${w.join('과 ')} 스트레칭에서도 빠져요.`:SRV?'알림에는 들어 있지 않은 영상이에요.':'아침과 자기 전에는 들어 있지 않은 영상이에요.',...(last.length?[`남는 영상이 없어서 ${last.join('과 ')} ${SRV?'알림도 꺼져요':'스트레칭도 사라져요'}.`]:[])]),B('dy','지우기','b3')+B('mng','그대로 두기','b2'),'mng']},
bk:s=>['백업',ps([`영상 ${s.v.length}개의 링크와 이름, 부위, 순서${SRV?'와 알림 시간이':'가'} 들어가요.`,'앱을 지우거나 폰을 바꿔도 이 파일로 다시 불러올 수 있어요. 영상 자체는 들어가지 않아요.']),B('bo','파일로 내보내기','b1')+B('bi','백업 불러오기','b2'),'mng'],
bi:s=>['백업 불러오기',ps([s.err?'이 앱의 백업 파일이 아니에요. 다른 파일을 골라 주세요.':'전에 내보낸 파일을 고르면 돼요.']),'<label class="b1 fl">파일 고르기<input type="file" accept=".json,application/json" data-file></label>',s.v.length?'mng':'home'],
bc:s=>[`영상 ${s.im.v.length}개를 불러올까요?`,ps([s.v.length?'지금 목록에 없는 영상만 더해져요.':'파일에 있는 영상이 모두 들어와요.','아침과 자기 전은 파일의 내용으로 바뀌어요.']),B('by','불러오기','b1')+B(s.v.length?'mng':'home','그대로 두기','b2'),s.v.length?'mng':'home']};
const view=s=>{const f=S[s.scr],x=f&&f(s),b=!f?s.scr:['edit','del','bk'].includes(s.scr)||(s.scr!=='set'&&s.scr!=='perm'&&(s.from==='mng'||(s.scr[0]==='b'&&s.v.length)))?'mng':'home',t=b==='home'||b==='mng',old=s.scr==='lock';
return `<div class="pg0" ${f?'inert':''}><div class="bd${t?' tb1':''}">${R[b](s)}</div>${t?tbar(b):''}${s.msg&&!f&&t?`<p class="toast" role="status">${s.msg}</p>`:''}</div>${f?`<button class="scrim" type="button" data-a="${x[3]}" tabindex="-1" aria-hidden="true"></button><div class="sht" role="dialog" aria-modal="true" aria-label="${x[0]}" tabindex="-1"><div class="sh1"><h3>${x[0]}</h3><button class="xx" type="button" data-a="${x[3]}" aria-label="닫기">${XI}</button></div><div class="sbd">${x[1]}</div><div class="sft">${x[2]}</div></div>`:''}`};
const full=u=>/^https?:\/\//i.test(u)?u.replace(/^http:/i,'https:'):'https://'+u,okUrl=u=>{try{const h=new URL(full(u)).hostname;return /(^|\.)(instagram\.com|youtube\.com|youtu\.be)$/.test(h)&&!!vidId(u)}catch{return false}};
const key=x=>vidId(x.u);
/* 저장 */
const LS='stretch1',s={v:[],pl:{},w:'아침',scr:'home',f:'',q:[],i:0,d:null,ok:false,err:0,msg:'',from:'',im:null,id:'',due:0};
const pack=()=>({ver:1,v:s.v.map(({n,p,u,x})=>({n,p,u,x:x?1:0})),pl:Object.fromEntries(WH.filter(w=>s.pl[w]).map(w=>[w,{v:s.pl[w].v.map(key),days:s.pl[w].days,t:s.pl[w].t,on:!!s.pl[w].on}]))});
/* 파일이나 저장된 내용이 이 앱의 것인지 확인하고 읽는다 */
const unpack=o=>{if(!o||o.ver!==1||!Array.isArray(o.v)||o.v.length>500)return null;const v=[];for(const x of o.v){if(!x||typeof x.u!=='string'||x.u.length>500||typeof x.n!=='string'||!x.n.trim()||!okUrl(x.u))return null;if(!v.some(y=>key(y)===vidId(x.u)))v.push({n:x.n.trim().slice(0,60),p:P.filter(p=>Array.isArray(x.p)&&x.p.includes(p)),u:full(x.u),x:x.x?1:0})}
const pl={};for(const w of WH){const p=o.pl&&o.pl[w];if(!p)continue;const l=(Array.isArray(p.v)?p.v:[]).map(k=>v.find(y=>key(y)===k)).filter((y,i,a)=>y&&a.indexOf(y)===i),days=DAY.filter(d=>Array.isArray(p.days)&&p.days.includes(d));if(l.length&&days.length)pl[w]={v:l,days,t:/^([01]\d|2[0-3]):[0-5]\d$/.test(p.t)?p.t:T0[w],on:!!p.on}}return {v,pl}};
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify({...pack(),id:s.id,due:s.due}))}catch{s.msg='이 폰에 저장하지 못했어요. 저장 공간을 확인해 주세요.'}};
const load=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(LS))}catch{}const u=unpack(o);if(u)Object.assign(s,u);s.id=o&&/^[0-9a-f]{32}$/.test(o.id)?o.id:[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');s.due=o&&o.due?1:0;keep()};
/* 알림 */
const canPush=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const post=async(p,b)=>{const r=await fetch('/api/'+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:s.id,...b})});if(!r.ok)throw Error(p+' '+r.status);return r.json()};
const bytes=k=>Uint8Array.from(atob(k.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const subs=async make=>{const g=await navigator.serviceWorker.ready;let x=await g.pushManager.getSubscription();if(!x&&make){const {key:k}=await (await fetch('/api/key')).json();x=await g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(k)})}return x};
const code={'아침':'am','자기 전':'pm'},name={am:'아침',pm:'자기 전'};
const plans=()=>WH.filter(w=>s.pl[w]&&s.pl[w].on).map(w=>{const p=s.pl[w],[h,m]=p.t.split(':').map(Number);return {w:code[w],days:p.days.map(d=>DAY.indexOf(d)),min:h*60+m,n:p.v.length}});
let chain=Promise.resolve();
const sync=()=>chain=chain.then(async()=>{if(!SRV)return false;s.due=1;keep();if(!s.ok)return false;try{const x=await subs(true);await post('plan',{sub:x.toJSON(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Seoul',plans:plans()});s.due=0;keep();return true}catch(e){console.warn(e);return false}});
const BAD='알림 서버에 연결하지 못했어요. 앱을 다시 열면 한 번 더 해 볼게요.';
const synced=()=>sync().then(ok=>{if(!ok&&s.ok&&plans().length){s.msg=BAD;if(!S[s.scr])draw()}});
const ask=async()=>{if(!canPush())return '이 화면에서는 알림을 받을 수 없어요. 홈 화면에 추가한 앱에서 켜 주세요.';let r='denied';try{r=await Notification.requestPermission()}catch{}if(r!=='granted')return '알림 없이 저장했어요. 아이폰 설정의 알림에서 스트레칭을 켤 수 있어요.';s.ok=true;return ''};
/* 그리기 */
const setD=w=>{const p=s.pl[w];s.d={w,v:p?[...p.v]:[...s.v],days:p?[...p.days]:SRV?[]:[...DAY],t:p?p.t:T0[w]}};
const bx=document.getElementById('app');let was=null;
const draw=()=>{const f=!!S[s.scr],o=bx.querySelector('.sbd'),y=o&&was===s.scr?o.scrollTop:0,op=was!==null&&!S[was]&&f,cl=S[was]&&!f,w=(s.scr==='set'||s.scr==='perm')?s.d.w:s.w,dark=w!=='아침'&&(s.pl[w]||s.scr==='set'||s.scr==='perm')||s.scr==='play';
document.documentElement.style.colorScheme=dark?'dark':'light dark';bx.className=`ph w11 l3 ${w==='아침'?'am':'pm'} s-${s.scr}${op?' up':''}`;bx.innerHTML=view(s);
const c=getComputedStyle(bx).backgroundColor;for(const m of document.querySelectorAll('meta[name=theme-color]'))m.content=c;
if(y)bx.querySelector('.sbd').scrollTop=y;if(f&&was!==null&&was!==s.scr)bx.querySelector('.sht').focus({preventScroll:true});else if(cl)bx.querySelector('.tbar [aria-current]')?.focus({preventScroll:true});was=s.scr};
const start=w=>{if(w&&s.pl[w])s.w=w;s.f='';const v=base(s);if(!v.length){s.scr='home';return draw()}s.q=[...v];s.i=0;s.msg='';s.scr='play';draw()};
const commit=(on,m)=>{const d=s.d;s.pl[d.w]={v:d.v,days:d.days,t:d.t,on};s.w=d.w;s.f='';s.scr='home';s.msg=m||(on?`${dy(d.days)} ${tm(d.t)}에 알려 드릴게요.`:'알림 없이 저장했어요.');keep();draw();synced()};
bx.addEventListener('input',e=>{const k=e.target.dataset.in;if(!k)return;if(k==='t')s.d.t=e.target.value||T0[s.d.w];else s.d[k]=e.target.value.trim();const b=bx.querySelector('[data-a=save],[data-a=es]');if(b)b.disabled=!s.d.n});
bx.addEventListener('change',async e=>{if(!('file' in e.target.dataset))return;const f=e.target.files[0];if(!f)return;let u=null;try{if(f.size<1e6)u=unpack(JSON.parse(await f.text()))}catch{}if(u&&u.v.length){s.im=u;s.err=0;s.scr='bc'}else{s.err=1;s.scr='bi'}draw()});
const tog=(a,x)=>{const i=a.indexOf(x);i<0?a.push(x):a.splice(i,1)};
const save=async()=>{const f=new File([JSON.stringify(pack(),null,1)],`스트레칭-백업-${new Date().toLocaleDateString('sv')}.json`,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]})}catch{}return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
let busy=false;
/* 자판이 올라오면 화면 높이를 줄여 입력칸과 버튼이 가리지 않게 한다 */
const vv=window.visualViewport;if(vv)vv.addEventListener('resize',()=>{const k=vv.height<innerHeight-120&&vv.scale===1;bx.style.height=k?vv.height+'px':'';if(k)scrollTo(0,0)});
bx.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset,a=d.a;let q='';
if(a!=='home')s.msg='';
if(d.f){s.f=s.f===d.f?'':d.f;q=`[data-f="${d.f}"]`}
else if(d.w){s.w=d.w;s.f='';q=`[data-w="${d.w}"]`}
else if(d.p){tog(s.d.p,d.p);s.d.p=P.filter(p=>s.d.p.includes(p));q=`[data-p="${d.p}"]`}
else if(d.to){tog(s.d.to,d.to);q=`[data-to="${d.to}"]`}
else if(d.x){s.d.x=+d.x;q=`[data-x="${d.x}"]`}
else if(d.sw){setD(d.sw);q=`[data-sw="${d.sw}"]`}
else if(d.d){tog(s.d.days,d.d);q=`[data-d="${d.d}"]`}
else if(d.in2){tog(s.d.v,s.v[+d.in2]);q=`[data-in2="${d.in2}"]`}
else if(d.m){const[i,j]=d.m.split(',').map(Number),v=s.d.v;[v[i],v[i+j]]=[v[i+j],v[i]];q=`[data-m="${i+j},${j}"]`}
else if(d.ed){s.i=+d.ed;const x=s.v[s.i];s.d={n:x.n,p:[...x.p],x:x.x};s.scr='edit'}
else if(d.del){s.i=+d.del;s.scr='del'}
else if(a==='inst'){s.scr='home'}
else if(a==='add'){s.from=s.scr==='mng'?'mng':'home';s.d={u:'',n:'',p:[],x:0,to:WH.filter(w=>s.pl[w])};s.err=0;s.scr='a1'}
else if(a==='chk'){const id=vidId(s.d.u),x=id&&s.v.find(x=>vidId(x.u)===id);s.err=!okUrl(s.d.u)?1:x?2:0;if(x)s.dup=x.n;if(!s.err){s.d.u=full(s.d.u);s.scr='a2'}}
else if(a==='yes'||a==='no'){s.d.x=a==='no'?1:0;s.scr='a3'}
else if(a==='save'){const x={n:s.d.n.slice(0,60),p:s.d.p,u:s.d.u,x:s.d.x};s.v.push(x);for(const w of s.d.to)s.pl[w].v.push(x);s.f='';s.scr=s.from||'home';keep();if(s.d.to.length)synced()}
else if(a==='set'){s.from='';setD(s.w);s.scr='set'}
else if(a==='sv'){if(!SRV)return commit(false,`${s.d.w} 스트레칭을 저장했어요.`);if(s.ok)return commit(true);s.scr='perm'}
else if(a==='py'){busy=true;const m=await ask();busy=false;return commit(!m,m)}
else if(a==='pn')return commit(false);
else if(a==='offp'){const w=s.d.w;s.pl[w].on=false;s.w=w;s.scr='home';s.msg='알림을 껐어요.';keep();draw();return synced()}
else if(a==='tst'){busy=true;let m='1분쯤 뒤에 시험 알림이 와요. 앱을 닫고 기다려 주세요.';try{if(!await sync())throw 0;await post('test',{})}catch{m=BAD}busy=false;s.scr='home';s.msg=m}
else if(a==='es'){Object.assign(s.v[s.i],{n:s.d.n.slice(0,60),p:s.d.p,x:s.d.x});s.scr='mng';keep()}
else if(a==='dy'){const x=s.v.splice(s.i,1)[0];for(const w of WH){const p=s.pl[w];if(!p)continue;p.v=p.v.filter(y=>y!==x);if(!p.v.length)delete s.pl[w]}s.f='';s.i=0;s.scr=s.v.length?'mng':'home';keep();synced()}
else if(a==='bo')return save();
else if(a==='bi'){s.from='';s.err=0;s.scr='bi'}
else if(a==='by'){const m=s.im,n=m.v.length;for(const x of m.v)if(!s.v.some(y=>key(y)===key(x)))s.v.push(x);s.pl={};for(const w of WH)if(m.pl[w])s.pl[w]={...m.pl[w],v:m.pl[w].v.map(x=>s.v.find(y=>key(y)===key(x))),on:m.pl[w].on&&s.ok};const off=!s.ok&&WH.some(w=>m.pl[w]&&m.pl[w].on);s.im=null;s.w=s.pl[s.w]?s.w:WH.find(w=>s.pl[w])||'아침';s.f='';s.scr='home';s.msg=`영상 ${n}개를 불러왔어요.${off&&SRV?' 알림은 다시 켜 주세요.':''}`;keep();synced()}
else if(a==='re'){const i=bx.querySelector('iframe');i.src=i.src;return}
else if(a==='go'){s.q=[...shown(s)];s.i=0;s.scr='play'}
else if(a==='nx'){if(s.i<s.q.length-1)s.i++;else s.scr='end'}
else if(a)s.scr=a;
draw();if(q)(bx.querySelector('.sht')||bx).querySelector(q)?.focus({preventScroll:true})});
bx.addEventListener('keydown',e=>{if(e.key==='Escape')bx.querySelector('.scrim')?.click()});
/* 알림을 눌러 들어왔을 때 바로 영상 화면으로 */
const fromNote=async()=>{let w=new URLSearchParams(location.search).get('go');if(w)history.replaceState(null,'',location.pathname);try{const c=await caches.open('st-go'),r=await c.match('/go');if(r){const o=await r.json();await c.delete('/go');if(!w&&Date.now()-o.t<120000)w=o.w}}catch{}if(name[w]){start(name[w]);return true}return false};
(async()=>{load();s.w=new Date().getHours()<15?'아침':'자기 전';if(!s.pl[s.w])s.w=WH.find(w=>s.pl[w])||'아침';
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;if(ios&&!app)s.scr='inst';
draw();if(await fromNote());navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{});
if(!('serviceWorker' in navigator))return;navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='go')fromNote()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)fromNote()});
try{await navigator.serviceWorker.register('sw.js')}catch(e){return console.warn(e)}
if(!SRV||!canPush())return;const x=Notification.permission==='granted'&&await subs(false);s.ok=!!x;
if(!plans().length&&!s.due)return;
if(!s.ok){if(plans().length&&Notification.permission!=='granted'){for(const w of WH)if(s.pl[w])s.pl[w].on=false;s.msg='알림이 꺼져 있어요. 알림 줄에서 다시 켜 주세요.';keep();if(!S[s.scr]&&s.scr!=='play')draw();return}s.ok=Notification.permission==='granted'}
try{if(s.due||!x||!(await post('have',{})).have)await sync()}catch(e){console.warn(e)}})();
})();
