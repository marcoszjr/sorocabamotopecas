// Sorocaba Moto Peças v7 · 2026-12-28
{
// Dados da loja: número do WhatsApp (55 + DDD) e horário de cada dia (1 = segunda, 6 = sábado; 7.5 = 7h30).
// O endereço e os horários escritos na página ficam em index.html.
const ZAP='5515974065401';
const HORAS={1:[8,18],2:[8,18],3:[8,18],4:[8,18],5:[8,18],6:[7.5,12]};
const $=i=>document.getElementById(i),v=i=>$(i).value.trim();
const link=t=>'https://wa.me/'+ZAP+'?text='+encodeURIComponent(t);
// A mensagem só cita o que foi preenchido, então nunca sai com campo vazio.
const mensagem=()=>{
  const moto=[v('modelo'),v('ano')].filter(Boolean).join(' '),peca=v('peca').replace(/[.\s]+$/,'');
  const uma=v('modelo')?'uma '+moto:'ano '+moto;
  if(moto&&peca)return 'Olá! Vim pelo site. Minha moto é '+uma+' e preciso de: '+peca+'.';
  if(moto)return 'Olá! Vim pelo site. Minha moto é '+uma+' e quero falar com a loja.';
  if(peca)return 'Olá! Vim pelo site. Preciso de: '+peca+'.';
  return 'Olá! Vim pelo site e quero falar com a loja.';
};
const icone='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.500 19z"/></svg>';
document.querySelectorAll('a.b[data-zap],#enviar').forEach(a=>a.insertAdjacentHTML('afterbegin',icone));
const draw=()=>{
  document.querySelectorAll('[data-zap]').forEach(a=>{a.target='_blank';a.rel='noopener';a.href=link(a.dataset.zap==='corporativo'?'Olá! Vim pelo site e quero falar sobre atendimento corporativo.':'Olá! Vim pelo site e quero falar com a loja.')});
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
status();setInterval(status,60000);
draw();
}
