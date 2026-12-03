"use strict";
const form = document.querySelector('#planner');
const results = document.querySelector('#results');
const number = (x, digits=0) => x.toFixed(digits);
function project({weight,height,age,sex,activity,weeks,loss,floor}) {
  const rows=[]; const bmi=w=>703*w/height**2;
  for(let week=1;week<=weeks;week++) {
    const tdee=(10*weight*0.45359237+6.25*height*2.54-5*age+(sex==='m'?5:-161))*activity;
    const target=Math.max(floor, tdee-loss*500);
    if(bmi(weight)<18.5 || target>tdee) break;
    const end=weight-(tdee-target)/500;
    if(bmi(end)<18.5) break;
    rows.push({week,weight,tdee,target,end,bmi:bmi(end)}); weight=end;
  } return rows;
}
let current=[];
function draw(rows){const svg=document.querySelector('#chart');svg.replaceChildren();if(!rows.length)return;const values=[rows[0].weight,...rows.map(r=>r.end)];const low=Math.min(...values)-1, high=Math.max(...values)+1;const x=i=>55+i*635/(values.length-1),y=v=>190-(v-low)*160/(high-low);const add=(tag,attrs,txt)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);if(txt!==undefined)el.textContent=txt;svg.append(el);};for(let i=0;i<5;i++){const v=low+(high-low)*i/4;add('line',{x1:55,x2:690,y1:y(v),y2:y(v),stroke:'#34445d'});add('text',{x:4,y:y(v)+4,fill:'#a9b8ce','font-size':12},number(v,1));}add('polyline',{points:values.map((v,i)=>`${x(i)},${y(v)}`).join(' '),fill:'none',stroke:'#68e2cb','stroke-width':3});add('text',{x:55,y:218,fill:'#a9b8ce','font-size':12},'Start');add('text',{x:690,y:218,fill:'#a9b8ce','font-size':12,'text-anchor':'end'},`Week ${rows.length}`);}
form.elements.sex.addEventListener('change',()=>{const min=form.elements.sex.value==='m'?1500:1200;form.elements.floor.min=min;form.elements.floor.value=min;});
form.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form));for(const k of ['weight','height','age','activity','weeks','loss','floor'])d[k]=Number(d[k]);current=project(d);results.hidden=false;const body=document.querySelector('#rows');body.replaceChildren();for(const r of current){const tr=body.insertRow();for(const v of [r.week,number(r.weight,1),number(r.tdee),number(r.target),number(r.end,1),number(r.bmi,1)])tr.insertCell().textContent=v;}const last=current.at(-1);const metrics=document.querySelector('#metrics');metrics.replaceChildren();if(last)for(const [label,value] of [['Starting TDEE',number(current[0].tdee)+' kcal'],['Starting target',number(current[0].target)+' kcal'],['Projected weight',number(last.end,1)+' lb'],['Projected change',number(d.weight-last.end,1)+' lb']]){const box=document.createElement('div');box.className='metric';const strong=document.createElement('strong');strong.textContent=value;const span=document.createElement('span');span.textContent=label;box.append(strong,span);metrics.append(box);}document.querySelector('#notice').textContent=current.length<d.weeks?'Projection stopped because the calorie floor or minimum BMI would be exceeded.':current.some(r=>r.target>r.tdee-d.loss*500+0.01)?'The calorie floor limits the requested rate of loss.':'';document.querySelector('#export').disabled=!last;draw(current);});
form.addEventListener('reset',()=>{results.hidden=true;current=[];form.elements.floor.min=1500;});
document.querySelector('#export').addEventListener('click',()=>{const csv=['Week,Start weight (lb),TDEE,Daily target,End weight (lb),End BMI',...current.map(r=>[r.week,number(r.weight,1),number(r.tdee),number(r.target),number(r.end,1),number(r.bmi,1)].join(','))].join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='calorie-projection.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
