var tc=function(s){return s.toLowerCase().replace(/\b[a-z]/g,function(c){return c.toUpperCase()})},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function okStream(st,s){return!s||st.indexOf(s)>-1||st.indexOf("Any")==0}
function fwFind(s,d,z){var a=[],n=[];FW.c.forEach(function(r){var v=r[7][d];if(v==null||!okStream(r[3],s))return;if(v<=z)a.push([r,v]);else if(v<=z+0.05)n.push([r,v])});
a.sort(function(x,y){return y[1]-x[1]});n.sort(function(x,y){return x[1]-y[1]});return{ok:a,near:n}}
if(typeof document!=="undefined"&&document.getElementById("fz")){
var ST=["Bio Science","Physical Science","Commerce","Arts","Technology"],fs=document.getElementById("fs"),fd=document.getElementById("fd"),fo=document.getElementById("fo");
fs.innerHTML='<option value="">Any / not sure</option>'+ST.map(function(x){return"<option>"+x+"</option>"}).join("");
fd.innerHTML=FW.d.map(function(x,i){return'<option value="'+i+'">'+tc(x)+"</option>"}).join("");
function li(a,t){return a.map(function(p){var r=p[0];return'<div class="row"><b>'+tc(r[1])+"</b><span>"+esc(r[2])+"</span><em>"+t(p[1])+"</em></div>"}).join("")}
document.getElementById("fb2").onclick=function(){var z=parseFloat(document.getElementById("fz").value);if(isNaN(z)){fo.innerHTML="<p>Please type your Z-score, for example 1.6543</p>";return}
var r=fwFind(fs.value,+fd.value,z);fo.innerHTML="<h3>"+r.ok.length+" courses you could be selected for (2025/2026 cut-offs)</h3>"+(r.ok.length?li(r.ok.slice(0,40),function(v){return"cut-off "+v.toFixed(4)+" · +"+(z-v).toFixed(4)}):"<p>No matches. See the other paths above.</p>")+(r.near.length?'<h3>Just out of reach (within 0.05)</h3>'+li(r.near.slice(0,10),function(v){return"cut-off "+v.toFixed(4)}):"")+'<p class="nt">Cut-offs change every year. NQC and subject requirements also matter. Confirm with the UGC.</p>'};
var cq=document.getElementById("cq"),cs=document.getElementById("cs"),cl=document.getElementById("cl"),cm=document.getElementById("cm");
cs.innerHTML='<option value="">All streams</option>'+ST.map(function(x){return"<option>"+x+"</option>"}).join("");
function lst(){var q=cq.value.toLowerCase(),n=0,h="";FW.c.forEach(function(r){if(!okStream(r[3],cs.value)||(q&&(r[1]+" "+r[2]).toLowerCase().indexOf(q)<0)||n>=30)return;n++;
var i=FW.i[r[4]]||["","","",""],z=r[7].filter(function(v){return v!=null});
h+="<details><summary><b>"+tc(r[1])+"</b> · "+esc(r[2])+"</summary><p><b>Stream:</b> "+esc(r[3])+" · <b>Code:</b> "+esc(r[4])+" · <b>Intake:</b> "+esc(i[2]||"n/a")+"</p><p><b>2025/26 cut-offs:</b> "+(z.length?Math.min.apply(0,z).toFixed(4)+" to "+Math.max.apply(0,z).toFixed(4)+" by district":"none")+(r[5]?" (all-island merit)":"")+(r[6]?" · aptitude test":"")+"</p><p><b>A/L requirements:</b> "+esc(i[3]||"See the UGC handbook")+"</p></details>"});
cl.innerHTML=h||"<p>No courses found.</p>";cm.textContent=n>=30?"Showing the first 30. Type more letters to narrow.":""}
cq.oninput=lst;cs.onchange=lst;lst()}
