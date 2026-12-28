{
// Corrente de moto que percorre a página. Ela passa pela coroa da abertura, desce pela margem e
// atravessa de um lado para o outro na divisa das seções. Rolar a página faz a corrente rodar.
const NS='http://www.w3.org/2000/svg',svg=document.getElementById('corrente'),pagina=document.getElementById('pagina');
const coroa=document.querySelector('.coroa'),inicio=document.getElementById('inicio');
const parado=matchMedia('(prefers-reduced-motion:reduce)');
const el=(n,a,pai=svg)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return pai.appendChild(e)};
let passo,rodas=[],trechos=[],andado=0;

// Contorno de uma engrenagem de n dentes; o vão do ângulo 0 é onde encaixa um pino.
const engrenagem=(n,r)=>{
  let d='';const q=n*12;
  for(let i=0;i<q;i++){const a=i/q*2*Math.PI,s=Math.sin(n*a/2)**2,R=r-passo*.36+passo*.8*Math.min(1,s*1.25);d+=(i?'L':'M')+(R*Math.cos(a)).toFixed(1)+' '+(R*Math.sin(a)).toFixed(1)}
  return d+'Z';
};
const furo=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const raioDe=n=>n*passo/(2*Math.PI);

const montar=()=>{
  const L=pagina.clientWidth,A=pagina.offsetHeight,cel=L<=860,topo=pagina.getBoundingClientRect().top;
  passo=cel?12:22;svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${L} ${A}`);rodas=[];
  const w=inicio.querySelector('.w'),g=getComputedStyle(w),b=w.getBoundingClientRect(),m=parseFloat(g.paddingLeft);
  const xe=b.left+m*.42,xd=b.right-m*.42;
  const c=coroa.getBoundingClientRect(),cx=c.left+c.width/2,cy=c.top-topo+c.height/2;
  const n=Math.round(2*Math.PI*Math.min(c.width*.5,c.height*.5-passo,cel?190:300)/passo),R=raioDe(n);
  const np=cel?11:13,r=raioDe(np);
  // Caminho: "s" é a distância percorrida desde o começo, para casar os pinos com os dentes.
  // Ele é dividido em trechos para redesenhar só os que estão na tela.
  let s=0,x=L+60,y=cy-R;trechos=[];
  const novoTrecho=()=>trechos.push({d:`M${x} ${y}`,s0:s,y0:y,y1:y});
  const passar=(X,Y,cmd)=>{const k=trechos.at(-1);k.d+=cmd;k.y0=Math.min(k.y0,Y);k.y1=Math.max(k.y1,Y);x=X;y=Y};
  novoTrecho();
  const reta=(X,Y)=>{s+=Math.hypot(X-x,Y-y);passar(X,Y,`L${X} ${Y}`)};
  const curva=(X,Y,px,py,raio,a0,volta,dir,dentes,tipo,cor)=>{rodas.push({px,py,raio,a0,dir,dentes,s0:s,tipo,cor});s+=raio*volta;passar(X,Y,`A${raio} ${raio} 0 0 ${dir>0?1:0} ${X} ${Y}`)};
  reta(cx,cy-R);
  curva(cx,cy+R,cx,cy,R,-Math.PI/2,Math.PI,-1,n,'coroa','#8fd33e');
  // Da coroa até a margem direita, e dali para baixo.
  reta(xd-r,cy+R);
  curva(xd,cy+R+r,xd-r,cy+R+r,r,-Math.PI/2,Math.PI/2,1,np,'pinhao','#8fd33e');
  let direita=true;
  const cor=e=>e.classList.contains('verde')||e.classList.contains('claro')?'#0e0e10':'#8fd33e';
  const secoes=['servicos','oficina','empresas','contato','loja'].map(i=>document.getElementById(i));secoes.push(document.querySelector('footer'));
  secoes.slice(1).forEach((sec,i)=>{
    const Y=Math.round(sec.getBoundingClientRect().top-topo),acima=cor(secoes[i]),fim=i===secoes.length-2;
    novoTrecho();
    if(direita){
      reta(xd,Y-r);curva(xd-r,Y,xd-r,Y-r,r,0,Math.PI/2,1,np,'pinhao',acima);
      if(fim)return reta(-60,Y);
      reta(xe+r,Y);curva(xe,Y+r,xe+r,Y+r,r,-Math.PI/2,Math.PI/2,-1,np,'pinhao',cor(sec));
    }else{
      reta(xe,Y-r);curva(xe+r,Y,xe+r,Y-r,r,Math.PI,Math.PI/2,-1,np,'pinhao',acima);
      if(fim)return reta(L+60,Y);
      reta(xd-r,Y);curva(xd,Y+r,xd-r,Y+r,r,-Math.PI/2,Math.PI/2,1,np,'pinhao',cor(sec));
    }
    direita=!direita;
  });
  // Rodas primeiro, corrente por cima.
  rodas.forEach(o=>{
    const g1=el('g',{transform:`translate(${o.px} ${o.py})`});o.g=el('g',{},g1);
    let f=engrenagem(o.dentes,o.raio);
    if(o.tipo==='coroa'){
      f+=furo(0,0,o.raio*.8);
      for(let i=0;i<24;i++){const a=(i+.5)/24*2*Math.PI;f+=furo(o.raio*.875*Math.cos(a),o.raio*.875*Math.sin(a),o.raio*.032)}
    }else{
      f+=furo(0,0,o.raio*.2);
      for(let i=0;i<5;i++){const a=i/5*2*Math.PI;f+=furo(o.raio*.5*Math.cos(a),o.raio*.5*Math.sin(a),o.raio*.13)}
    }
    el('path',{d:f,fill:o.cor,'fill-rule':'evenodd'},o.g);
  });
  const P=passo;
  trechos.forEach(k=>{const linha=(cor,larg,traco,desl)=>({e:el('path',{d:k.d,fill:'none',stroke:cor,'stroke-width':larg,'stroke-linecap':'round','stroke-dasharray':traco}),desl});
  k.camadas=[
    linha('#55555c',P*.6,`${P} ${P}`,0),
    linha('#a3a3ab',P*.72,`${P} ${P}`,P),
    linha('#8fd33e',P*.72,`${P} ${P*47}`,P),
    linha('#1c1c1f',P*.36,`0 ${P}`,0),
    linha('#dcdce0',P*.15,`0 ${P}`,0)
  ]});
  desenhar(true);
};
const desenhar=tudo=>{
  const de=scrollY-pagina.offsetTop-80,ate=de+innerHeight+160,visivel=(a,b)=>tudo||b>de&&a<ate;
  trechos.forEach(k=>visivel(k.y0,k.y1)&&k.camadas.forEach(c=>c.e.setAttribute('stroke-dashoffset',k.s0-andado-c.desl)));
  rodas.forEach(o=>visivel(o.py-o.raio,o.py+o.raio)&&o.g.setAttribute('transform',`rotate(${(o.a0+o.dir*(andado-o.s0)/o.raio)*180/Math.PI})`));
};
// Na abertura a corrente fica parada por um instante e depois pega embalo. Fora da abertura só anda com a rolagem.
let ultimo=0,rolado=scrollY,inicioT=0,naTela=true,pedido=0;
const quadro=t=>{
  pedido=0;if(!inicioT)inicioT=t;
  const dt=Math.min(50,t-(ultimo||t))/1000,y=scrollY;ultimo=t;
  const embalo=Math.min(1,Math.max(0,(t-inicioT-1000)/1200));
  const antes=andado;andado+=(y-rolado)*.8+(naTela?46*embalo*embalo*dt:0);rolado=y;
  if(antes!==andado)desenhar();
  if(naTela)pedir();else ultimo=0;
};
const pedir=()=>{if(!pedido&&!parado.matches)pedido=requestAnimationFrame(quadro)};
addEventListener('scroll',pedir,{passive:true});
new IntersectionObserver(l=>{naTela=l[0].isIntersecting;pedir()}).observe(inicio);
new ResizeObserver(montar).observe(pagina);
document.fonts?.ready.then(montar);
montar();pedir();
}
