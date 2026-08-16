
let cart=0;
function addToCart(name){
 cart++;
 document.querySelectorAll('.cartCount').forEach(e=>e.textContent=cart);
 const t=document.getElementById('toast');
 if(t){t.textContent=name+' added to cart';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1600)}
}
function filterProducts(){
 const q=(document.getElementById('search')?.value||'').toLowerCase();
 document.querySelectorAll('.product').forEach(p=>p.style.display=p.innerText.toLowerCase().includes(q)?'block':'none');
}

function toggleMenu(){
 const menu=document.getElementById('mobileMenu');
 if(menu) menu.classList.toggle('open');
}
document.addEventListener('click',function(e){
 const menu=document.getElementById('mobileMenu');
 const btn=document.querySelector('.menuBtn');
 if(menu && menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)){
   menu.classList.remove('open');
 }
});
