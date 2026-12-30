{
const $=i=>document.getElementById(i),num=i=>+$(i).value.replace(/[^0-9.]/g,'')||0,usd=n=>(n<0?'-$':'$')+Math.round(Math.abs(n)).toLocaleString('en-US');
// New Jersey Realty Transfer Fee, standard rates per $500 or part of $500
function fee(p){
  const t=p<=350000?[[150000,2],[200000,3.35],[350000,3.9]]:[[150000,2.9],[200000,4.25],[550000,4.8],[850000,5.3],[1000000,5.8],[Infinity,6.05]];
  let f=0,a=0;for(const [b,r] of t){if(p<=a)break;f+=Math.ceil((Math.min(p,b)-a)/500)*r;a=b}
  const g=p<=1e6?0:p<=2e6?.01:p<=2.5e6?.02:p<=3e6?.025:p<=3.5e6?.03:.035;
  return f+p*g;
}
function draw(){
  const p=num('price'),o=num('owed'),k=+$('share').value,f=fee(p),n=p-o-f;$('pct').value=k+'%';
  const rows=[['Mortgage and liens',o],['New Jersey transfer fee',f]];
  if(n>=0)rows.push(['You',n*k/100,'me'],['Your spouse',n*(100-k)/100,'them']);
  $('bars').innerHTML=rows.map(([l,v,c])=>`<div class="row ${c||''}"><div><span>${l}</span><b>${usd(v)}</b></div><div class="track"><i style="width:${p?Math.min(100,v/p*100):0}%"></i></div></div>`).join('')+(n<0?`<p class="warn">You would be ${usd(-n)} short at closing. See the question below about owing more than the house is worth.</p>`:'');
}
for(const i of ['price','owed']){$(i).addEventListener('input',draw);$(i).addEventListener('change',()=>{$(i).value=num(i).toLocaleString('en-US')})}
$('share').addEventListener('input',draw);$('calc').addEventListener('submit',e=>e.preventDefault());draw();
}
