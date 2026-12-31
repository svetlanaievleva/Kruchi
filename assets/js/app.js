(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)},L=document.documentElement.lang;
var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
var D=window.KRUCHI||{},pv=false;
try{if(sessionStorage.getItem('kpv')){var dr=JSON.parse(localStorage.getItem('kruchi_draft')||'null');if(dr){D=dr;pv=true}}}catch(e){}
function fmt(v){return Number(v).toLocaleString(L==='en'?'en-US':'uk-UA')}
var all=Object.assign({},D.prices,D.services),dc=D.discount||{};
$$('[data-p]').forEach(function(e){var k=e.dataset.p,v=all[k];if(v==null)return;var x=+dc[k]||0;if(x>0&&D.prices&&D.prices[k]!=null){e.insertAdjacentHTML('beforebegin','<s class="old">'+fmt(v)+'</s> ');v=Math.round(v*(100-x)/100)}e.textContent=fmt(v)});
var ct=D.contacts||{};
$$('[data-c]').forEach(function(e){var k=e.dataset.c,v=ct[k];if(!v)return;if(k==='phone'){e.href='tel:'+v;e.textContent=ct.phoneView||v}else if(k==='email'){e.href='mailto:'+v;e.textContent=v}else if(k==='telegram'){e.href='https://t.me/'+v;e.target='_blank';e.rel='noopener noreferrer';e.textContent='Telegram: @'+v}else if(k==='instagram'){e.href='https://instagram.com/'+v;e.target='_blank';e.rel='noopener noreferrer';e.textContent='Instagram: @'+v}});
if(pv){var pb=document.createElement('div');pb.style.cssText='position:fixed;left:0;right:0;top:0;z-index:99;background:#A85A3B;color:#fff;font:500 14px Inter,sans-serif;padding:8px 16px;text-align:center';pb.innerHTML='Перегляд змін, ще не опубліковано · <a href="#" id="pvx" style="text-decoration:underline">вийти</a> · <a href="../admin/index.html" style="text-decoration:underline">до панелі</a>';document.body.appendChild(pb);document.getElementById('pvx').addEventListener('click',function(e){e.preventDefault();sessionStorage.removeItem('kpv');location.reload()})}
var hdr=$('#hdr'),nav=$('#nav'),bg=$('#burger');
function sc(){hdr.classList.toggle('on',window.scrollY>80)}
window.addEventListener('scroll',sc,{passive:true});sc();
function tog(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?bg.dataset.c:bg.dataset.o);$('#bp').setAttribute('d',o?'M5 5l14 14M19 5L5 19':'M4 7h16M4 12h16M4 17h16');document.body.style.overflow=o?'hidden':''}
bg.addEventListener('click',function(){tog(!nav.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){tog(false);bg.focus()}});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){tog(false)})});
var d=new Date(),today=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
['#q-in','#q-out','#f-in','#f-out'].forEach(function(s){var e=$(s);if(e)e.min=today});var qi_=$('#q-in'),qo_=$('#q-out');if(qi_&&qo_&&!qi_.value&&!qo_.value){qi_.value=addD(today,1);qo_.value=addD(today,3)}
/* дати: рахуємо в UTC, щоб переведення годинника не збивало кількість ночей */
function addD(s,n){var x=new Date(s+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
function nights(a,b){return a&&b?Math.round((new Date(b)-new Date(a))/864e5):0}
/* найбільша кількість ночей в одній заявці: змінюється в data.js (maxNights) або в панелі */
var MAXN=+D.maxNights>0?Math.floor(+D.maxNights):30;
/* яка помилка в датах: '' або текст для гостя */
function inErr(a){return !a?t(['Вкажіть дату заїзду','Enter a check-in date']):a<today?t(['Ця дата вже минула','This date is in the past']):''}
function outErr(a,b){if(!b)return t(['Вкажіть дату виїзду','Enter a check-out date']);if(a&&b<=a)return t(['Виїзд має бути після заїзду','Check-out must be after check-in']);
if(a&&nights(a,b)>MAXN)return t(['Онлайн можна забронювати до '+nts(MAXN,1)+'. Для довшого проживання зателефонуйте нам.','You can book up to '+nts(MAXN)+' online. For a longer stay, please call us.']);return ''}
/* календар виїзду сам не дає вибрати більше, ніж дозволено */
function lim(i,o){var a=i.value;if(a&&a>=today){o.min=addD(a,1);o.max=addD(a,MAXN)}else{o.min=addD(today,1);o.removeAttribute('max')}}
[['#q-in','#q-out'],['#f-in','#f-out']].forEach(function(p){var i=$(p[0]),o=$(p[1]);if(i&&o){i.addEventListener('change',function(){lim(i,o)});lim(i,o)}});
var EN=L==='en',N={terrace:['Тераса','Terrace'],glass:['Скло','Glass'],fireplace:['Камін','Fireplace']},
IMG={terrace:'room-terrace',glass:'room-glass',fireplace:'room-fireplace'},
SPEC={terrace:['38 м² · до 2 гостей','38 m² · up to 2 guests'],glass:['52 м² · до 2 гостей','52 m² · up to 2 guests'],fireplace:['75 м² · до 4 гостей','75 m² · up to 4 guests']},
SV={tub:['Гарячий чан','Hot tub'],breakfast:['Сніданок у номер','Breakfast in your room'],pet:['З улюбленцем','With a pet'],transfer:['Трансфер','Transfer']};
function t(a){return a[EN?1:0]}
function nts(n,gen){if(EN)return n+(n===1?' night':' nights');var m=n%10,c=n%100;if(gen)return n+' '+(m===1&&c!==11?'ночі':'ночей');return n+' '+(m===1&&c!==11?'ніч':(m>=2&&m<=4&&(c<12||c>14))?'ночі':'ночей')}
function gst(n){return n+' '+(EN?(n===1?'guest':'guests'):(n===1?'гість':n<5?'гості':'гостей'))}
/* зайняті дати: сайт читає їх з Таблиці (busyUrl у data.js). Якщо Таблиця не відповіла, заявку приймаємо, а наявність підтверджують телефоном */
var BUSY=null,CAPS={terrace:2,glass:2,fireplace:4};
function loadBusy(ms,cb){if(!D.busyUrl||!window.fetch){cb();return}var done=false,fin=function(){if(!done){done=true;cb()}},tm=setTimeout(fin,ms);
fetch(D.busyUrl,{cache:'no-store',credentials:'omit'}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.busy)BUSY=j.busy}).catch(function(){}).then(function(){clearTimeout(tm);fin()})}
function fullN(k,a,b){var o=[],m=(BUSY||{})[k]||{},c=(D.rooms||{})[k];if(c==null)return o;for(var d=a;d<b&&o.length<400;d=addD(d,1))if((m[d]||0)>=c)o.push(d);return o}
function freeR(a,b,g){return Object.keys(N).filter(function(k){return CAPS[k]>=g&&!fullN(k,a,b).length})}
function okD(a,b){return !!BUSY&&!inErr(a)&&!outErr(a,b)}
function names(l){return l.map(function(k){return EN?t(N[k]):'«'+t(N[k])+'»'}).join(', ')}
function dm(d){return d.slice(8)+'.'+d.slice(5,7)}
function noneT(){return t(['На ці дати вільних номерів немає. Спробуйте інші дати або зателефонуйте нам.','No rooms are free for these dates. Try other dates or call us.'])}
function busyT(k,a,b,g){var f=fullN(k,a,b),l=freeR(a,b,g),s=f.slice(0,4).map(dm).join(', ')+(f.length>4?'…':'');
return t(['Номери '+names([k])+' на ці дати зайняті (ночі: '+s+'). ',t(N[k])+' rooms are taken for these dates (nights: '+s+'). '])+(l.length?t(['Вільні: ','Available: '])+names(l)+'.':t(['Спробуйте інші дати або зателефонуйте нам.','Try other dates or call us.']))}
/* сніданок: ціна × гості × ранки; решта сервісів: один раз за бронювання */
function svSum(k,n,g){return sp(k)*(k==='breakfast'?n*g:1)}
function total(r,n,g,sv){return sv.reduce(function(x,k){return x+svSum(k,n,g)},pr(r)*n)}
var HOOK='https://script.google.com/macros/s/AKfycbzZ1E8ixcLOdkQ_F4By4D6rPsSW35e52bWS2v1tD1qnGxIkbss_I1-B02tc_1lGO7KL/exec',UK_=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
function utm(){var o={};try{var p=new URLSearchParams(location.search),has=UK_.some(function(k){return p.get(k)});if(has){var w={};UK_.forEach(function(k){w[k]=p.get(k)||''});sessionStorage.setItem('kutm',JSON.stringify(w))}var s2=JSON.parse(sessionStorage.getItem('kutm')||'null')||{};UK_.forEach(function(k){o[k]=s2[k]||''})}catch(e){UK_.forEach(function(k){o[k]=''})}return o}
utm();
function kev(n,p){try{if(window.kGAon)gtag('event',n,p||{})}catch(e){}}
function ksend(d){try{var u=utm(),n=new Date(),z=function(x){return x<10?'0'+x:x};d['Дата']=n.getFullYear()+'-'+z(n.getMonth()+1)+'-'+z(n.getDate())+' '+z(n.getHours())+':'+z(n.getMinutes())+':'+z(n.getSeconds());d['Мова']=L;d['Сторінка']=location.href.split('#')[0].split('?')[0];UK_.forEach(function(k){d[k]=u[k]});fetch(HOOK,{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify(d)}).catch(function(){})}catch(e){}}
function im(k,w){return '../assets/img/'+IMG[k]+'-'+(w>800?1200:w>480?800:480)+'.webp'}
function pr(k){var v=Number((D.prices||{})[k]||0),x=+(D.discount||{})[k]||0;return Math.round(v*(100-x)/100)}
function sp(k){return Number((D.services||{})[k]||0)}
$$('[data-pkg]').forEach(function(e){var p=e.dataset.pkg.split('|');e.textContent=fmt(total(p[0],2,+p[2]||2,p[1]?p[1].split(','):[]))});
var qk=$('#quick');if(qk)loadBusy(8000,function(){});if(qk)qk.addEventListener('submit',function(e){e.preventDefault();if($('#q-hp')&&$('#q-hp').value){location.href='booking.html';return}var a=$('#q-in').value,b=$('#q-out').value,er=a||b?(inErr(a)||outErr(a,b)):'',qe=$('#q-err');if(qe){qe.textContent=er;qe.hidden=!er}if(!er&&okD(a,b)&&!freeR(a,b,$('#q-g').selectedIndex+1).length){er=noneT();if(qe){qe.textContent=er;qe.hidden=false}}if(er){(inErr(a)?$('#q-in'):$('#q-out')).focus();return}var u=new URLSearchParams();if($('#q-in').value)u.set('in',$('#q-in').value);if($('#q-out').value)u.set('out',$('#q-out').value);u.set('g',$('#q-g').selectedIndex);if($('#q-in').value||$('#q-out').value)kev('quick_check',{guests:$('#q-g').selectedIndex+1});ksend({'Форма':'Швидка перевірка','Гості':$('#q-g').selectedIndex+1,'Заїзд':$('#q-in').value,'Виїзд':$('#q-out').value});location.href='booking.html?'+u});
var qz=$('#quiz');
if(qz){var A={};
qz.addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c)return;var g=c.parentNode;g.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});A[g.dataset.q]=c.dataset.v;qz.setAttribute('data-done',Object.keys(A).length);if(A[1]&&A[2]&&A[3])res()});
function res(){var s={terrace:0,glass:0,fireplace:0},w1={duo:{glass:2,terrace:1},solo:{terrace:2,glass:1},group:{fireplace:4}},w2={bath:{glass:3},fire:{fireplace:3},terrace:{terrace:3}};
[w1[A[1]],w2[A[2]]].forEach(function(o){for(var k in o)s[k]+=o[k]});
var r=Object.keys(s).sort(function(a,b){return s[b]-s[a]})[0],ex=A[3],sv=ex==='tub'?'tub':ex==='bk'?'breakfast':'',g={solo:1,duo:2,group:4}[A[1]],tot=total(r,2,Math.min(g,r==='fireplace'?4:2),sv?[sv]:[]),box=$('#qres');
box.innerHTML='<img src="'+im(r,600)+'" alt="" width="600" height="450"><div><p class="hint" style="margin:0">'+t(['Наш вибір для вас','Our pick for you'])+'</p><h3>'+t(N[r])+'</h3><p class="sm">'+t(SPEC[r])+'</p><p style="margin:10px 0 16px">'+t(['Орієнтовно за 2 ночі','About, for 2 nights'])+', '+gst(Math.min(g,r==='fireplace'?4:2))+': <b>'+fmt(tot)+' ₴</b></p><a class="btn" href="booking.html?room='+r+'&g='+(Math.min(g,r==='fireplace'?4:2)-1)+(sv?'&sv='+sv:'')+'">'+t(['Забронювати цей сценарій','Book this stay'])+'</a></div>';
box.hidden=false;box.scrollIntoView({behavior:'smooth',block:'nearest'})}}
var bf=$('#bf');
if(bf){var q=new URLSearchParams(location.search),rm=$('#f-room');
if(N[q.get('room')])rm.value=q.get('room');
if(q.get('in'))$('#f-in').value=q.get('in');if(q.get('out'))$('#f-out').value=q.get('out');
if(q.get('g'))$('#f-g').selectedIndex=+q.get('g')||0;
(q.get('sv')||'').split(',').forEach(function(k){var c=$('#sv-'+k);if(c)c.checked=true});
var CAP=CAPS,gs=$('#f-g'),GT=[].map.call(gs.options,function(o){return o.text}),lastMax=0;
function caps(){var m=CAP[rm.value]||4;if(m===lastMax)return;lastMax=m;var cur=gs.selectedIndex;gs.innerHTML='';GT.slice(0,m).forEach(function(x){var o=document.createElement('option');o.text=x;gs.add(o)});gs.selectedIndex=Math.min(cur<0?1:cur,m-1)}
function sum(){caps();var k=rm.value||'glass',a=$('#f-in').value,b=$('#f-out').value,n=nights(a,b),rows=[],tot=0,g=gs.selectedIndex+1,over=n>MAXN,nn=n>0?n:1,has=!!rm.value;
$('#rimg').src=im(k,900);$('#rname').textContent=has?t(N[k]):t(['Номер не обрано','Room not selected']);$('#rspec').textContent=has?t(SPEC[k]):t(['Оберіть номер у формі зліва','Choose a room in the form']);
if(has){tot+=pr(k)*nn;rows.push([t(N[k])+' × '+nts(nn),fmt(pr(k)*nn)+' ₴'])}
$$('[data-sv]').forEach(function(c){if(!c.checked)return;var key=c.dataset.sv,v=svSum(key,nn,g);tot+=v;rows.push([t(SV[key])+(key==='breakfast'?' × '+gst(g)+' × '+nn+' '+(EN?(nn===1?'morning':'mornings'):nts(nn).replace(/^\d+ /,'').replace('ніч','ранок').replace('ночі','ранки').replace('ночей','ранків')):''),fmt(v)+' ₴'])});
if(over)rows=[];
$('#sum').innerHTML=rows.map(function(r){return '<div class="sr"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'}).join('');
var box=['#stot','#ftot'].map($);
var h=over?'<span>'+outErr(a,b)+'</span>':has?'<span>'+(n>0?t(['Разом за ','Total for '])+nts(n):t(['За 1 ніч, оберіть дати','For 1 night, choose dates']))+'</span><b>'+fmt(tot)+' ₴</b>':'<span>'+t(['Оберіть номер, щоб побачити вартість','Choose a room to see the cost'])+'</span>';
box.forEach(function(e){if(e){e.innerHTML=h;e.classList.toggle('hintbox',!has||over);e.classList.toggle('over',over)}})}
var av=$('#avail');
/* показує, чи вільно, і повертає true, якщо обраний номер зайнято */
function avail(){var a=$('#f-in').value,b=$('#f-out').value,k=rm.value,g=gs.selectedIndex+1,on=okD(a,b),no=false,m='';
[].forEach.call(rm.options,function(o){if(!o.value)return;var x=on&&fullN(o.value,a,b).length>0;o.disabled=x;o.text=t(N[o.value])+(x?t([' (зайнято)',' (taken)']):'')});
if(on){if(k){no=fullN(k,a,b).length>0;m=no?busyT(k,a,b,g):t(['На ці дати є вільний номер '+names([k])+'.','A '+t(N[k])+' room is free for these dates.'])}
else{var l=freeR(a,b,g);no=!l.length;m=no?noneT():t(['Вільні на ці дати: ','Available for these dates: '])+names(l)+'.'}}
if(av){if(av.textContent!==m)av.textContent=m;av.hidden=!m;av.classList.toggle('no',no)}return no}
bf.addEventListener('input',sum);bf.addEventListener('change',sum);sum();
bf.addEventListener('input',avail);bf.addEventListener('change',avail);loadBusy(8000,avail);
function bad(el,v){el.classList.toggle('bad',v);el.setAttribute('aria-invalid',v);return v}
function vl(only){var r=$('#f-room'),i=$('#f-in'),o=$('#f-out'),n=$('#f-n'),tl=$('#f-t'),d=tl.value.replace(/\D/g,''),err=false;
[[i,inErr(i.value)],[o,outErr(i.value,o.value)]].forEach(function(p){if(p[1])p[0].parentNode.querySelector('.err').textContent=p[1]});
if(d.length===10&&d.charAt(0)==='0')d='38'+d;
[[r,!r.value],[i,inErr(i.value)],[o,outErr(i.value,o.value)],[n,n.value.trim().length<2],[tl,!/^380\d{9}$/.test(d)]].forEach(function(p){if(!only||p[0].classList.contains('bad'))err=bad(p[0],!!p[1])||err});return err}
bf.addEventListener('input',function(){vl(true)});bf.addEventListener('change',function(){vl(true)});
bf.addEventListener('submit',function(e){e.preventDefault();var err=vl(false);
if(err){var f=$('#bf .bad');if(f)f.focus();return}
if(bf.dataset.sent)return;bf.dataset.sent='1';if($('#f-hp')&&$('#f-hp').value){bf.style.display='none';var ok0=$('#ok');ok0.style.display='grid';return}
var sb=bf.querySelector('button[type=submit]'),sbT=sb.textContent;sb.disabled=true;sb.textContent=EN?'Sending...':'Надсилаємо...';
/* перед надсиланням ще раз питаємо Таблицю: номер могли щойно зайняти */
loadBusy(4000,function(){if(vl(false)||avail()){delete bf.dataset.sent;sb.disabled=false;sb.textContent=sbT;rm.focus();return}
var k=rm.value,a=$('#f-in').value,b=$('#f-out').value,nn=nights(a,b),tot=pr(k)*nn,sv=[],ph=$('#f-t').value.replace(/\D/g,'');
if(ph.length===10&&ph.charAt(0)==='0')ph='38'+ph;
$$('[data-sv]').forEach(function(c){if(!c.checked)return;var key=c.dataset.sv;tot+=svSum(key,nn,gs.selectedIndex+1);sv.push(SV[key][0])});
kev('generate_lead',{form_name:'booking',room:N[k][0],guests:gs.selectedIndex+1,nights:nn,value:tot,currency:'UAH'});ksend({'Форма':'Бронювання','Номер':N[k][0],'Гості':gs.selectedIndex+1,'Заїзд':a,'Виїзд':b,'Ночей':nn,'Сервіси':sv.join(', '),'Сума':tot,'Клієнт':$('#f-n').value.trim(),'Телефон':'+'+ph,'Коментар':$('#f-c').value.trim()});
setTimeout(function(){bf.style.display='none';var ok=$('#ok');ok.style.display='grid';ok.scrollIntoView({behavior:'smooth',block:'center'})},400)})})}
})();

