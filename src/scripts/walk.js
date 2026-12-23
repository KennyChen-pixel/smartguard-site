// 首頁行走動畫：頁面往下捲＝往前走；往上捲＝倒退，不觸發警報
import home from '../../content/home.json';
const T=home.walk;
const $=i=>document.getElementById(i),walk=$('walk'),stage=$('stage'),body=$('body'),beam=$('beam'),fl=$('fl'),fr=$('fr'),bath=$('bath'),top_=$('top'),tag=$('tag');
const obs=[...document.querySelectorAll('.ob')];
let lastD=0,back=false,H=0,foot=0,narrow=false,queued=false;
const layout=()=>{
  
  H=stage.offsetHeight;foot=H*.6;narrow=innerWidth<700;
  const k=narrow?.92:1.45;body.style.setProperty('scale',k);
  const wt=walk.getBoundingClientRect().top;
  obs.forEach(o=>{
    if(!('sill' in o.dataset)){const s=o.parentElement,t=s.querySelector('.tx'),z=narrow?.9:1.4;
      o.style.top=(t.offsetTop+t.offsetHeight+H*.2)+'px';o.style.marginLeft=(o.dataset.off*z-o.dataset.w/2)+'px';o.style.scale=z}
    o._s=('sill' in o.dataset?document.querySelector('.s3'):o.parentElement).querySelector('[data-st]');const r=o.getBoundingClientRect();o._t=r.top-wt;o._h=r.height;
  });
  draw();
};
// 一隻腳踩住地板時，另一隻往前跨
const step=(d,S,off)=>{const u=d/(2*S)+off,k=Math.floor(u),t=u-k,q=t<.5?0:(t-.5)*2,e=q*q*(3-2*q);return{y:(k+e-off)*2*S-d+S*.5*(off?1:1),up:Math.sin(q*Math.PI)}};
const draw=()=>{
  queued=false;
  const r=walk.getBoundingClientRect(),st=stage.getBoundingClientRect().top-r.top,d=st,toe=st+foot,z=narrow?.92:1.45;
  if(Math.abs(d-lastD)>1.5){back=d<lastD;lastD=d}
  let x=0,alert=false,lift=0,ty=0;
  for(const o of obs){
    const gap=o._t-toe,past=toe-112*z-(o._t+o._h),range=230*z*.8;
    const near=gap<range&&past<0;
    o.style.setProperty('--see','sill' in o.dataset?1:Math.min(1,Math.max(.13,1-(gap-range*.8)/(range*.9))));
    const hot=!back&&gap<range&&gap>-10;if(hot){alert=true;tag.textContent=o.dataset.n;ty=Math.max(gap,24)}
    {const m=hot?'w':gap<=-10?'ok':'';if(o._m!==m){o._m=m;o._s.className='st '+m;o._s.lastElementChild.textContent=m==='w'?T.alert+o.dataset.n:m?T.passed:T.scan}}
    if(o.dataset.dx){const a=Math.min(1,Math.max(0,1-(gap-24)/(range*.55))),b=Math.min(1,Math.max(0,1-past/90));const m=Math.min(a,past>0?b:1);x+=o.dataset.dx*z*m*m*(3-2*m)}
    else if(near&&gap<50)lift=.16;
  }
  const S=78*z,A=step(d,S,0),B=step(d,S,.5);
  const mv=(el,p,rot)=>el.style.transform=`translateY(${(p.y/z).toFixed(1)}px) rotate(${rot}deg) scale(${(1+p.up*(.07+lift)).toFixed(3)})`;
  mv(fl,A,-4);mv(fr,B,4);
  if(alert)tag.style.transform=`translate(-50%,${((ty-14)/z).toFixed(1)}px) translateY(-100%) scale(${(1/z).toFixed(2)})`;
  body.style.transform=`translateX(${x.toFixed(1)}px)`;
  beam.classList.toggle('w',alert);
  if(alert&&!stage.classList.contains('alert')&&navigator.userActivation?.hasBeenActive)navigator.vibrate?.(120);
  stage.classList.toggle('alert',alert);
  stage.classList.toggle('lit',toe>bath.offsetTop);
  top_.classList.toggle('lit',bath.getBoundingClientRect().top<68);top_.classList.toggle('dn',scrollY>30);
};
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});
addEventListener('resize',layout);document.fonts?.ready.then(layout);addEventListener('load',layout);
addEventListener('sg:text',layout);
layout();
