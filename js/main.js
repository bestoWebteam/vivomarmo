(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var header=$('.site-header'),btn=$('.menu-btn'),menu=$('#menu');
function onScroll(){header.classList.toggle('solid',window.scrollY>40)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
$$('a',menu).forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded',false)})});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
// counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var t=+e.target.dataset.count,s=performance.now();(function f(n){var p=Math.min((n-s)/1400,1);e.target.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(p===1&&t>=40&&t<100?'+':'');if(p<1)requestAnimationFrame(f)})(s)})});
$$('[data-count]').forEach(function(el){co.observe(el)});
// filter
var chips=$$('.chip'),cards=$$('.card');
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('active')});c.classList.add('active');var f=c.dataset.f;cards.forEach(function(card){var show=f==='all'||card.dataset.c.split(' ').indexOf(f)>-1;card.classList.toggle('hide',!show);if(show){card.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})}})})});
// form -> WhatsApp
var form=$('#quote'),st=$('.status');
form.addEventListener('submit',function(e){e.preventDefault();var ok=true;['name','phone'].forEach(function(n){var f=form.elements[n],bad=!f.value.trim();f.classList.toggle('invalid',bad);if(bad)ok=false});
if(!ok){st.textContent='Please enter your name and phone number.';return}
st.textContent='';var d=form.elements;var m='Hello Vivamarmo, I am '+d.name.value+' ('+d.phone.value+').'+(d.marble.value?' Interested in: '+d.marble.value+'.':'')+(d.msg.value?' '+d.msg.value:'');
window.open('https://wa.me/919152064715?text='+encodeURIComponent(m),'_blank','noopener')});
$('#yr').textContent=new Date().getFullYear();
})();
