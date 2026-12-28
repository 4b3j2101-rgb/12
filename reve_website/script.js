
const products = [
 {id:1,name:'微光珍珠項鍊',category:'necklace',label:'Necklaces',price:980,img:'assets/necklace.png'},
 {id:2,name:'月影珍珠耳環',category:'earring',label:'Earrings',price:680,img:'assets/earrings.png'},
 {id:3,name:'星辰水晶戒指',category:'ring',label:'Rings',price:780,img:'assets/ring.png'},
 {id:4,name:'柔光珍珠手鍊',category:'bracelet',label:'Bracelets',price:880,img:'assets/bracelet.png'},
 {id:5,name:'柔光珍珠組合',category:'set',label:'Sets',price:1480,img:'assets/pearl-floral.png'},
 {id:6,name:'奢華珍珠水晶項鍊',category:'necklace',label:'Necklaces',price:980,img:'assets/奢華珍珠水晶項鍊.png'},
 {id:7,name:'奢華珍珠水晶項鍊 II',category:'necklace',label:'Necklaces',price:1080,img:'assets/奢華珍珠水晶項鍊-2.png'},
 {id:8,name:'奶油絲光珍珠項鍊',category:'necklace',label:'Necklaces',price:920,img:'assets/奶油絲光珠寶項鍊.png'},
 {id:9,name:'奶油緞面項鍊',category:'necklace',label:'Necklaces',price:880,img:'assets/奶油緞面上的精緻項鍊.png'},
 {id:10,name:'珍珠鑽石絲緞項鍊',category:'necklace',label:'Necklaces',price:1180,img:'assets/珍珠鑽石項鍊與柔光絲緞.png'},
 {id:11,name:'奢華珍珠水晶耳環',category:'earring',label:'Earrings',price:680,img:'assets/奢華珍珠水晶耳環.png'},
 {id:12,name:'奢華珍珠水晶耳環 II',category:'earring',label:'Earrings',price:720,img:'assets/奢華珍珠水晶耳環-2.png'},
 {id:13,name:'奶油絲光珍珠耳環',category:'earring',label:'Earrings',price:620,img:'assets/奶油絲光珠寶耳環.png'},
 {id:14,name:'奶油絲光珍珠耳環 II',category:'earring',label:'Earrings',price:680,img:'assets/奶油絲光珠寶耳環-2.png'},
 {id:15,name:'奶油緞面珍珠耳環',category:'earring',label:'Earrings',price:620,img:'assets/奶油緞面珍珠珠耳環.png'},
 {id:16,name:'奶油緞面耳環',category:'earring',label:'Earrings',price:640,img:'assets/奶油緞面上的精緻耳環.png'},
 {id:17,name:'奶油緞面耳環 II',category:'earring',label:'Earrings',price:660,img:'assets/奶油緞面上的精緻耳環-2.png'},
 {id:18,name:'奢華珍珠水晶戒指',category:'ring',label:'Rings',price:880,img:'assets/奢華珍珠水晶戒指.png'},
 {id:19,name:'奶油絲光珍珠戒指',category:'ring',label:'Rings',price:820,img:'assets/奶油絲光珠寶戒指.png'},
 {id:20,name:'奶油絲光珍珠戒指 II',category:'ring',label:'Rings',price:840,img:'assets/奶油絲光珠寶戒指-2.png'},
 {id:21,name:'奶油緞面珍珠戒指',category:'ring',label:'Rings',price:780,img:'assets/奶油緞面珍珠珠戒指.png'},
 {id:22,name:'奶油緞面戒指',category:'ring',label:'Rings',price:800,img:'assets/奶油緞面上的精緻戒指.png'},
 {id:23,name:'奶油緞面戒指 II',category:'ring',label:'Rings',price:780,img:'assets/奶油緞面上的精緻戒指-2.png'},
 {id:24,name:'奢華珍珠水晶手鍊',category:'bracelet',label:'Bracelets',price:880,img:'assets/奢華珍珠水晶手鍊.png'},
 {id:25,name:'奶油絲光珍珠手鍊',category:'bracelet',label:'Bracelets',price:820,img:'assets/奶油絲光珠寶手鍊.png'},
 {id:26,name:'奶油緞面珍珠手鍊',category:'bracelet',label:'Bracelets',price:780,img:'assets/奶油緞面珍珠珠手環.png'},
 {id:27,name:'奶油緞面手鍊',category:'bracelet',label:'Bracelets',price:800,img:'assets/奶油緞面上的精緻手鍊.png'},
 {id:28,name:'珍珠花語套組',category:'set',label:'Sets',price:1580,img:'assets/珍珠珠寶與柔光花語.png'}
];
let cart = [];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
function toast(message){const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function renderProducts(filter='all'){
 const grid=$('#productGrid'); if(!grid)return;
 const isHomepage=Boolean(grid.closest('.container')?.querySelector('.section-heading h2')?.textContent.includes('微光精選')); const list=filter==='all'?(isHomepage?products.filter(p=>[1,2,3,4].includes(p.id)):products):products.filter(p=>p.category===filter);
 grid.innerHTML=list.map(p=>`<article class="product-card reveal"><div class="product-image"><img src="${p.img}" alt="${p.name}"><button class="quick-add" data-add="${p.id}">加入購物車　＋</button></div><div class="product-info"><h3>${p.name}</h3><p>${p.label} · RÊVE Collection</p><span class="price">NT$ ${p.price.toLocaleString('zh-TW')}</span></div></article>`).join('');
 observeReveals();
}
function updateCart(){
 const count=$('#cartCount'); if(count)count.textContent=cart.reduce((n,p)=>n+p.qty,0);
 const items=$('#cartItems'); if(items)items.innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><div class="cart-row-info"><span>${p.name}</span><strong>NT$ ${(p.price*p.qty).toLocaleString('zh-TW')}</strong></div><div class="cart-quantity"><button class="quantity-button" data-quantity="-1" data-id="${p.id}" aria-label="減少 ${p.name} 數量">−</button><span>${p.qty}</span><button class="quantity-button" data-quantity="1" data-id="${p.id}" aria-label="增加 ${p.name} 數量">＋</button></div><button class="remove-cart-item" data-remove="${p.id}" aria-label="移除 ${p.name}">×</button></div>`).join(''):'<p>購物車目前是空的，去尋找你的微光吧。</p>';
 const total=cart.reduce((n,p)=>n+p.price*p.qty,0);const t=$('#cartTotal');if(t)t.textContent='NT$ '+total.toLocaleString('zh-TW');
}
function addToCart(id){const p=products.find(x=>x.id===Number(id));if(!p)return;const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});updateCart();toast(`${p.name} 已加入購物車`)}
function removeFromCart(id){const index=cart.findIndex(p=>p.id===Number(id));if(index<0)return;const [removed]=cart.splice(index,1);updateCart();toast(`${removed.name} 已從購物車移除`)}
function changeCartQuantity(id,change){const item=cart.find(p=>p.id===Number(id));if(!item)return;item.qty+=Number(change);if(item.qty<=0){removeFromCart(id);return}updateCart();}
function observeReveals(){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal:not(.visible)').forEach(el=>io.observe(el))}
document.addEventListener('click',e=>{
 const add=e.target.closest('[data-add]');if(add)addToCart(add.dataset.add);
 const remove=e.target.closest('[data-remove]');if(remove)removeFromCart(remove.dataset.remove);
 const quantity=e.target.closest('[data-quantity]');if(quantity)changeCartQuantity(quantity.dataset.id,quantity.dataset.quantity);
 const filter=e.target.closest('[data-filter]');if(filter){$$('.filter-btn').forEach(b=>b.classList.remove('active'));filter.classList.add('active');renderProducts(filter.dataset.filter)}
 if(e.target.closest('#cartButton'))$('#cartPanel')?.classList.add('open');
 if(e.target.closest('#closeCart'))$('#cartPanel')?.classList.remove('open');
 if(e.target.closest('#menuToggle'))$('#mainNav')?.classList.toggle('open');
});
document.addEventListener('DOMContentLoaded',()=>{
 renderProducts();updateCart();observeReveals();
 const year=$('#year');if(year)year.textContent=new Date().getFullYear();
 const newsletter=$('#newsletterForm');newsletter?.addEventListener('submit',e=>{e.preventDefault();toast('感謝訂閱 RÊVE 電子報！');newsletter.reset()});
 const contact=$('#contactForm');contact?.addEventListener('submit',e=>{e.preventDefault();toast('訊息已送出（展示版，尚未連接後端）');contact.reset()});
});
