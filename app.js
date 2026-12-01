'use strict';
const explanations=[
 'Softmax is taken over candidate supertokens for each fine token. Each row of A sums to one.',
 'Recompute supertoken masses from the assignments and incoming masses. The mass-weighted reverse operator pools the fine-token values.',
 'Refined supertoken features guide the next assignment update. After L iterations, retain the final assignments for upcasting.'
];
document.querySelectorAll('.stage').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.stage').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 document.querySelector('.step-explanation').textContent=explanations[Number(button.dataset.step)];
}));
const dialog=document.getElementById('image-dialog');
document.addEventListener('click',event=>{const b=event.target.closest('.zoom-image');if(!b)return;const im=b.querySelector('img');document.getElementById('dialog-image').src=b.dataset.zoom||im.src;document.getElementById('dialog-image').alt=im.alt;document.getElementById('dialog-image').classList.toggle('semantic-prediction',im.classList.contains('semantic-prediction'));document.getElementById('dialog-caption').textContent=im.alt;dialog.showModal();});
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
fetch('assets/queries.json').then(r=>r.json()).then(scenes=>{
 const select=document.getElementById('scene-select');
 scenes.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s.label;select.append(o);});
 const choose=(scene,query)=>{
  document.getElementById('query-gt').src=`assets/${scene.stem}_ground_truth.webp`;
  const score=document.getElementById('query-score');score.src=`assets/${scene.stem}_${query.id}.webp`;score.alt=`${scene.label}: ${query.id}, ${query.class}, group-feature cosine similarity`;
  document.getElementById('query-caption').textContent=`${query.id} · ${query.class} · similarity`;
  document.querySelectorAll('#query-buttons button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===query.id)));
 };
 const draw=()=>{const s=scenes[Number(select.value)];const c=document.getElementById('query-buttons');c.replaceChildren();s.queries.forEach(q=>{const b=document.createElement('button');b.type='button';b.dataset.id=q.id;b.textContent=`${q.id} · ${q.class}`;b.addEventListener('click',()=>choose(s,q));c.append(b);});choose(s,s.queries.find(q=>q.id==='Q04')||s.queries[0]);};
 select.addEventListener('change',draw);draw();
}).catch(()=>{document.querySelector('.query-explainer').textContent='The query gallery could not load. Please refresh the page.';});
let paperBlob;
document.querySelectorAll('.paper-download').forEach(b=>b.addEventListener('click',async()=>{
 const buttons=[...document.querySelectorAll('.paper-download')];const status=document.getElementById('download-status');
 try{buttons.forEach(x=>x.disabled=true);status.textContent='Preparing the paper PDF…';
 if(!paperBlob){const parts=await Promise.all(['01','02'].map(async i=>{const r=await fetch(`files/PCE_Paper.pdf.part${i}`);if(!r.ok)throw new Error('download');return r.arrayBuffer();}));paperBlob=URL.createObjectURL(new Blob(parts,{type:'application/pdf'}));}
 const a=document.createElement('a');a.href=paperBlob;a.download='Point_Clustering_Encoders.pdf';a.click();status.textContent='Paper PDF ready.';
 }catch{status.textContent='The download could not complete. Please try again.';}finally{buttons.forEach(x=>x.disabled=false);}
}));
