(function(){
var _s=document.createElement("script");_s.src="site.js";document.body.appendChild(_s);
function n(x){return (Math.round(x*100)/100).toLocaleString("en-US")}
function pm(a,r,y){var q=r/1200,k=y*12;return q?a*q/(1-Math.pow(1+q,-k)):a/k}
var T={
discount:{k:"Sale price",f:[["p","Original price",100],["d","Discount, %",25]],c:function(v,m){var s=v.p*v.d/100;return [m(v.p-s),["You save",m(s)],["Discount",n(v.d)+"%"]]}},
tip:{k:"Each person pays",f:[["b","Bill amount",80],["t","Tip, %",15],["q","People",2]],c:function(v,m){var t=v.b*v.t/100;return [m((v.b+t)/Math.max(v.q,1)),["Tip",m(t)],["Total bill",m(v.b+t)]]}},
vat:{k:"Price with VAT",f:[["p","Price without VAT",100],["r","VAT or sales tax, %",20]],c:function(v,m){return [m(v.p*(1+v.r/100)),["Tax amount",m(v.p*v.r/100)],["Rate",n(v.r)+"%"]]}},
percent:{cur:false,k:"X% of Y",f:[["x","Percent (X)",15],["y","Number (Y)",200]],c:function(v){return [n(v.x*v.y/100),["Y plus X%",n(v.y*(1+v.x/100))],["Y minus X%",n(v.y*(1-v.x/100))]]}},
bmi:{cur:false,k:"Your BMI",f:[["w","Weight, kg",70],["h","Height, cm",175]],c:function(v){var hm=v.h/100,b=v.w/(hm*hm),c=b<18.5?"Underweight":b<25?"Normal":b<30?"Overweight":"Obesity";return [n(Math.round(b*10)/10),["Category",c],["Healthy weight",n(18.5*hm*hm)+"\u2013"+n(24.9*hm*hm)+" kg"]]}},
auto:{k:"Monthly payment",f:[["p","Vehicle price",30000],["d","Down payment",5000],["r","Annual interest rate, %",6.5],["y","Term, years",5]],c:function(v,m){var l=v.p-v.d,p=pm(l,v.r,v.y);return [m(p),["Loan amount",m(l)],["Total interest",m(p*v.y*12-l)]]}},
sal2h:{k:"Hourly wage",f:[["s","Yearly salary",60000],["h","Hours per week",40],["w","Weeks per year",52]],c:function(v,m){return [m(v.s/(v.h*v.w)),["Per month",m(v.s/12)],["Per week",m(v.s/52)]]}},
h2sal:{k:"Yearly salary",f:[["r","Hourly wage",25],["h","Hours per week",40],["w","Weeks per year",52]],c:function(v,m){return [m(v.r*v.h*v.w),["Per month",m(v.r*v.h*v.w/12)],["Per week",m(v.r*v.h)]]}},
roi:{k:"Return on investment",f:[["i","Amount invested",10000],["e","Final value",15000],["y","Years held",3]],c:function(v,m){return [n((v.e-v.i)/v.i*100)+"%",["Profit",m(v.e-v.i)],["Per year",n((Math.pow(v.e/v.i,1/v.y)-1)*100)+"%"]]}},
margin:{k:"Profit margin",f:[["c","Cost",60],["r","Selling price",100]],c:function(v,m){return [n((v.r-v.c)/v.r*100)+"%",["Markup",n((v.r-v.c)/v.c*100)+"%"],["Profit",m(v.r-v.c)]]}}
};
var app=document.getElementById("app"),t=T[app.dataset.t];
var h='<section class="result" aria-live="polite"><div class="k">'+t.k+'</div><div class="big notranslate" id="main">0</div><div class="three notranslate" style="grid-template-columns:1fr 1fr"><div><b id="a">0</b><span id="al"></span></div><div><b id="b">0</b><span id="bl"></span></div></div></section><div id="ad-slot"></div><fieldset><legend>Your numbers</legend>';
if(t.cur!==false)h+='<label for="cur">Currency</label><select id="cur"><option value="USD">USD ($)</option><option value="EUR">EUR (\u20ac)</option><option value="GBP">GBP (\u00a3)</option><option value="AED">AED</option><option value="UZS">UZS (so\u2019m)</option></select>';
h+='<div class="row">';
t.f.forEach(function(x){h+='<div><label for="'+x[0]+'">'+x[1]+'</label><input id="'+x[0]+'" type="number" inputmode="decimal" value="'+x[2]+'"></div>'});
h+='</div></fieldset><p class="note"><a href="index.html">All calculators</a> \u00b7 <a href="freelance-rate-calculator.html">Freelance hourly rate</a> \u00b7 <a href="privacy.html">Privacy policy</a></p><p class="note">Estimates only, not financial, tax or medical advice.</p>';
app.innerHTML=h;
var cur=document.getElementById("cur");
function m(x){var c=cur?cur.value:"USD";try{return new Intl.NumberFormat("en-US",{style:"currency",currency:c,maximumFractionDigits:c==="UZS"?0:2}).format(x)}catch(e){return n(x)+" "+c}}
function bad(s){s=String(s);return s.indexOf("NaN")>=0||s.indexOf("Infinity")>=0?"\u2014":s}
function calc(){
var v={};t.f.forEach(function(x){var q=parseFloat(document.getElementById(x[0]).value);v[x[0]]=isFinite(q)?q:0});
var o=t.c(v,m);
document.getElementById("main").textContent=bad(o[0]);
[1,2].forEach(function(i){var id=i===1?"a":"b";document.getElementById(id).textContent=bad(o[i][1]);document.getElementById(id+"l").textContent=o[i][0]});
}
t.f.forEach(function(x){document.getElementById(x[0]).addEventListener("input",calc)});
if(cur)cur.addEventListener("change",calc);
calc();
})();
