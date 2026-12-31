{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ENDPOINT=(self.IP_ENDPOINT||'').trim(),P=self.IP_PROGRAMS,now=new Date(),TEL='1644-1612',MAIL='info@innobank.co.kr';
const day=s=>new Date(s.length>10?s+':00+09:00':s+'T00:00:00+09:00'),end=s=>s.length>10?day(s):new Date(day(s).getTime()+864e5);
const live=P.filter(p=>end(p.e)>now),isOn=p=>!p.est&&day(p.s)<=now;

/* 질문. */
const REG=['서울','경기','인천','부산','대구','광주','대전','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];
const IND=[['bio','바이오, 헬스케어','바이오헬스',0],['med','의료기기','의료기기',1],['ai','AI, 소프트웨어','AI·SW',0],['semi','반도체, 장비','반도체 장비',1],['mat','에너지, 소재','에너지·소재',1],['mob','모빌리티, 광학','모빌리티·광학',1],['robot','로봇','로봇',1],['food','식품','식품·설비',1],['cos','화장품','화장품·소재',1],['mfg','그 밖의 제조업','기타',1],['etc','그 밖의 업종','기타',0]];
const Q=[
 ['type','회사 형태','',[['pre','예비창업자'],['micro','소상공인'],['sme','중소기업'],['mid','중견기업']]],
 ['year','창업한 해','t'],['reg','본사 지역','t'],['ind','업종','t'],
 ['pat','특허','',[['reg','등록 특허 있음'],['app','출원만 해 둠'],['none','아직 없음']]],
 ['exp','수출','',[['now','하고 있음'],['plan','준비 중'],['no','계획 없음']]],
 ['lab','연구소나 연구전담부서','h',[['y','있음'],['n','없음']]],
 ['youth','대표가 만 39세 이하','h',[['y','예'],['n','아니요']]]];
const Y=now.getFullYear()>2026?now.getFullYear():2027;
const OPT={year:Array.from({length:Y-1979},(_,i)=>[Y-i,Y-i+'년']),reg:REG.map(r=>[r,r]),ind:IND.map(i=>[i[0],i[1]])};
$('qs').innerHTML=Q.map(([k,l,c,o])=>o?`<fieldset class="q ${c}"><legend>${l}</legend><div class="seg">${o.map(([v,t])=>`<label><input type="radio" name="${k}" value="${v}" id="q-${k}-${v}"><span>${t}</span></label>`).join('')}</div></fieldset>`:`<label class="f ${c}" for="q-${k}"><span>${l}</span><select id="q-${k}" name="${k}"><option value="">선택</option>${OPT[k].map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`).join('');
const val=k=>{const e=$('quiz').elements[k];return e?e.value:''};
const ans=()=>{const a=Object.fromEntries(Q.map(q=>[q[0],val(q[0])]));a.age=a.year?Y-a.year:null;const i=IND.find(x=>x[0]===a.ind);a.mfg=!!(i&&i[3]);a.sector=i?i[2]:'';return a};
const need=a=>Q.map(q=>q[0]).filter(k=>!a[k]&&!(k==='year'&&a.type==='pre'));
const name=(k,v)=>{const q=Q.find(x=>x[0]===k),o=q[3]||OPT[k];const f=o.find(x=>String(x[0])===String(v));return f?f[1]:''};
let pick=new Set,open=false,hit=[];
const card=p=>`<label><input type="checkbox" value="${p.id}" id="p-${p.id}"${pick.has(p.id)?' checked':''}><span class="when${isOn(p)?' on':''}">${isOn(p)?'접수 중 · ':''}${esc(p.w)}</span><b>${esc(p.n)}</b><p>${esc(p.g)}. ${esc(p.a)}${p.m?'. '+esc(p.m):''}</p></label>`;
const draw=()=>{const a=ans(),left=need(a);$('q-year').disabled=a.type==='pre';if(a.type==='pre')$('q-year').value='';
 if(left.length){hit=[];$('gT').textContent=left.length===8?'결과가 여기에 나옵니다':`${left.length}가지 남았습니다`;$('gS').textContent=left.length===8?'왼쪽에서 하나씩 골라 주세요.':'남은 것: '+left.map(k=>Q.find(q=>q[0]===k)[1]).join(', ');
  $('gL').innerHTML='<div class="blank"><ol><li>회사 조건을 고릅니다</li><li>맞는 지원사업을 보고 관심 있는 것을 고릅니다</li><li>연락처를 남기면 변리사와 박사가 확인합니다</li></ol></div>'}
 else{hit=live.filter(p=>p.c(a)).sort((x,y)=>(isOn(y)-isOn(x))||(isOn(x)?day(x.e)-day(y.e):day(x.s)-day(y.s)));pick=new Set([...pick].filter(i=>hit.some(p=>p.id===i)));
  const on=hit.filter(isOn).length,so=hit.length-on;
  $('gT').textContent=hit.length?`맞춰 볼 사업이 ${hit.length}개 있습니다`:'지금 조건에 바로 맞는 사업이 없습니다';
  $('gS').textContent=hit.length?[on?`지금 접수 중 ${on}개`:'',so?`곧 열리는 사업 ${so}개`:''].filter(Boolean).join(', ')+'. 관심 있는 사업을 골라 주세요.':'새 공고가 나오면 달라질 수 있습니다. 등록해 두시면 맞는 공고가 날 때 알려 드립니다.';
  const show=open?hit:hit.slice(0,4);
  $('gL').innerHTML=`<div class="plist">${show.map(card).join('')}</div>${hit.length>show.length?`<button type="button" class="more" id="more">${hit.length-show.length}개 더 보기</button>`:''}<a class="btn" href="#join" id="toJoin" style="width:100%"></a><p class="note">기본 조건만 본 결과입니다. 매출, 업종 코드 같은 세부 자격은 변리사가 확인합니다.</p>`;btn()}
 cond(a,left)};
const btn=()=>{if($('toJoin'))$('toJoin').textContent=pick.size?`고른 ${pick.size}개 사업으로 등록하기`:hit.length?'이 조건으로 상담 등록하기':'새 공고 알림 등록하기'};
const line=a=>[['회사 형태',name('type',a.type)],['창업한 해',a.year?a.year+'년':''],['본사 지역',a.reg],['업종',name('ind',a.ind)],['특허',name('pat',a.pat)],['수출',name('exp',a.exp)],['연구소나 연구전담부서',name('lab',a.lab)],['대표가 만 39세 이하',name('youth',a.youth)]].filter(x=>x[1]);
const cond=(a,left)=>{const l=line(a);$('condT').textContent=l.length?l.map(x=>/연구소/.test(x[0])?'연구소 '+x[1]:/만 39세/.test(x[0])?(a.youth==='y'?'대표 만 39세 이하':'대표 만 40세 이상'):x[0]==='특허'?(a.pat==='none'?'특허 없음':x[1]):x[0]==='수출'?'수출 '+x[1]:x[0]==='창업한 해'?x[1]+' 창업':x[1]).join(' · '):'위에서 조건을 고르면 여기에 함께 담깁니다. 고르지 않아도 등록할 수 있습니다.';$('condA').textContent=l.length?'고치기':'조건 고르기';$('pickL').innerHTML=[...pick].map(i=>`<li>${esc(P.find(p=>p.id===i).n)}</li>`).join('');$('pickL').style.display=pick.size?'':'none'};
$('quiz').addEventListener('change',e=>{if(e.target.type==='checkbox'){e.target.checked?pick.add(e.target.value):pick.delete(e.target.value);btn();cond(ans(),[])}else draw();keep()});
$('gL').addEventListener('click',e=>{if(e.target.id==='more'){open=true;draw();const f=$('gL').querySelectorAll('input')[4];if(f)f.focus()}});

/* 고정 내용 */
const ar='<svg viewBox="0 0 34 14" aria-hidden="true"><path d="M0 7h31M25 1l6 6-6 6"/></svg>';
$('need').innerHTML=[['해외에서 누가 우리 상표를 먼저 등록했어요','K-브랜드 분쟁 대응전략','분쟁 대응 전략. 총 4,000만 원 중 중소기업 부담은 30%'],['수출하는 나라에 특허를 내야 해요','수출바우처','해외 특허 등록과 수출 IP 전략'],['제품은 있는데 특허가 하나도 없어요','청년 IP바우처, IP전략패키지','특허 출원과 전략 수립. 2027년에 새로 생김'],['공장 기술을 특허로 지키고 싶어요','중소기업 혁신바우처','제조 소기업의 기술 지원과 IP 사업화'],['등록 특허로 새 제품을 만들고 싶어요','특허 기반 사업화 R&D','특허를 제품으로 만드는 연구개발']].map(a=>`<li><q>${a[0]}</q>${ar}<strong>${esc(a[1])}</strong><p>${a[2]}</p></li>`).join('');
$('flow').innerHTML=[['회사','조건 고르고 등록','이 사이트에서 2분이면 끝납니다','you'],['이노뱅크','자격 확인','변리사가 맞는 사업과 일정을 알려 드립니다',''],['함께','신청 준비','필요한 서류를 안내하고 자료 정리와 검토를 돕습니다',''],['회사','직접 신청','회사 계정으로 회사가 신청합니다','you'],['기관','심사와 선정','선정되면 고른 수행기관이 일을 시작합니다','']].map(a=>`<li class="${a[3]}"><small>${a[0]}</small><h3>${a[1]}</h3><p>${a[2]}</p></li>`).join('');
$('keep').innerHTML=[['필요한 회사에만 권합니다','특허로 풀 문제가 있는지 먼저 봅니다. 맞지 않으면 그렇게 말씀드립니다.'],['선정을 장담하지 않습니다','결과는 기관의 심사로 정해집니다. 저희는 자격과 준비를 확인합니다.'],['부담금을 먼저 알려 드립니다','사업마다 회사가 내는 돈이 있습니다. 신청 전에 금액을 확인해 드립니다.']].map(a=>`<li><h3>${a[0]}</h3><p>${a[1]}</p></li>`).join('');
$('qa').innerHTML=[['등록하면 바로 신청되나요?','아닙니다. 상담 등록입니다. 변리사가 자격을 확인해 연락드리고, 실제 신청은 회사가 각 사업의 신청 사이트에서 직접 합니다.'],['비용이 드나요?','등록과 자격 확인은 무료입니다. R&D 전략과 출원 비용은 시작하기 전에 알려 드립니다. 지원사업에 선정되면 정해진 부담금을 회사가 내고, 지원금을 쓸 수 있는 항목은 사업마다 다릅니다. 예를 들어 K-브랜드 분쟁 대응전략은 중소기업이 30%를 냅니다.'],['변리사와 박사는 하는 일이 어떻게 다른가요?','변리사는 앞선 특허를 살펴 지킬 범위를 정하고 출원과 심사 대응을 맡습니다. 박사는 그 범위를 뒷받침할 R&D 전략을 설계합니다. 어떤 실험과 데이터가 필요한지 정하는 일입니다.'],['꼭 이노뱅크에 맡겨야 하나요?','아닙니다. 회사가 수행기관을 고르는 사업에서는 자유롭게 고르시면 됩니다. 지원기관이 정하는 사업도 있습니다.'],['특허가 하나도 없는데 괜찮나요?','네. 첫 특허를 내는 데 쓰는 사업도 있습니다. 반대로 등록 특허가 있어야 하는 사업도 있어 조건을 먼저 확인합니다.'],['아이디어가 새어 나갈까 걱정됩니다','등록할 때는 기술 분야만 적어 주세요. 아직 출원하지 않은 발명의 핵심은 상담에서 직접 말씀하시면 됩니다.'],['1월 8일 마감인 사업도 지금 되나요?','서류가 준비된 회사라면 가능합니다. 시간이 짧으니 1644-1612로 먼저 전화 주세요.']].filter((a,i)=>i<6||now<day('2027-01-08T18:00')).map((a,i)=>`<details${i?'':' open'}><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join('');

/* 일정표: 1~4월 */
const A=day('2027-01-01'),Z=day('2027-05-01'),pos=d=>Math.max(0,Math.min(100,(d-A)/(Z-A)*100));
const tod=now>A&&now<Z?`<i class="now" style="left:${pos(now)}%"></i>`:'';
$('gantt').innerHTML='<div class="gh"><span></span><div class="months"><span>1월</span><span>2월</span><span>3월</span><span>4월</span></div></div>'+live.slice().sort((x,y)=>(isOn(y)-isOn(x))||(isOn(x)?0:day(x.s)-day(y.s))||(day(x.e)-day(y.e))).map(p=>{const l=pos(day(p.s)),r=pos(end(p.e));return `<div class="gr"><div><b>${esc(p.n)}</b><small>${esc(p.w)}</small></div><div class="trk" role="img" aria-label="${esc(p.w)}">${tod}<i class="bar ${p.est?'est':'on'}" style="left:${l}%;width:${Math.max(1.5,r-l)}%"></i></div></div>`}).join('');
$('asof').textContent=self.IP_ASOF+'까지 확인한 내용입니다. 예상 시기는 정부 통합공고와 2026년 일정을 기준으로 했으며, 실제 공고에서 바뀔 수 있습니다.';
$('rnd').innerHTML=['중기부','산업부','과기정통부','기타 부처','없음'].map((t,i)=>`<label><input type="checkbox" id="r${i}" value="${t}"><span>${t}</span></label>`).join('');

$('help').innerHTML=['R&D 전략','특허 출원','상표나 디자인','해외 특허','지원사업 신청'].map((t,i)=>`<label><input type="checkbox" id="h${i}" value="${esc(t)}"><span>${esc(t)}</span></label>`).join('');

/* 이 창에만 임시 저장. 동의는 저장하지 않음 */
const TXT=['company','person','phone','email','tech','apps','regs','about'],RND=['r0','r1','r2','r3','r4','h0','h1','h2','h3','h4'],HELP=RND.slice(5);
const keep=()=>{try{sessionStorage.setItem('ip-draft',JSON.stringify([Object.fromEntries(Q.map(q=>[q[0],val(q[0])])),[...pick],Object.fromEntries(TXT.map(k=>[k,$(k).value])),RND.filter(k=>$(k).checked)]))}catch{}};
try{const d=JSON.parse(sessionStorage.getItem('ip-draft'));if(d){Q.forEach(q=>{const v=d[0][q[0]];if(!v)return;if(q[3]){const e=$(`q-${q[0]}-${v}`);if(e)e.checked=true}else $('q-'+q[0]).value=v});pick=new Set(d[1]);TXT.forEach(k=>{if(d[2][k])$(k).value=d[2][k]});d[3].forEach(k=>{if($(k))$(k).checked=true})}}catch{}
$('form').addEventListener('input',keep);draw();
$('rnd').addEventListener('change',e=>{if(!e.target.checked)return;if(e.target.id==='r4')RND.slice(0,4).forEach(k=>$(k).checked=false);else $('r4').checked=false;keep()});

/* 등록 */
const err=(id,t)=>{$(id+'-e').textContent=t;$(id).setAttribute('aria-invalid',!!t);$(id).setAttribute('aria-describedby',id+'-e');return!t};
const RULE={company:v=>v?'':'회사 이름을 적어 주세요.',person:v=>v?'':'이름을 적어 주세요.',phone:v=>/^0\d{8,10}$/.test(v.replace(/\D/g,''))?'':'전화번호를 다시 확인해 주세요.',email:v=>!v||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'이메일 주소를 다시 확인해 주세요.',tech:v=>v?'':'기술이나 제품을 한 줄로 적어 주세요.'};
const check=id=>err(id,RULE[id]($(id).value.trim()));
Object.keys(RULE).forEach(id=>$(id).addEventListener('blur',()=>{if($(id).value.trim()||$(id+'-e').textContent)check(id)}));
$('phone').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,11);if(e.inputType&&e.inputType.startsWith('delete'))return;if(/^01/.test(d))e.target.value=d.replace(/^(\d{3})(\d{0,4})(\d{0,4})$/,(_,a,b,c)=>[a,b,c].filter(Boolean).join('-'))});
const AG='동의하셔야 온라인으로 등록할 수 있습니다.';
$('ag1').addEventListener('change',()=>err('ag1',$('ag1').checked?'':AG));
const form=()=>{const a=ans(),v=k=>$(k).value.trim();return{svc:'ip',company:v('company'),person:v('person'),phone:v('phone'),email:v('email'),
 sector:a.sector,indName:name('ind',a.ind),tech:v('tech'),size:{pre:'예비창업',micro:'중소',sme:'중소',mid:'중견'}[a.type]||'',typeName:name('type',a.type),region:a.reg,year:a.year,years:a.type==='pre'?'0':a.age===null?'':String(a.age),
 apps:v('apps'),regs:v('regs'),pat:name('pat',a.pat),lab:name('lab',a.lab),overseas:a.exp?(a.exp==='no'?'없음':'있음'):'',exp:name('exp',a.exp),youth:name('youth',a.youth),
 rnd:RND.slice(0,5).filter(k=>$(k).checked).map(k=>$(k).value).join(', '),picks:[...pick].map(i=>P.find(p=>p.id===i).n).join(', '),hits:hit.map(p=>p.n).join(', '),about:[HELP.filter(k=>$(k).checked).map(k=>$(k).value).join(', ')].filter(Boolean).map(x=>'[필요한 도움] '+x).concat(v('about')||[]).join('\n'),agreeNews:$('ag2').checked}};
const text=d=>[['회사',d.company],['이름',d.person],['전화',d.phone],['이메일',d.email],['회사 조건',line(ans()).map(x=>x.join(' ')).join(' / ')],['관심 사업',d.picks],['기술',d.tech],['출원 중',d.apps],['등록 특허',d.regs],['정부 R&D',d.rnd],['문의',d.about]].filter(a=>a[1]).map(a=>a.join(': ')).join('\n');
const $$form=$('form');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const panel=(title,o)=>{const s=el('div','sheet done');s.tabIndex=-1;const b=el('div');b.append(el('h3','',title));if(o.no)b.append(el('p','no',o.no));(o.p||[]).forEach(t=>b.append(el('p','',t)));
 if(o.next){const l=el('ol');o.next.forEach(t=>l.append(el('li','',t)));b.append(l)}
 if(o.copy){const pre=el('pre','',o.copy),c=el('button','btn','등록 내용 복사');c.type='button';c.onclick=async()=>{try{await navigator.clipboard.writeText(o.copy);c.textContent='복사했습니다'}catch{getSelection().selectAllChildren(pre);c.textContent='선택했습니다. 복사해 주세요'}};const m=el('a','btn ghost','이메일 쓰기');m.href='mailto:'+MAIL+'?subject='+encodeURIComponent('[특허 지원사업 상담 등록]')+'&body='+encodeURIComponent(o.copy.slice(0,1500));const k=el('button','btn ghost','등록서로 돌아가기');k.type='button';k.onclick=()=>{s.replaceWith($$form);$$form.scrollIntoView()};b.append(pre,c,m,k)}
 s.append(b);$$form.replaceWith(s);s.focus({preventScroll:true});s.scrollIntoView({block:'start'})};
$$form.addEventListener('submit',async e=>{e.preventDefault();$('form-e').textContent='';
 const ok=Object.keys(RULE).map(check);ok.push(err('ag1',$('ag1').checked?'':AG));
 if(ok.includes(false)){$$form.querySelector('[aria-invalid=true]').focus();$('form-e').textContent='빨간색으로 표시된 곳을 확인해 주세요.';return}
 const d=form(),manual=t=>panel(t,{p:[`아래 내용을 복사해 ${MAIL}로 보내 주시거나 ${TEL}로 전화 주세요.`],copy:text(d)});
 if(self.IP_PREVIEW){panel('등록되었습니다',{no:'미리보기',p:['미리보기 화면이라 실제로 저장하지 않았습니다. 공개한 사이트에서는 여기에 등록번호가 나옵니다.'],next:['변리사와 박사가 회사 조건과 기술을 함께 봅니다.','맞는 사업과 먼저 할 일을 알려 드립니다.','사업자등록증과 특허 목록을 미리 찾아 두시면 상담이 빨라집니다.']});return}
 if(!ENDPOINT){manual('온라인 등록을 준비하고 있습니다');return}
 const b=$('submit');b.disabled=true;b.textContent='등록하고 있습니다';
 try{const ac=new AbortController,t=setTimeout(()=>ac.abort(),60000);
  const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...d,site:$('site').value}),signal:ac.signal});clearTimeout(t);
  const a=await r.json();if(!a.ok)throw new Error(a.error||'');try{sessionStorage.removeItem('ip-draft')}catch{}
  panel('등록되었습니다',{no:a.id,p:[`${d.phone}로 연락드리겠습니다. 위 번호를 말씀하시면 빨리 찾을 수 있습니다.`],next:['변리사와 박사가 회사 조건과 기술을 함께 봅니다.','맞는 사업과 먼저 할 일을 알려 드립니다.','사업자등록증과 특허 목록을 미리 찾아 두시면 상담이 빨라집니다.']});
 }catch(x){b.disabled=false;b.textContent='다시 등록하기';if(x.name!=='AbortError'&&/[가-힣]/.test(x.message||''))$('form-e').textContent=x.message;else manual('등록이 끝났는지 확인하지 못했습니다')}
});
if('IntersectionObserver' in self){const io=new IntersectionObserver(a=>$('dock').classList.toggle('hide',a.some(x=>x.isIntersecting)));io.observe($('join'));io.observe($('find'));new IntersectionObserver(a=>{const past=a[0].boundingClientRect.top<0;$('dockA').textContent=past?'상담 등록하기':'지원사업 찾기';$('dockA').href=past?'#join':'#find'}).observe($('find'))}
}
