{
const $=i=>document.getElementById(i),num=i=>+$(i).value.replace(/[^0-9.]/g,'')||0,usd=n=>(n<0?'-$':'$')+Math.round(Math.abs(n)).toLocaleString('en-US');
// New Jersey Realty Transfer Fee, standard rates per $500 or part of $500
if($('buy')){const bd=()=>{const v=num('bval'),o=num('bowe'),k=+$('bsh').value,e=v-o,b=Math.max(0,e*k/100);$('bpct').value=k+'%';
$('bbars').innerHTML=e<0?`<p class="warn">You would owe ${usd(-e)} more than the home is worth, so there is no equity to buy out. Talk to your attorney about how to share the debt.</p>`:[['Equity in the home',e],['Buyout to your spouse',b,'me'],['Loan if you refinance the mortgage and the buyout',o+b]].map(([l,x,c])=>`<div class="row ${c||''}"><div><span>${l}</span><b>${usd(x)}</b></div><div class="track"><i style="width:${v?Math.min(100,x/v*100):0}%"></i></div></div>`).join('')};
for(const i of ['bval','bowe']){$(i).addEventListener('input',bd);$(i).addEventListener('change',()=>{$(i).value=num(i).toLocaleString('en-US')})}
$('bsh').addEventListener('input',bd);$('buy').addEventListener('submit',e=>e.preventDefault());bd()}
}
