const secondPhotos={"Red / White": "images/red-lifestyle.jpg", "Black / White": "images/black-lifestyle.jpg", "Camo / Orange": "images/camo-lifestyle.jpg", "Pink / White": "images/pink-lifestyle.jpg", "Green / White": "images/green-lifestyle.jpg"};
const productDialog=document.querySelector("dialog");
const spec="OTTO CAP\u00ae 5 Panel Trucker Hat";
for(const name of document.querySelectorAll(".product b")){const s=document.createElement("small");s.className="spec";s.textContent=spec;name.after(s);}
const dialogSpec=document.createElement("p");dialogSpec.className="spec";dialogSpec.textContent=spec;productDialog.querySelector("h3").after(dialogSpec);
for(const product of document.querySelectorAll(".product")){
 product.onclick=()=>{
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
  const sold=product.dataset.sold==="True";
  const order=productDialog.querySelector(".order");
  order.hidden=sold;
  productDialog.querySelector(".sold-stamp").hidden=!sold;
  order.href="https://ig.me/m/divine.nosara";
  productDialog.querySelector(".sold").hidden=!sold;
  productDialog.showModal();slides.scrollLeft=0;
 };
}
productDialog.querySelector(".close").onclick=()=>productDialog.close();

const aboutButton=document.querySelector("#about-button");
aboutButton.onclick=()=>{
 const copy=document.querySelector("#about-copy");
 copy.hidden=!copy.hidden;
 aboutButton.setAttribute("aria-expanded",String(!copy.hidden));
};
