(function(){
var _s=document.createElement("script");_s.src="site.js";document.body.appendChild(_s);
var T={
loan:{k:"Monthly payment",f:[["amt","Loan amount",25000],["rate","Annual interest rate, %",7],["yrs","Term, years",5]],
c:function(v){var r=v.rate/1200,n=v.yrs*12,p=r?v.amt*r/(1-Math.pow(1+r,-n)):v.amt/n;return [p,["Total interest",p*n-v.amt],["Total paid",p*n]]}},
compound:{k:"Final balance",f:[["amt","Starting amount",5000],["mo","Monthly contribution",200],["rate","Annual interest rate, %",6],["yrs","Years",10]],
c:function(v){var r=v.rate/1200,n=v.yrs*12,g=Math.pow(1+r,n),fv=v.amt*g+(r?v.mo*(g-1)/r:v.mo*n),put=v.amt+v.mo*n;return [fv,["You contribute",put],["Interest earned",fv-put]]}},
goal:{k:"Save per month",f:[["tgt","Savings goal",20000],["amt","Already saved",1000],["rate","Annual interest rate, %",4],["yrs","Years to reach goal",3]],
c:function(v){var r=v.rate/1200,n=v.yrs*12,g=Math.pow(1+r,n),need=v.tgt-v.amt*g,m=need<=0?0:(r?need*r/(g-1):need/n),fv=v.amt*g+(r?m*(g-1)/r:m*n);return [m,["You contribute",v.amt+m*n],["Interest earned",fv-v.amt-m*n]]}}
};
var L=[["loan-payment-calculator.html","Loan payment"],["compound-interest-calculator.html","Compound interest"],["savings-goal-calculator.html","Savings goal"],["freelance-rate-calculator.html","Freelance hourly rate"]];
var app=document.getElementById("app"),t=T[app.dataset.t];
var h='<section class="result" aria-live="polite"><div class="k">'+t.k+'</div><div class="big notranslate" id="main">0</div><div class="three notranslate" style="grid-template-columns:1fr 1fr"><div><b id="a">0</b><span id="al"></span></div><div><b id="b">0</b><span id="bl"></span></div></div></section><div id="ad-slot"></div>';
h+='<fieldset><legend>Your numbers</legend><label for="cur">Currency</label><select id="cur"><option value="USD">USD ($)</option><option value="EUR">EUR (\u20ac)</option><option value="GBP">GBP (\u00a3)</option><option value="AED">AED</option><option value="UZS">UZS (so\u2019m)</option></select><div class="row">';
t.f.forEach(function(x){h+='<div><label for="'+x[0]+'">'+x[1]+'</label><input id="'+x[0]+'" type="number" inputmode="decimal" value="'+x[2]+'"></div>'});
h+='</div></fieldset><p class="note"><b>More calculators:</b><br>'+L.map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a>'}).join(" \u00b7 ")+'</p><p class="note"><a href="index.html">All calculators</a> \u00b7 <a href="privacy.html">Privacy policy</a></p><p class="note">Estimates only, not financial advice. Real offers may include fees, taxes and different compounding rules.</p>';
app.innerHTML=h;
var cur=document.getElementById("cur");
function fmt(n){var c=cur.value;try{return new Intl.NumberFormat("en-US",{style:"currency",currency:c,maximumFractionDigits:c==="UZS"?0:2}).format(n)}catch(e){return Math.round(n)+" "+c}}
function calc(){
var v={};t.f.forEach(function(x){var n=parseFloat(document.getElementById(x[0]).value);v[x[0]]=isFinite(n)?n:0});
var ok=v.yrs>0;
var o=ok?t.c(v):null;
document.getElementById("main").textContent=ok&&isFinite(o[0])?fmt(o[0]):"\u2014";
[1,2].forEach(function(i){var id=i===1?"a":"b";document.getElementById(id).textContent=ok&&isFinite(o[0])?fmt(o[i][1]):"\u2014";document.getElementById(id+"l").textContent=o?o[i][0]:""});
}
t.f.forEach(function(x){document.getElementById(x[0]).addEventListener("input",calc)});
cur.addEventListener("change",calc);
calc();
})();
