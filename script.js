const menu=document.querySelector(".menu"),links=document.querySelector(".links");
if(menu){menu.addEventListener("click",()=>{links.classList.toggle("open");menu.textContent=links.classList.contains("open")?"✕":"☰";});}
if(links){links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");if(menu)menu.textContent="☰";}));}
const yr=document.querySelectorAll(".year");yr.forEach(x=>x.textContent=new Date().getFullYear());
const form=document.querySelector("#contactForm");
if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const email="YOUR_EMAIL@example.com";const subject=encodeURIComponent("Website enquiry - "+d.get("interest"));const body=encodeURIComponent("Name: "+d.get("name")+"\\nEmail: "+d.get("email")+"\\nPhone: "+d.get("phone")+"\\nInterest: "+d.get("interest")+"\\nMessage: "+d.get("message"));location.href=`mailto:${email}?subject=${subject}&body=${body}`;});}
