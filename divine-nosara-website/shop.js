const secondPhotos={"Red / White": "images/red-lifestyle.jpg", "Black / White": "images/black-lifestyle.jpg", "Camo / Orange": "images/camo-lifestyle.jpg", "Pink / White": "images/pink-lifestyle.jpg", "Green / White": "images/green-lifestyle.jpg"};
const productDialog=document.querySelector("dialog");
for(const product of document.querySelectorAll('.product[data-sold="True"]')){const n=document.createElement("span");n.className="card-notify";n.textContent="NOTIFY ME";product.append(n);}
const specLines=["OTTO CAP\u00ae 5 Panel Trucker Hat","100% OTTO CAP\u00ae"];
const linesFor=product=>product.dataset.spec?[product.dataset.spec]:specLines;
for(const product of document.querySelectorAll(".product")){product.querySelector("b").after(...linesFor(product).map(t=>{const s=document.createElement("small");s.className="spec";s.textContent=t;return s;}));}
const dialogSpecs=document.createElement("div");
productDialog.querySelector("h3").after(dialogSpecs);
for(const product of document.querySelectorAll(".product")){
 product.onclick=ev=>{
  const photo=product.querySelector("img");
  const slides=productDialog.querySelector(".slides");
  slides.replaceChildren(photo.cloneNode());
  const second=secondPhotos[product.dataset.colour];
  const next=productDialog.querySelector(".next");
  next.hidden=!second;
  if(second){
   const extra=new Image();
   extra.src=second;
   extra.alt=product.dataset.colour+" hat, second view";
   slides.append(extra);
  }
  next.textContent="Next photo";
  next.onclick=()=>slides.scrollTo({left:slides.scrollLeft>slides.clientWidth/2?0:slides.clientWidth,behavior:"smooth"});
  slides.onscroll=()=>next.textContent=slides.scrollLeft>slides.clientWidth/2?"First photo":"Next photo";
  productDialog.querySelector("h3").textContent=product.dataset.title||"Divine Intervention";
  dialogSpecs.replaceChildren(...linesFor(product).map(t=>{const p=document.createElement("p");p.className="spec";p.textContent=t;return p;}));
  productDialog.querySelector(".price").textContent=product.dataset.price?product.dataset.price+" · "+(product.dataset.restock||"Pickup in Nosara"):"$55.55 USD · Pickup in Nosara";
  const sold=product.dataset.sold==="True";
  const order=productDialog.querySelector(".order");
  order.hidden=sold;
  productDialog.querySelector(".sold-stamp").hidden=!sold;
  order.href="https://ig.me/m/divine.nosara";
  productDialog.querySelector(".sold").hidden=true;
  notifyProduct=product.dataset.title||"Divine Intervention";
  if(product.dataset.sold==="True"&&product.dataset.colour&&!product.dataset.title)notifyProduct="Divine Intervention ("+product.dataset.colour+")";
  notifyBtn.hidden=!sold;notifyForm.hidden=true;notifyThanks.hidden=true;notifyMsg.textContent="";notifyForm.reset();
  productDialog.showModal();slides.scrollLeft=0;
  if(sold&&ev.target.closest(".card-notify"))notifyBtn.click();
 };
}
const NOTIFY_URL="https://formsubmit.co/ajax/oceanrinzler@gmail.com";
const notifyBtn=productDialog.querySelector(".notify-btn");
const notifyForm=productDialog.querySelector(".notify");
const notifyMsg=productDialog.querySelector(".notify-msg");
const notifyThanks=productDialog.querySelector(".notify-thanks");
let notifyProduct="";
notifyBtn.onclick=()=>{notifyBtn.hidden=true;notifyForm.hidden=false;notifyForm.querySelector("input[name=name]").focus();};
notifyForm.onsubmit=async e=>{
 e.preventDefault();
 const data=new FormData(notifyForm);
 if(data.get("_honey"))return;
 const submit=notifyForm.querySelector("button[type=submit]");
 submit.disabled=true;notifyMsg.textContent="Sending…";
 try{
  const res=await fetch(NOTIFY_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"Notify me: "+notifyProduct,_template:"table",_captcha:"false",name:data.get("name"),email:data.get("email"),product:notifyProduct,message:data.get("name")+" ("+data.get("email")+") wants to be notified when "+notifyProduct+" is back in stock."})});
  const out=await res.json();
  if(!res.ok||String(out.success)!=="true")throw new Error(out.message);
  notifyForm.reset();notifyForm.hidden=true;notifyThanks.hidden=false;
 }catch(err){notifyMsg.textContent="Couldn't send that. Try again or message us on Instagram.";}
 submit.disabled=false;
};
productDialog.querySelector(".close").onclick=()=>productDialog.close();

const aboutButton=document.querySelector("#about-button");
aboutButton.onclick=()=>{
 const copy=document.querySelector("#about-copy");
 copy.hidden=!copy.hidden;
 aboutButton.setAttribute("aria-expanded",String(!copy.hidden));
};
