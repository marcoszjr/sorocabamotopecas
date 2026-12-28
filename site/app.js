// Sorocaba Moto Peças v14 · 2026-12-28
{
// Dados da loja: número do WhatsApp (55 + DDD) e horário de cada dia (1 = segunda, 6 = sábado; 7.5 = 7h30).
// O endereço e os horários escritos na página ficam em index.html.
const ZAP='5515974065401';
const HORAS={1:[8,18],2:[8,18],3:[8,18],4:[8,18],5:[8,18],6:[7.5,12]};
const $=i=>document.getElementById(i),v=i=>$(i).value.trim();
const link=t=>'https://wa.me/'+ZAP+'?text='+encodeURIComponent(t);
const OI='Oi, tudo bem? Achei vocês pelo site. ';
// A mensagem só cita o que foi preenchido, então nunca sai com campo vazio.
const mensagem=()=>{
  const modelo=v('modelo'),ano=v('ano'),peca=v('peca').replace(/[.\s]+$/,'');
  const moto=modelo||ano?[modelo||'moto',ano].filter(Boolean).join(' '):'';
  if(moto&&peca)return OI+'Tenho uma '+moto+' e preciso de '+peca+'. Podem me passar o valor?';
  if(moto)return OI+'Tenho uma '+moto+' e preciso de ajuda com ela. Podem me atender?';
  if(peca)return OI+'Preciso de '+peca+' para a minha moto. Podem me passar o valor?';
  return OI+'Preciso de ajuda com a minha moto. Podem me atender?';
};
const icone='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.500 19z"/></svg>';
document.querySelectorAll('a.b[data-zap],#enviar').forEach(a=>a.insertAdjacentHTML('afterbegin',icone));
// Mensagem de cada botão, pelo valor de data-zap. Sem valor, vale a padrão.
const ZAPS={corporativo:'Quero saber sobre o atendimento para empresas e seguradoras. Com quem eu falo?',oficina:'Quero levar minha moto na oficina. Quando posso levar?'};
const draw=()=>{
  document.querySelectorAll('[data-zap]').forEach(a=>{a.target='_blank';a.rel='noopener';a.href=link(OI+(ZAPS[a.dataset.zap]||'Preciso de ajuda com a minha moto. Podem me atender?'))});
  $('enviar').href=link(mensagem());
};
$('f').addEventListener('input',draw);
$('f').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();$('enviar').click()}});
const status=()=>{
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h=+p.hour+p.minute/60,x=HORAS[d];
  const hora=n=>Math.floor(n)+'h'+(n%1?'30':''),prox=HORAS[(d+1)%7];
  $('status').textContent=x&&h>=x[0]&&h<x[1]?'Horário de atendimento: hoje até as '+hora(x[1]):x&&h<x[0]?'Abrimos hoje às '+hora(x[0]):prox?'Fechado agora. Abrimos amanhã às '+hora(prox[0]):'Fechado agora. Abrimos segunda às '+hora(HORAS[1][0]);
};
// Menu do celular e do tablet: abre no botão e fecha ao escolher, ao tocar fora ou com Esc.
const menu=$('menu'),nav=$('nav');
const abrir=a=>{menu.setAttribute('aria-expanded',a);nav.classList.toggle('aberto',a)};
menu.addEventListener('click',()=>abrir(!nav.classList.contains('aberto')));
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('nav a'))abrir(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('aberto')){abrir(false);menu.focus()}});
// Cada seção ganha a classe "visto" quando aparece na tela, e o CSS faz a animação.
if('IntersectionObserver' in window){
  document.documentElement.classList.add('anima');
  const olho=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visto');olho.unobserve(x.target)}}),{rootMargin:'0px 0px -15% 0px'});
  document.querySelectorAll('.s').forEach(x=>olho.observe(x));
}
// O menu marca a seção que está na tela.
const itens=[...nav.querySelectorAll('a')],partes=itens.map(a=>$(a.hash.slice(1)));
const marcar=()=>{
  const fim=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
  let i=partes.findLastIndex(x=>x.getBoundingClientRect().top<innerHeight*.4);if(fim)i=partes.length-1;
  itens.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
};
addEventListener('scroll',marcar,{passive:true});marcar();
status();setInterval(status,60000);
draw();
}
