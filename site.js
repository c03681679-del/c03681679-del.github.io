(function(){
var L=[["en","English"],["ru","Русский"],["uz","O‘zbek"],["tr","Türkçe"],["es","Español"],["fr","Français"],["de","Deutsch"],["pt","Português"],["ar","العربية"],["zh-CN","中文"],["hi","हिन्दी"],["id","Indonesia"]];
var NV=[["index.html","Home"],["currency-converter.html","Currency"],["gold-price.html","Gold"],["exchange-rates.html","Rates"],["loan-payment-calculator.html","Loans"],["freelance-rate-calculator.html","Freelance"]];
var mt=document.cookie.match(/googtrans=\/[^\/]+\/([^;]+)/),cur=mt?mt[1]:"en";
var st=document.createElement("style");st.textContent=".nav{display:flex;gap:8px;overflow-x:auto;margin:-6px 0 18px;padding-bottom:4px}.nav a{white-space:nowrap;padding:6px 13px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);text-decoration:none;font-size:.82rem;font-weight:700}.nav a.on{background:var(--acc);color:var(--on);border-color:var(--acc)}";document.head.appendChild(st);
var p=location.pathname.split("/").pop()||"index.html";
var bar=document.createElement("div");bar.className="bar";
bar.innerHTML='<a class="logo notranslate" href="index.html">Rate<i>Kit</i></a><select class="lang notranslate" aria-label="Language">'+L.map(function(l){return '<option value="'+l[0]+'"'+(l[0]===cur?' selected':'')+'>'+l[1]+'</option>'}).join("")+'</select>';
var nav=document.createElement("nav");nav.className="nav";
nav.innerHTML=NV.map(function(x){return '<a href="'+x[0]+'"'+(x[0]===p?' class="on"':'')+'>'+x[1]+'</a>'}).join("");
var mn=document.querySelector("main");if(!mn)return;mn.insertBefore(nav,mn.firstChild);mn.insertBefore(bar,mn.firstChild);
bar.querySelector("select").onchange=function(){var v=this.value;document.cookie=v==="en"?"googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/":"googtrans=/en/"+v+";path=/";location.reload()};
if(cur!=="en"){window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:L.slice(1).map(function(l){return l[0]}).join(","),autoDisplay:false},"gt")};var d=document.createElement("div");d.id="gt";d.style.display="none";document.body.appendChild(d);var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=gtInit";document.body.appendChild(s)}
})();
