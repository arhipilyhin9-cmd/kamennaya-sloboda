(()=>{'use strict';
const rub=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₽';
function calc(c,s){const k=c.stones.find(x=>x.id===s.k),p=c.portraits.find(x=>x.id===s.p),add=p.p+(s.l?c.lamp:0),rows=[];
 rows.push([(k.chto||'Памятник')+' из '+k.iz+(k.razm||''),k.p?(k.ot?'от ':'')+rub(k.p):'цена по размеру']);
 if(p.p)rows.push([p.id==='stk'?'Портрет, накладка из стекла':'Портрет '+p.n[0].toLowerCase()+p.n.slice(1),'от '+rub(p.p)]);
 if(s.l)rows.push(['Лампада или ваза','от '+rub(c.lamp)]);
 const ot=!!(k.ot||add);
 return{rows,known:!!k.p,sum:k.p+add,text:k.p?(ot?'от ':'')+rub(k.p+add):add?'от '+rub(add)+' без камня':'Назовём по размеру',label:k.p?rows.length>1?'Вместе':'Цена '+(k.chego||'памятника'):add?'Цену камня назовём по размеру':'Цена зависит от размера и оформления'}}

const D={"stones":[{"id":"gab","n":"Чёрный габбро","iz":"чёрного габбро","p":47850,"ot":true,"r":"товар группы ВК, без размера и состава, поэтому от"},{"id":"kor","n":"Дымовский","iz":"Дымовского гранита","p":0,"r":"коричневый с рыжим зерном"},{"id":"ser","n":"Серый","iz":"серого гранита","p":13700,"ot":true,"chto":"Стела","chego":"стелы","razm":", 80 на 45 на 7 см","r":"стела 80 на 45 на 7 см"},{"id":"kra","n":"Красный","iz":"красного гранита","p":0,"r":"ровный мелкий рисунок"},{"id":"zel","n":"Зелёный","iz":"зелёного камня","p":0,"r":"со светлой жилой"},{"id":"sve","n":"Светлый","iz":"светлого гранита","p":0,"r":"с тёмным зерном"}],"portraits":[{"id":"no","n":"Без портрета","p":0},{"id":"ker","n":"На керамограните","p":4500},{"id":"alu","n":"На алюминии","p":3600},{"id":"stk","n":"Накладка из стекла","p":6500}],"lamp":8500,"vk":"https://vk.me/club224748038","max":"https://max.ru/u/f9LHodD0cOI9i1RNWz3UOEjEpuXim_u_tRA78SvSdqB44Lhf1lwxS7nTZqE","tg":"+79000440766","phone":"+79000440766","phoneText":"+7 900 044-07-66"},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];document.documentElement.classList.remove('nojs');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,st={k:'gab',p:'no',l:false},plain=t=>t.replace(/\u00a0/g,' ');
/* картинка меняется, когда новая уже загружена */
const pics={hi:{s:k=>`img/h-${k}-1600.webp 1600w, img/h-${k}-2560.webp 2560w`,m:k=>`img/hm-${k}-780.webp 780w, img/hm-${k}-1170.webp 1170w`},ci:{s:k=>`img/pl-${k}-560.webp 560w, img/pl-${k}-770.webp 770w`}};let ver=0,vybral=()=>{};
function pic(id,k){const im=$('#'+id),so=im.parentElement.tagName==='PICTURE'?$('source',im.parentElement):null,mob=so&&matchMedia('(max-width:1000px)').matches,set=mob?pics[id].m(k):pics[id].s(k),n=new Image(),v=ver,kam=D.stones.find(x=>x.id===k),alt=id==='hi'?'Памятник из '+kam.iz+', у стены из плитняка':(k==='ser'?'Стелы из ':'Плита из ')+kam.iz;
 n.sizes=id==='hi'&&mob?'100vw':im.sizes;n.srcset=set;const put=()=>{if(v!==ver)return;const old=calm?null:im.cloneNode();if(so){so.srcset=pics[id].m(k)}im.srcset=pics[id].s(k);im.src=pics[id].s(k).split(' ')[0];im.alt=alt;if(id==='ci')$('#cic').textContent=kam.n+(k==='ser'?', готовые стелы':', плита у нас во дворе');
  if(old){old.removeAttribute('id');old.alt='';old.setAttribute('aria-hidden','true');if(mob)old.srcset=n.dataset.b||old.srcset;old.src=cur[id]||old.src;old.removeAttribute('srcset');old.style.zIndex=1;(so?im.parentElement:im).after(old);old.getBoundingClientRect();requestAnimationFrame(()=>requestAnimationFrame(()=>{old.style.opacity=0}));setTimeout(()=>old.remove(),700)}cur[id]=n.currentSrc};
 (n.decode?n.decode():Promise.resolve()).then(put,put)}
const cur={};['hi','ci'].forEach(i=>{const e=$('#'+i),f=()=>{cur[i]=e.currentSrc};e.complete?f():e.addEventListener('load',f,{once:true})});
function draw(ch){const r=calc(D,st),s=D.stones.find(x=>x.id===st.k);if(ch==='k'){ver++;pic('hi',st.k);pic('ci',st.k)}
 $$('[data-k]').forEach(b=>{const on=b.dataset.k===st.k;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});$$('[data-p]').forEach(b=>{const on=b.dataset.p===st.p;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});
 $('#kn').textContent=s.n;$('#kp').textContent=s.p?(s.chto||'Памятник').toLowerCase()+' '+(s.ot?'от ':'')+rub(s.p):'цена по размеру';
 $('#rows').replaceChildren(...r.rows.map(x=>{const l=document.createElement('li');x.forEach(t=>{const e=document.createElement('span');e.textContent=t;l.append(e)});return l}));$('#sum').textContent=r.text;$('#suml').textContent=r.label}
$$('[role=radiogroup]').forEach(g=>{const b=$$('[role=radio]',g),set=e=>{if(e.dataset.k){st.k=e.dataset.k;draw('k')}else{st.p=e.dataset.p;draw()}vybral()};
 g.addEventListener('click',e=>{const t=e.target.closest('[role=radio]');if(t)set(t)});
 g.addEventListener('keydown',e=>{const i=b.indexOf(document.activeElement),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d||i<0)return;e.preventDefault();const n=b[(i+d+b.length)%b.length];set(n);n.focus()})});
