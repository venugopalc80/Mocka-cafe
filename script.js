const modal=document.getElementById("modal");
document.querySelectorAll("[data-book]").forEach(b=>b.addEventListener("click",()=>modal.classList.add("show")));
document.querySelector(".close").addEventListener("click",()=>modal.classList.remove("show"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
document.getElementById("form").addEventListener("submit",e=>{e.preventDefault();alert("Demo booking submitted. Connect this form to Mocka's live booking system for production.");modal.classList.remove("show")});
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");const f=t.dataset.filter;document.querySelectorAll(".cards article").forEach(c=>c.style.display=f==="all"||c.dataset.cat===f?"block":"none")}));
document.getElementById("hamb").addEventListener("click",()=>{const n=document.getElementById("navlinks");n.classList.toggle("open")});
