const qty = document.getElementById('qty');
const rate = document.getElementById('rate');
const tax = document.getElementById('tax');
const format = new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:2});
const bounded = (value,min,max) => Math.max(min,Math.min(max,Number(value)||0));
function updateTotal(){
  const subtotal=bounded(qty.value,0,1000)*bounded(rate.value,0,1000000);
  const taxValue=subtotal*bounded(tax.value,0,18)/100;
  document.getElementById('subtotal').textContent=format.format(subtotal);
  document.getElementById('tax-value').textContent=format.format(taxValue);
  document.getElementById('total').textContent=format.format(subtotal+taxValue);
}
[qty,rate,tax].forEach(field=>field.addEventListener('input',updateTotal));
document.getElementById('reset').addEventListener('click',()=>{qty.value=8;rate.value=1500;tax.value=0;updateTotal();});
updateTotal();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reduced.matches){
 document.documentElement.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const scene=document.querySelector('.scene');let frame=0;
function pose(){
 frame=0;if(reduced.matches||document.hidden)return;
 const r=scene.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
 scene.style.setProperty('--rx',(8-progress*11)+'deg');scene.style.setProperty('--ry',(-14+progress*13)+'deg');
 scene.style.setProperty('--lift',(12-progress*25)+'px');scene.style.setProperty('--note-lift',(18-progress*32)+'px');
}
function schedulePose(){if(!frame)frame=requestAnimationFrame(pose);}
addEventListener('scroll',schedulePose,{passive:true});addEventListener('resize',schedulePose,{passive:true});
scene.addEventListener('pointermove',event=>{if(reduced.matches||event.pointerType!=='mouse')return;const r=scene.getBoundingClientRect();scene.style.setProperty('--px',((event.clientX-r.left)/r.width-.5)*7+'deg');scene.style.setProperty('--py',-((event.clientY-r.top)/r.height-.5)*5+'deg');});
scene.addEventListener('pointerleave',()=>{scene.style.setProperty('--px','0deg');scene.style.setProperty('--py','0deg');});schedulePose();