/* cookie consent: GA і Meta Pixel працюють лише після згоди */
(function(){
var EN=document.documentElement.lang==='en',
TX=EN?{h:'Cookies on this site',p:'We use cookies for analytics and advertising only with your consent. Necessary storage works without it.',l:'Privacy policy',a:'Accept all',n:'Necessary only'}:{h:'Файли cookie на цьому сайті',p:'Ми використовуємо cookie для аналітики й реклами лише з вашої згоди. Необхідне сховище працює без неї.',l:'Політика конфіденційності',a:'Прийняти всі',n:'Лише необхідні'};
function get(){try{return localStorage.getItem('kconsent')||''}catch(e){return ''}}
function set(v){try{localStorage.setItem('kconsent',v)}catch(e){}}
function wipe(){try{var h=location.hostname.split('.'),ds=[''];for(var i=0;i<h.length-1;i++)ds.push(';domain=.'+h.slice(i).join('.'));document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(n))ds.forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d})})}catch(e){}}
function apply(v){
if(v==='granted'){if(window.kGA)kGA();if(window.fbq)fbq('consent','grant');else if(window.kPixel)kPixel();return}
window['ga-disable-G-6S5Y33PR3W']=true;
if(window.gtag)gtag('consent','update',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
if(window.fbq)fbq('consent','revoke');wipe()}
function show(){var b=document.getElementById('kcb');if(b){b.hidden=false;return}
b=document.createElement('div');b.id='kcb';b.className='kcb';b.setAttribute('role','dialog');b.setAttribute('aria-label',TX.h);
b.innerHTML='<p><b>'+TX.h+'</b><br>'+TX.p+' <a href="privacy.html">'+TX.l+'</a></p><div class="kb"><button type="button" class="btn line" data-k="denied">'+TX.n+'</button><button type="button" class="btn" data-k="granted">'+TX.a+'</button></div>';
document.body.appendChild(b);
b.addEventListener('click',function(e){var k=e.target.closest('[data-k]');if(!k)return;var v=k.getAttribute('data-k');set(v);apply(v);b.hidden=true})}
document.addEventListener('click',function(e){var a=e.target.closest('[data-cookie]');if(a){e.preventDefault();show()}});
if(!get())show();
})();

