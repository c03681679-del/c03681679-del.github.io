(function(){
var _s=document.createElement("script");_s.src="site.js";document.body.appendChild(_s);
var P=[["freelance-rate-calculator.html","Freelance"],["designer.html","Designer"],["developer.html","Developer"],["writer.html","Writer"],["translator.html","Translator"],["photographer.html","Photographer"],["video-editor.html","Video editor"],["virtual-assistant.html","Virtual assistant"],["consultant.html","Consultant"]];
var app=document.getElementById("app"),d=app.dataset;
function f(id,l,val){return '<div><label for="'+id+'">'+l+'</label><input id="'+id+'" type="number" inputmode="decimal" value="'+val+'"></div>'}
var nav=P.map(function(p){return '<a href="'+p[0]+'">'+p[1]+' rate</a>'}).join(" \u00b7 ");
app.innerHTML='<section class="result" aria-live="polite"><div class="k">Your minimum hourly rate</div><div class="big notranslate" id="hourly">0</div><div class="three notranslate"><div><b id="daily">0</b><span>per day</span></div><div><b id="monthly">0</b><span>per month</span></div><div><b id="yearly">0</b><span>per year, before tax</span></div></div></section>'
+'<div id="ad-slot"></div>'
+'<fieldset><legend>Money</legend><label for="cur">Currency</label><select id="cur"><option value="USD">USD ($)</option><option value="EUR">EUR (\u20ac)</option><option value="GBP">GBP (\u00a3)</option><option value="AED">AED</option><option value="UZS">UZS (so\u2019m)</option></select><div class="row">'+f("net","Income you want per year (after tax)",d.net)+f("exp","Business costs per year",d.exp)+f("tax","Tax rate, %",d.tax)+'</div></fieldset>'
+'<fieldset><legend>Time</legend><div class="row">'+f("hpw","Working hours per week",d.hpw)+f("off","Weeks off per year",d.off)+f("bill","Billable share of hours, %",d.bill)+'</div></fieldset>'
+'<section class="tips"><h2>Why billable share matters</h2><p>Finding clients, sending invoices and answering emails is unpaid. Most freelancers bill only 50\u201370% of the hours they work, so the rate has to cover the rest.</p><h2>How this is calculated</h2><p>Required income before tax = (desired net income + business costs) \u00f7 (1 \u2212 tax rate). That amount is divided by the hours you can actually bill in a year.</p></section>'
+'<p class="note"><b>More calculators:</b><br>'+nav+'</p><p class="note"><a href="index.html">All calculators</a> \u00b7 <a href="privacy.html">Privacy policy</a></p><p class="note">An estimate only, not tax or financial advice. Tax rules differ by country.</p>';
function v(id){var n=parseFloat(document.getElementById(id).value);return isFinite(n)?n:0}
var cur=document.getElementById("cur");
function fmt(n){var c=cur.value;try{return new Intl.NumberFormat("en-US",{style:"currency",currency:c,maximumFractionDigits:c==="UZS"?0:2}).format(n)}catch(e){return Math.round(n).toLocaleString("en-US")+" "+c}}
function calc(){
var t=Math.min(v("tax"),95)/100;
var gross=(v("net")+v("exp"))/(1-t);
var hours=v("hpw")*Math.max(52-v("off"),0)*Math.min(v("bill"),100)/100;
var rate=hours>0?gross/hours:0;
var perDay=rate*(v("hpw")/5)*(v("bill")/100);
document.getElementById("hourly").textContent=hours>0?fmt(rate):"\u2014";
document.getElementById("daily").textContent=hours>0?fmt(perDay):"\u2014";
document.getElementById("monthly").textContent=fmt(gross/12);
document.getElementById("yearly").textContent=fmt(gross);
}
["net","exp","tax","hpw","off","bill"].forEach(function(id){document.getElementById(id).addEventListener("input",calc)});
cur.addEventListener("change",calc);
calc();
})();
