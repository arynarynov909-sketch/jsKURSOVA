import{u as B,c as $,a as k,b as I,s as L,d as w,e as C,f as M,i as T,t as q}from"./assets/storage-sfR02iQg.js";/* empty css                      */const n={filter:"Muscles",category:null,keyword:"",page:1,activeExerciseId:null},c=document.getElementById("quote-text"),m=document.getElementById("quote-author"),d=document.getElementById("cards-list"),x=document.getElementById("pagination"),p=document.getElementById("filter-tabs"),y=document.getElementById("section-title"),i=document.getElementById("search-form"),l=document.getElementById("back-btn"),h=document.getElementById("exercise-modal"),F=document.getElementById("exercise-modal-content"),g=document.getElementById("rating-modal"),b=document.getElementById("rating-form"),u=document.getElementById("rating-msg"),E=document.getElementById("subscribe-form"),f=document.getElementById("subscribe-msg");async function R(){const e=k();if(e){c.textContent=e.quote,m.textContent=e.author;return}try{const t=await I();L(t.quote,t.author),c.textContent=t.quote,m.textContent=t.author}catch{c.textContent="Stay consistent and keep moving forward."}}async function o(){if(n.category){y.textContent=`Exercises / ${n.category}`,i.hidden=!1,l.hidden=!1;const t={[{Muscles:"muscles","Body parts":"bodypart",Equipment:"equipment"}[n.filter]]:n.category,page:n.page,limit:10};n.keyword&&(t.keyword=n.keyword);const a=await C(t),r=a.results||[];d.innerHTML=r.length?r.map(s=>`
      <li class="exercise-card">
        <div class="exercise-top">
          <span class="badge">WORKOUT</span>
          <span>⭐ ${s.rating}</span>
          <button type="button" class="btn-primary start-btn" data-id="${s._id}">Start →</button>
        </div>
        <h3>${s.name}</h3>
        <div class="exercise-meta">
          <span>Burned: ${s.burnedCalories} / ${s.time} min</span>
          <span>Body part: ${s.bodyPart}</span>
          <span>Target: ${s.target}</span>
        </div>
      </li>`).join(""):"<p>No exercises found.</p>",v(Number(a.totalPages||1))}else{y.textContent="Exercises",i.hidden=!0,l.hidden=!0;const e=await w(n.filter,n.page,12);d.innerHTML=(e.results||[]).map(t=>`
      <li class="category-card" data-category="${t.name}">
        <img src="${t.imgURL}" alt="${t.name}" loading="lazy" />
        <div class="category-overlay">
          <h3>${t.name}</h3>
          <span>${t.filter}</span>
        </div>
      </li>`).join(""),v(Number(e.totalPages||1))}}function v(e){x.innerHTML=e<=1?"":Array.from({length:e},(t,a)=>{const r=a+1;return`<button type="button" class="page-btn ${r===n.page?"active":""}" data-page="${r}">${r}</button>`}).join("")}async function A(e){const t=await M(e);n.activeExerciseId=t._id;const a=T(t._id);F.innerHTML=`
    <h2>${t.name}</h2>
    <p>Rating: ${t.rating} | Target: ${t.target} | Body part: ${t.bodyPart}</p>
    <p>Equipment: ${t.equipment} | Burned: ${t.burnedCalories} / ${t.time} min</p>
    <p>${t.description}</p>
    <div style="display:flex;gap:10px;margin-top:16px;">
      <button type="button" class="btn-primary" id="fav-toggle-btn">${a?"Remove from favorites":"Add to favorites"}</button>
      <button type="button" class="back-btn" id="open-rating-btn" style="color:#fff;border-color:#fff;">Give a rating</button>
    </div>`,h.hidden=!1,document.getElementById("fav-toggle-btn").addEventListener("click",r=>{r.currentTarget.textContent=q(t)?"Remove from favorites":"Add to favorites"}),document.getElementById("open-rating-btn").addEventListener("click",()=>{u.textContent="",g.hidden=!1})}p.addEventListener("click",e=>{const t=e.target.closest(".filter-btn");t&&(p.querySelectorAll(".filter-btn").forEach(a=>a.classList.remove("active")),t.classList.add("active"),n.filter=t.dataset.filter,n.category=null,n.keyword="",n.page=1,i.reset(),o())});d.addEventListener("click",e=>{const t=e.target.closest(".category-card");if(t){n.category=t.dataset.category,n.page=1,o();return}const a=e.target.closest(".start-btn");a&&A(a.dataset.id)});l.addEventListener("click",()=>{n.category=null,n.keyword="",n.page=1,i.reset(),o()});i.addEventListener("submit",e=>{e.preventDefault(),n.keyword=e.target.keyword.value.trim(),n.page=1,o()});x.addEventListener("click",e=>{const t=e.target.closest(".page-btn");t&&(n.page=Number(t.dataset.page),o())});document.getElementById("close-exercise-modal").addEventListener("click",()=>{h.hidden=!0});document.getElementById("close-rating-modal").addEventListener("click",()=>{g.hidden=!0});b.addEventListener("submit",async e=>{e.preventDefault();try{await B(n.activeExerciseId,{rate:Number(e.target.rate.value),email:e.target.email.value.trim(),review:e.target.review.value.trim()}),u.textContent="Thank you for your rating!",b.reset(),setTimeout(()=>{g.hidden=!0},1e3)}catch(t){u.textContent=t.message}});E.addEventListener("submit",async e=>{e.preventDefault();try{const t=await $(e.target.email.value.trim());f.textContent=t.message||"Subscribed successfully!",E.reset()}catch(t){f.textContent=t.message}});R();o();
//# sourceMappingURL=index.js.map