/* запам'ятовуємо мову, яку людина обрала вручну */
document.addEventListener('click',function(e){var l=e.target.closest('a.lang');if(l){try{localStorage.setItem('klang',l.getAttribute('hreflang')||'')}catch(x){}}});

/* GA4: події дій користувача (відправляються лише після згоди на cookie) */
(function(){
function ev(n,p){try{if(window.kGAon)gtag('event',n,p||{})}catch(e){}}
document.addEventListener('click',function(e){
var l=e.target.closest('a');if(!l)return;var h=l.getAttribute('href')||'';
if(l.classList.contains('lang')){ev('lang_switch',{to:l.getAttribute('hreflang')||''});return}
if(h.indexOf('tel:')===0){ev('click_phone');return}
if(h.indexOf('mailto:')===0){ev('click_email');return}
if(h.indexOf('t.me/')>-1){ev('click_telegram');return}
if(/booking\.html/.test(h)){var w=l.closest('#hdr')?'header':l.closest('.mbar')?'sticky_bar':l.closest('footer')?'footer':'page';ev('click_book',{place:w,label:(l.textContent||'').trim().slice(0,40)})}
});
var bf=document.getElementById('bf');
if(bf){var once=0;bf.addEventListener('focusin',function(){if(!once){once=1;ev('form_start',{form_name:'booking'})}})}
})();
