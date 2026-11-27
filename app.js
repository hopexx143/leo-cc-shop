const initialProducts = [
 {id:1,name:"Leo Vintage CC",category:"Vintage",price:"₹99",desc:"Warm vintage tones for gameplay and cinematic edits.",label:"VINTAGE"},
 {id:2,name:"Purple Cinematic CC",category:"Cinematic",price:"₹149",desc:"Deep shadows and rich purple highlights.",label:"CINEMATIC"},
 {id:3,name:"Neon Gaming CC",category:"Gaming",price:"₹129",desc:"Bold contrast and vibrant gaming colors.",label:"GAMING"},
 {id:4,name:"Golden Hour CC",category:"Vintage",price:"₹79",desc:"Soft golden warmth for a nostalgic look.",label:"GOLDEN"},
 {id:5,name:"Dark Movie CC",category:"Cinematic",price:"₹179",desc:"Moody film-inspired color treatment.",label:"DARK FILM"},
 {id:6,name:"Esports Glow CC",category:"Gaming",price:"₹119",desc:"Punchy colors for highlight edits.",label:"ESPORTS"}
];
let products = JSON.parse(localStorage.getItem("leoProducts") || "null") || initialProducts;
let selected = null;
const $ = s => document.querySelector(s);
function render(){
 const q=$("#search").value.toLowerCase(), cat=$("#category").value;
 $("#products").innerHTML=products.filter(p=>(cat==="all"||p.category===cat)&&p.name.toLowerCase().includes(q)).map(p=>`
 <article class="product"><div class="preview"><span>${escapeHtml(p.label||"LEO CC")}</span></div><div class="product-body"><div class="tag">${escapeHtml(p.category.toUpperCase())} / PREMIUM</div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.desc)}</p><div class="product-bottom"><span class="price">${escapeHtml(p.price)}</span><button class="view" data-id="${p.id}">VIEW DETAILS ↗</button></div></div></article>`).join("") || '<p class="muted">No presets found.</p>';
 document.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>openProduct(Number(b.dataset.id)));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openProduct(id){selected=products.find(p=>p.id===id);if(!selected)return;$("#modalTitle").textContent=selected.name;$("#modalDesc").textContent=selected.desc;$("#modalPrice").textContent=selected.price;$("#modal").classList.add("show");}
$("#search").addEventListener("input",render);$("#category").addEventListener("change",render);
$("#closeModal").onclick=()=>$("#modal").classList.remove("show");
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("show");};
$("#demoOrder").onclick=()=>{if(!selected)return;let orders=JSON.parse(localStorage.getItem("leoDemoOrders")||"[]");orders.push({name:selected.name,price:selected.price,date:new Date().toLocaleString()});localStorage.setItem("leoDemoOrders",JSON.stringify(orders));renderOrders();$("#modal").classList.remove("show");alert("Demo order saved on this device only. No payment was taken and no download was unlocked.");};
function renderOrders(){let o=JSON.parse(localStorage.getItem("leoDemoOrders")||"[]");$("#ordersList").innerHTML=o.length?o.map(x=>`<div style="padding:8px 0;border-bottom:1px solid #292333">${escapeHtml(x.name)} — ${escapeHtml(x.price)} <small style="color:#888;display:block">${escapeHtml(x.date)}</small></div>`).join(""):"No orders yet.";}
$("#loginBtn").onclick=()=>alert("Customer login needs a secure backend. This starter is a frontend preview.");
render();renderOrders();