const PRODUCTS = [{"id": "VC001", "brand": "Dell", "name": "Dell Latitude 7480", "processor": "Intel Core i7 6th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 14500, "old": 24999, "badge": "BEST SELLER", "image": "assets/products/dell.svg"}, {"id": "VC002", "brand": "Lenovo", "name": "Lenovo ThinkPad T480", "processor": "Intel Core i5 8th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 19990, "old": 32000, "badge": "HOT DEAL", "image": "assets/products/lenovo.svg"}, {"id": "VC003", "brand": "HP", "name": "HP EliteBook 840 G5", "processor": "Intel Core i5 7th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 16990, "old": 27000, "badge": "VALUE PICK", "image": "assets/products/hp.svg"}, {"id": "VC004", "brand": "Dell", "name": "Dell Latitude 5400", "processor": "Intel Core i5 8th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 16990, "old": 27000, "badge": "NEW ARRIVAL", "image": "assets/products/dell2.svg"}, {"id": "VC005", "brand": "Chromebook", "name": "Acer Chromebook 314", "processor": "Intel Celeron", "ram": "4GB", "storage": "64GB eMMC", "display": "14-inch HD", "condition": "Grade A", "price": 4000, "old": 5999, "badge": "BUDGET", "image": "assets/products/chromebook.svg"}, {"id": "VC006", "brand": "Apple", "name": "Apple MacBook Air 2017", "processor": "Intel Core i5 5th Gen", "ram": "8GB", "storage": "128GB SSD", "display": "13.3-inch", "condition": "Grade A", "price": 22990, "old": 45000, "badge": "PREMIUM", "image": "assets/products/apple.svg"}, {"id": "VC007", "brand": "ASUS", "name": "ASUS VivoBook 14", "processor": "Intel Core i5 10th Gen", "ram": "8GB", "storage": "512GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 27990, "old": 39990, "badge": "VALUE PICK", "image": "assets/products/asus.svg"}, {"id": "VC008", "brand": "Acer", "name": "Acer TravelMate P2", "processor": "Intel Core i5 10th Gen", "ram": "16GB", "storage": "512GB SSD", "display": "15.6-inch FHD", "condition": "Grade A", "price": 32990, "old": 44990, "badge": "PREMIUM", "image": "assets/products/acer.svg"}, {"id": "VC009", "brand": "Microsoft", "name": "Microsoft Surface Laptop 3", "processor": "Intel Core i5 10th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "13.5-inch PixelSense", "condition": "Grade A", "price": 34990, "old": 49990, "badge": "PREMIUM", "image": "assets/products/surface.svg"}, {"id": "VC010", "brand": "HP", "name": "HP ProBook 440 G7", "processor": "Intel Core i5 10th Gen", "ram": "8GB", "storage": "256GB SSD", "display": "14-inch FHD", "condition": "Grade B", "price": 21990, "old": 32990, "badge": "POPULAR", "image": "assets/products/hp2.svg"}, {"id": "VC011", "brand": "Lenovo", "name": "Lenovo ThinkPad T490", "processor": "Intel Core i5 8th Gen", "ram": "16GB", "storage": "512GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 25990, "old": 37990, "badge": "POPULAR", "image": "assets/products/lenovo2.svg"}, {"id": "VC012", "brand": "Dell", "name": "Dell Latitude 7420", "processor": "Intel Core i5 11th Gen", "ram": "16GB", "storage": "512GB SSD", "display": "14-inch FHD", "condition": "Grade A", "price": 38990, "old": 54990, "badge": "PREMIUM", "image": "assets/products/dell3.svg"}];
const BRANCHES = [
 ["Hyderabad","MAIN BRANCH","+91 70955 54432"],
 ["Guntur","","+91 80955 54431"],["Gajuwaka","","+91 90755 54431"],["Tirupati","","+91 95655 54431"],
 ["Vizag","","+91 97055 54431"],["Vijayawada","","+91 70955 54431"],["Rajahmundry","","+91 91355 54431"],["Narasaraopet","","+91 91355 54432"]
];
let cart = [];

const productGrid=document.getElementById("productGrid");
const brandFilter=document.getElementById("brandFilter");
const priceFilter=document.getElementById("priceFilter");
const sortSelect=document.getElementById("sortSelect");
const resultCount=document.getElementById("resultCount");
const cartDrawer=document.getElementById("cartDrawer");
const overlay=document.getElementById("overlay");

[...new Set(PRODUCTS.map(p=>p.brand))].forEach(b=>brandFilter.insertAdjacentHTML("beforeend",`<option value="${b}">${b}</option>`));

function money(n){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n).replace("₹","₹");}
function renderProducts(){
 let list=[...PRODUCTS], q=(document.getElementById("searchInput").value||"").toLowerCase().trim();
 if(q) list=list.filter(p=>Object.values(p).join(" ").toLowerCase().includes(q));
 if(brandFilter.value!=="all") list=list.filter(p=>p.brand===brandFilter.value);
 if(priceFilter.value!=="all"){const [a,b]=priceFilter.value.split("-").map(Number);list=list.filter(p=>p.price>=a&&p.price<=b)}
 if(sortSelect.value==="low") list.sort((a,b)=>a.price-b.price);
 if(sortSelect.value==="high") list.sort((a,b)=>b.price-a.price);
 resultCount.textContent=`${list.length} laptops`;
 productGrid.innerHTML=list.map(p=>`
 <article class="product-card">
  <div class="product-image"><span class="badge">${p.badge}</span><img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy"></div>
  <div class="product-info"><h3>${p.name}</h3><p>${p.processor}</p><p>${p.ram} RAM | ${p.storage} | ${p.display}</p><p>${p.condition} • Refurbished</p>
   <div class="price-row"><strong>${money(p.price)}</strong><del>${money(p.old)}</del></div><span class="stock">● In Stock</span>
   <div class="product-buttons"><button onclick="addCart('${p.id}')">ADD TO CART</button><a target="_blank" rel="noopener" href="${waLink(p)}">WHATSAPP</a></div>
  </div>
 </article>`).join("");
}
function waLink(p){return "https://wa.me/917095554432?text="+encodeURIComponent(`Hello, I am interested in this refurbished laptop.\n\n${p.name}\nBrand: ${p.brand}\nProcessor: ${p.processor}\nRAM: ${p.ram}\nStorage: ${p.storage}\nPrice: ${money(p.price)}\n\nPlease confirm stock, exact condition, battery health, warranty, delivery and Bajaj EMI availability.`)}
function addCart(id){const p=PRODUCTS.find(x=>x.id===id);if(p&&!cart.some(x=>x.id===id))cart.push(p);updateCart();openCart();}
function updateCart(){
 document.getElementById("cartCount").textContent=cart.length;
 document.getElementById("mobileCartCount").textContent=cart.length;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-item"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)}</small></div><button onclick="removeCart('${p.id}')">×</button></div>`).join(""):"<p class='empty'>Your cart is empty.</p>";
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function removeCart(id){cart=cart.filter(p=>p.id!==id);updateCart();}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
document.getElementById("cartOpen").onclick=openCart;
document.getElementById("mobileCart").onclick=openCart;
document.getElementById("cartClose").onclick=closeCart;
overlay.onclick=closeCart;
document.getElementById("cartWhatsApp").onclick=()=>{if(!cart.length)return;const msg="Hello, I want to enquire about these refurbished laptops:\n\n"+cart.map((p,i)=>`${i+1}. ${p.name} — ${money(p.price)}`).join("\n")+"\n\nEstimated Total: "+money(cart.reduce((s,p)=>s+p.price,0))+"\n\nPlease confirm stock, condition, warranty, delivery and Bajaj EMI availability.";window.open("https://wa.me/917095554432?text="+encodeURIComponent(msg),"_blank")};
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"})});
document.getElementById("searchInput").addEventListener("input",renderProducts);
brandFilter.addEventListener("change",renderProducts);priceFilter.addEventListener("change",renderProducts);sortSelect.addEventListener("change",renderProducts);
document.querySelectorAll(".brand-logo-card").forEach(btn=>btn.addEventListener("click",()=>{brandFilter.value=btn.dataset.brand;renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"})}));
document.getElementById("menuToggle").onclick=()=>document.getElementById("navLinks").classList.toggle("open");
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
document.getElementById("categoryBtn").onclick=()=>document.getElementById("shop").scrollIntoView({behavior:"smooth"});
const branchGrid=document.getElementById("branchGrid");
branchGrid.innerHTML=BRANCHES.map(b=>`<div class="branch-card ${b[1]?'main':''}"><b>${b[0]}</b>${b[1]?`<span>${b[1]}</span>`:""}<a href="tel:${b[2].replace(/\s/g,'')}">${b[2]}</a><a class="call-icon" href="tel:${b[2].replace(/\s/g,'')}">⌕</a></div>`).join("");
renderProducts();updateCart();