$('#lamp').addEventListener('change',e=>{st.l=e.target.checked;draw();vybral()});
/* браузер при возврате на страницу сам ставит старую галочку, а расчёт начинается заново */
addEventListener('pageshow',()=>{$('#lamp').checked=st.l});
/* соседние камни подтягиваем заранее, когда страница уже показана */
addEventListener('load',()=>setTimeout(()=>{if(navigator.connection&&navigator.connection.saveData)return;const mob=matchMedia('(max-width:1000px)').matches;D.stones.slice(1).forEach((s,i)=>setTimeout(()=>{const n=new Image();n.sizes=mob?'100vw':'1700px';n.srcset=mob?pics.hi.m(s.id):pics.hi.s(s.id)},i*350))},1800));
/* окна */
const open=d=>{d.showModal();document.documentElement.style.overflow='hidden'};$$('dialog').forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow=''});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>open($('#'+b.dataset.open))));$$('.menu nav a').forEach(a=>a.addEventListener('click',()=>$('#menu').close()));
/* заявка */
const T={kamen:'Хочу посмотреть камень и получить консультацию.',portret:'Интересует портрет: на алюминии, керамограните или стеклянная накладка.',kompleks:'Интересует мемориальный комплекс.',zima:'Хочу заказать памятник сейчас, а поставить весной.',steklo:'Интересует стекло: памятник, крест или накладка.',metall:'Интересует декор из металла: латунь, бронза, медь или нержавейка.',uhod:'Интересует уход, ограда или плитка на участке.',sibir:'Интересует памятник из сибирского гранита, стела и тумба 140 на 70 см, 39 800 ₽.',far:'Хочу узнать про памятник.'},ask=$('#ask'),f=$('#askf');let kind='far';
const text=()=>{const r=calc(D,st),who=f.who.value.trim(),tel=f.tel.value.trim(),a=['Здравствуйте! Пишу с сайта "Каменной Слободы".'];
 if(kind==='calc'){a.push('Считаю памятник:');r.rows.forEach(x=>a.push(x[0]+': '+x[1]));if(r.rows.length>(r.known?1:2))a.push('Вместе: '+r.text);if(!r.known)a.push('Цену камня прошу назвать')}else a.push(T[kind]);
 if(who)a.push('Меня зовут '+who);if(tel)a.push('Телефон: '+tel);return plain(a.join('\n'))};
