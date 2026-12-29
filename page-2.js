import{r as l,g as d,a as p,b as g,s as y}from"./assets/storage-sfR02iQg.js";/* empty css                      */const a=document.getElementById("quote-text"),r=document.getElementById("quote-author"),o=document.getElementById("favorites-list"),i=document.getElementById("favorites-empty"),c=document.getElementById("exercise-modal"),b=document.getElementById("exercise-modal-content");async function v(){const e=p();if(e){a.textContent=e.quote,r.textContent=e.author;return}try{const t=await g();y(t.quote,t.author),a.textContent=t.quote,r.textContent=t.author}catch{a.textContent="Stay consistent and keep moving forward."}}function u(){const e=d();if(!e.length){o.innerHTML="",i.hidden=!1;return}i.hidden=!0,o.innerHTML=e.map(t=>`
    <li class="exercise-card">
      <div class="exercise-top">
        <span class="badge">WORKOUT</span>
        <button type="button" class="back-btn remove-btn" data-id="${t._id}" style="margin:0;">🗑</button>
        <button type="button" class="btn-primary start-btn" data-id="${t._id}">Start →</button>
      </div>
      <h3>${t.name}</h3>
      <div class="exercise-meta">
        <span>Burned: ${t.burnedCalories} / ${t.time} min</span>
        <span>Body part: ${t.bodyPart}</span>
        <span>Target: ${t.target}</span>
      </div>
    </li>`).join("")}o.addEventListener("click",e=>{const t=e.target.closest(".remove-btn");if(t){l(t.dataset.id),u();return}const s=e.target.closest(".start-btn");if(s){const n=d().find(m=>m._id===s.dataset.id);if(!n)return;b.innerHTML=`
      <h2>${n.name}</h2>
      <p>Rating: ${n.rating} | Target: ${n.target} | Body part: ${n.bodyPart}</p>
      <p>Equipment: ${n.equipment} | Burned: ${n.burnedCalories} / ${n.time} min</p>
      <p>${n.description}</p>`,c.hidden=!1}});document.getElementById("close-exercise-modal").addEventListener("click",()=>{c.hidden=!0});v();u();
//# sourceMappingURL=page-2.js.map
