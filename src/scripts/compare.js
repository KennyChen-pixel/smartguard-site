// 技術頁：兩種方式的提醒時機
const $=i=>document.getElementById(i);
const us=$('us'),th=$('them'),g=$('rng');let raf=0;
const zz=()=>innerWidth>=760?1.25:1;
const put=(ln,y,x,rot,i)=>{const sl=ln.querySelector('.sl'),[a,b]=sl.querySelectorAll('svg');sl.style.transform=`translate(${x/zz()}px,${y/zz()}px) rotate(${rot}deg)`;const w=Math.sin(i*46)*13;a.style.transform=`translateY(${w}px)`;b.style.transform=`translateY(${-w}px)`};
const say=(ln,c,t)=>{ln.className='ln '+c;const m=ln.querySelector('.msg');if(m.textContent!==t)m.textContent=t};
let lv=0,rev=false;
const set=v=>{if(Math.abs(v-lv)>.3){rev=v<lv;lv=v}const p=v/100,h=us.offsetHeight||400,big=innerWidth>=760,z=big?1.25:1,end=us.querySelector('.stl').offsetTop||h*.6,len=92*z,hit=end-76-len+8*z;
  const run=h-76-len-86,y=p*run,k=Math.min(1,Math.max(0,(y-hit+96*z)/(70*z))),e=k*k*(3-2*k);
  put(us,y,(big?-52:-34)*e,0,p);const near=!rev&&y>hit-130*z,by=y>hit+62*z;say(us,by?'ok':near?'w':'',by?'碰到之前已經提醒':near?'主動提醒前方有障礙物':'持續感測前方距離');
  const c=y>=hit;put(th,Math.min(y,hit),0,c?-9:0,c?hit/run:p);say(th,c?'bad':'',c?'跌倒發生後才通報':'尚未通報')};
g.oninput=()=>{cancelAnimationFrame(raf);set(+g.value)};
const play=()=>{cancelAnimationFrame(raf);if(matchMedia('(prefers-reduced-motion:reduce)').matches){g.value=70;set(70);return}const t0=performance.now();const f=t=>{const q=Math.min(1,(t-t0)/4200);g.value=q*100;set(q*100);if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
$('play').onclick=play;set(0);addEventListener('resize',()=>set(+g.value));
const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();play()}},{threshold:.6});io.observe(us)
