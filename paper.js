'use strict';
document.querySelectorAll('.metric-table').forEach(scope=>{
 scope.querySelectorAll('.metric-choice').forEach(button=>button.addEventListener('click',()=>{
  const metric=button.dataset.metric;
  scope.querySelectorAll('[data-metric-cell]').forEach(cell=>{cell.hidden=cell.dataset.metric!==metric;});
  scope.querySelectorAll('.metric-choice').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  scope.querySelectorAll('[data-current-metric]').forEach(label=>label.textContent=metric);
 }));
});
fetch('assets/appendix/scenes.json').then(r=>r.json()).then(scenes=>{
 const select=document.getElementById('ov-scene-select');let level=4;
 scenes.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=s.dataset+' · '+s.scene;select.append(o);});
 function draw(){
  const scene=scenes[Number(select.value)];if(!scene.panels['geometric_l'+level])level=4;
  const panels={input:'input',prediction:'prediction',feature:'feature_grouping_l4',geometric:'geometric_l'+level,grouping:'grouping_l'+level,entropy:'entropy_l'+level};
  Object.entries(panels).forEach(([id,key])=>{const im=document.getElementById('ov-panel-'+id);im.src='assets/appendix/'+scene.panels[key];im.alt=scene.dataset+': '+key.replaceAll('_',' ');});
  const titles={geometric:'Geometric pooling',grouping:'Learned grouping',entropy:'Grouping entropy'};
  Object.entries(titles).forEach(([id,title])=>document.getElementById('ov-'+id+'-caption').textContent=title+' · level '+level);
  document.querySelectorAll('.ov-level').forEach(b=>{b.disabled=!scene.panels['geometric_l'+b.dataset.level];b.setAttribute('aria-pressed',String(Number(b.dataset.level)===level));});
  [2,3,4].forEach(l=>document.getElementById('ov-hierarchy-'+l).src='assets/appendix/'+scene.panels['grouping_l'+l]);
  document.getElementById('ov-full-figure').href='assets/appendix/'+scene.full_figure;
  document.getElementById('ov-scene-meta').textContent=scene.dataset+' · '+scene.split+' scene'+(scene.id==='scannetpp'?' · compare levels 2, 3, and 4':' · geometric comparison shown at level 4');
 }
 document.querySelectorAll('.ov-level').forEach(b=>b.addEventListener('click',()=>{level=Number(b.dataset.level);draw();}));select.addEventListener('change',draw);draw();
}).catch(()=>{document.getElementById('ov-scene-meta').textContent='The appendix gallery could not load. Please refresh the page.';});