const show=()=>{$('#msg').textContent=text()};f.addEventListener('input',show);f.addEventListener('submit',e=>e.preventDefault());















const IMYA = { max: 'MAX', vk: 'ВК', tg: 'Telegram', wa: 'WhatsApp' };
const cifry = s => { let d = String(s).replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d.length === 10 ? '7' + d : d; };
const nomer = s => /^[\s+()\d-]{10,}$/.test(String(s));
const krasivo = s => cifry(s).replace(/^7(\d{3})(\d{3})(\d\d)(\d\d)$/, '+7 $1 $2-$3-$4');


function adres(kanal, kuda, tekst = '') {
  const t = encodeURIComponent(tekst.slice(0, 3500));
  if (kanal === 'tg') { const a = nomer(kuda) ? '+' + cifry(kuda) : String(kuda).replace(/^.*t\.me\//, '').replace(/^@/, '').replace(/\?.*$/, ''); return { href: `https://t.me/${a}?text=${t}`, stekstom: true }; }
  if (kanal === 'wa') return { href: `https://wa.me/${cifry(kuda)}?text=${t}`, stekstom: true };
  if (kanal === 'max' && nomer(kuda)) return null;          // ссылки на MAX по номеру не бывает
  return { href: /^https?:/.test(kuda) ? kuda : (kanal === 'vk' ? 'https://vk.me/' : 'https://max.ru/') + kuda, stekstom: false };
}


function kopirovat(tekst, ryadom = document.body) {

  const dom = ryadom.closest('dialog[open],[aria-modal="true"]') || document.body, bylo = document.activeElement, p = document.createElement('textarea');
  p.value = tekst; p.readOnly = true; p.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px';
  dom.append(p); p.focus({ preventScroll: true }); p.select(); p.setSelectionRange(0, tekst.length);
  let ok = false; try { ok = document.execCommand('copy'); } catch {}
  p.remove(); if (bylo && bylo.focus) bylo.focus({ preventScroll: true });
  return ok;
}

function otpravka({ kuda, tekst, kanaly, poryadok = ['max', 'vk', 'tg', 'wa'], slovo = 'Отправить', proverit = null, poslano = null }) {
  const koren = typeof kuda === 'string' ? document.querySelector(kuda) : kuda;
  const est = poryadok.filter(k => kanaly[k]), T = () => typeof tekst === 'function' ? tekst() : tekst;
  koren.classList.add('otpr');
  koren.innerHTML = '<div class="otpr-r"></div><p class="otpr-s" role="status"></p><textarea class="otpr-t" readonly hidden aria-label="Текст заявки"></textarea>';
  const [ryad, slova, pole] = ['.otpr-r', '.otpr-s', '.otpr-t'].map(s => koren.querySelector(s));
  const podskazka = k => adres(k, kanaly[k])?.stekstom ? '' : 'Текст заявки скопируется сам, в чате останется вставить.';
  let ruchnoy = false;

  const nazhal = (k, a) => e => {
    if (proverit && proverit() === false) { e.preventDefault(); return; }
    const t = T(), x = adres(k, kanaly[k], t);
    if (x) a.href = x.href;                                 // текст берём на момент нажатия
    if (ruchnoy && x) return;                               // текст уже выделен, просто открываем чат
    const ok = kopirovat(t, koren);
    pole.hidden = true;
    if (x && (ok || x.stekstom)) {
      slova.textContent = x.stekstom ? `Открываем ${IMYA[k]} с готовым текстом.` + (ok ? ' Текст ещё и скопирован.' : '') : 'Заявка скопирована. В чате нажмите на поле сообщения и вставьте.';
      if (poslano) poslano(k, t);
      return;                                               // дальше срабатывает сама ссылка, её не блокирует ни один браузер
    }
    e.preventDefault();
    if (!ok) { pole.value = t; pole.hidden = false; pole.focus({ preventScroll: true }); pole.select(); }
    if (x) { ruchnoy = true; a.textContent = `Открыть ${IMYA[k]}`; slova.textContent = 'Скопируйте текст ниже и вставьте его в чат.'; }
    else { slova.textContent = (ok ? 'Заявка скопирована. ' : 'Скопируйте текст ниже. ') + `Номер для MAX: ${krasivo(kanaly[k])}. В MAX: Контакты, плюс, найти по номеру.`; if (ok && poslano) poslano(k, t); }
  };

  est.forEach((k, i) => {
    const x = adres(k, kanaly[k]), a = document.createElement(x ? 'a' : 'button');
    if (x) { a.href = x.href; a.target = '_blank'; a.rel = 'noopener'; } else a.type = 'button';
    a.className = i ? 'otpr-d' : 'otpr-g'; a.dataset.kanal = k; a.textContent = i ? IMYA[k] : `${slovo} в ${IMYA[k]}`;
    if (i) a.setAttribute('aria-label', `${slovo} в ${IMYA[k]}`);
    a.addEventListener('click', nazhal(k, a)); ryad.append(a);
  });
  if (kanaly.tel) { const a = document.createElement('a'); a.className = est.length ? 'otpr-d' : 'otpr-g'; a.dataset.kanal = 'tel'; a.href = 'tel:+' + cifry(kanaly.tel); a.textContent = est.length ? 'Позвонить' : 'Позвонить ' + krasivo(kanaly.tel); ryad.append(a); }
  slova.textContent = est.length ? podskazka(est[0]) : '';
  return { el: koren, obnovit() { ruchnoy = false; pole.hidden = true; const g = koren.querySelector('.otpr-g'); if (est.length) { g.textContent = `${slovo} в ${IMYA[est[0]]}`; slova.textContent = podskazka(est[0]); } } };
}

const o=otpravka({kuda:'#otpr',tekst:text,poryadok:['vk','max','tg'],kanaly:{vk:D.vk,max:D.max,tg:D.tg,tel:D.phone}});
const zayavka=k=>{kind=k;show();o.obnovit();const t=$('#otpr [data-kanal=tel]');if(t)t.textContent='Позвонить '+D.phoneText;open(ask)};
$$('[data-order]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if($('#menu').open)$('#menu').close();zayavka(a.dataset.order)}));
/* строка снизу на телефоне: что читают или что выбрали, и кнопка */



















function stroka({ knopka = 'Записаться', kuda = '#zayavka', nazhal = null, shirina = 900, koren = document.body } = {}) {
  const razdely = [...document.querySelectorAll('[data-zapis]')].filter(e => e.dataset.zapis);
  const pervaya = document.querySelector('[data-zapis-pervaya]');
  const pryatki = [...document.querySelectorAll('[data-zapis-knopka],[data-zapis-forma]'), ...(pervaya ? [pervaya] : [])];
  const el = document.createElement('div');
  el.className = 'stroka'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', 'Ваша запись'); el.inert = true;
  el.innerHTML = '<p class="stroka-t"><b class="stroka-c"></b><span class="stroka-n"></span></p><a class="stroka-k"></a>';
  const [cena, imya, k] = ['.stroka-c', '.stroka-n', '.stroka-k'].map(s => el.querySelector(s));
  k.textContent = knopka; k.href = kuda;
  k.addEventListener('click', e => { if (nazhal) { e.preventDefault(); nazhal(tek()); } });
  koren.append(el);

  let vybor = null, chitayut = null, vidno = new Set(), pechatayut = false, ryad = false;
  const tek = () => vybor || chitayut;
  const iz = s => ({ nazvanie: s.dataset.zapis, cena: s.dataset.cena || '', kogda: s.dataset.kogda || '' });

  function pokaz() {
    ryad = false;

    if (!vybor && razdely.length) {
      const y = innerHeight * .45;
      const s = razdely.find(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
      if (s) chitayut = iz(s); else if (!chitayut) chitayut = iz(razdely[0]);
    }
    const t = tek() || { nazvanie: '', cena: '', kogda: '' };
    const sverhu = t.cena || t.nazvanie, snizu = [t.cena ? t.nazvanie : '', t.kogda].filter(Boolean).join(', ').replace(/(\s)(в|на|к|с|до) (?=\d)/g, '$1$2\u00a0');
    if (cena.textContent !== sverhu) cena.textContent = sverhu;
    if (imya.textContent !== snizu) imya.textContent = snizu;
    k.setAttribute('aria-label', [knopka, t.nazvanie, t.kogda, t.cena].filter(Boolean).join(', '));

    const rano = pervaya ? pervaya.getBoundingClientRect().bottom > 0 : scrollY < innerHeight * .6;
    const okno = !!document.querySelector('dialog[open],[aria-modal="true"]:not([hidden]):not([inert])');
    const da = innerWidth <= shirina && !rano && !vidno.size && !pechatayut && !okno;
    if (el.classList.contains('est') !== da) { el.classList.toggle('est', da); el.inert = !da; }
  }
  const skoro = () => { if (!ryad) { ryad = true; requestAnimationFrame(pokaz); } };

  const io = new IntersectionObserver(L => { for (const x of L) { const nado = x.target.matches('[data-zapis-forma]') ? x.isIntersecting : x.intersectionRatio >= .5; nado ? vidno.add(x.target) : vidno.delete(x.target); } skoro(); }, { threshold: [0, .5, 1] });
  pryatki.forEach(e => io.observe(e));
  const pole = e => e.target.matches?.('input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,select');
  const F = [['focusin', e => { if (pole(e)) { pechatayut = true; skoro(); } }], ['focusout', e => { if (pole(e)) { pechatayut = false; skoro(); } }]];
  F.forEach(([n, f]) => document.addEventListener(n, f));
  addEventListener('scroll', skoro, { passive: true }); addEventListener('resize', skoro);
  const mo = new MutationObserver(skoro); mo.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['open', 'hidden', 'aria-modal', 'inert'] });

  const ro = new ResizeObserver(() => { koren.style.setProperty('--stroka-h', innerWidth <= shirina ? el.offsetHeight + 'px' : '0px'); }); ro.observe(el);
  pokaz();
  return {
    el,
    vybrat(v) { vybor = { nazvanie: '', cena: '', kogda: '', ...v }; skoro(); },
    sbros() { vybor = null; skoro(); },
    obnovit: skoro,
    ubrat() { io.disconnect(); mo.disconnect(); ro.disconnect(); F.forEach(([n, f]) => document.removeEventListener(n, f)); removeEventListener('scroll', skoro); removeEventListener('resize', skoro); el.remove(); koren.style.removeProperty('--stroka-h'); },
  };
}

let svoy=false;const s=stroka({knopka:'Написать',kuda:D.vk,nazhal:()=>{const y=innerHeight*.45,r=$$('[data-zapis]').find(x=>{const b=x.getBoundingClientRect();return b.top<=y&&b.bottom>y}),v=r?r.dataset.vid:'far';zayavka(svoy?'calc':v)}});vybral=()=>{svoy=true;const r=calc(D,st);s.vybrat({nazvanie:r.rows[0][0],cena:r.text})};
draw()})();
