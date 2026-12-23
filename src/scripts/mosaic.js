// 馬賽克磁磚腰帶
{const c=document.createElement('canvas');c.width=420;c.height=56;const g=c.getContext('2d');g.fillStyle='#eef6f4';g.fillRect(0,0,420,56);
const P=['#4fc0e1','#66c2ae','#0d6a86','#bfe8f3','#c8ebe2','#fff','#4fc0e1','#66c2ae'];let s=7;
for(let y=0;y<4;y++)for(let i=0;i<30;i++){s=(s*16807)%2147483647;g.fillStyle=(i*7+y*13)%41===0?'#ff9a3c':P[s%8];g.fillRect(i*14+1,y*14+1,12,12)}
document.querySelectorAll('.mosaic').forEach(e=>e.style.backgroundImage=`url(${c.toDataURL()})`)}
