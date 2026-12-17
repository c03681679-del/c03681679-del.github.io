(function(){
var _s=document.createElement("script");_s.src="site.js";document.body.appendChild(_s);
var CDN="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/",FB="https://latest.currency-api.pages.dev/v1/";
function J(p){return fetch(CDN+p).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return fetch(FB+p).then(function(r){if(!r.ok)throw 0;return r.json()})})}
var FIAT={};"aed afn all amd ang aoa ars aud awg azn bam bbd bdt bgn bhd bif bmd bnd bob brl bsd btn bwp byn bzd cad cdf chf clp cny cop crc cup cve czk djf dkk dop dzd egp ern etb eur fjd fkp gbp gel ghs gip gmd gnf gtq gyd hkd hnl htg huf idr ils inr iqd irr isk jmd jod jpy kes kgs khr kmf kpw krw kwd kyd kzt lak lbp lkr lrd lsl lyd mad mdl mga mkd mmk mnt mop mru mur mvr mwk mxn myr mzn nad ngn nio nok npr nzd omr pab pen pgk php pkr pln pyg qar ron rsd rub rwf sar sbd scr sdg sek sgd shp sle sll sos srd ssp stn svc syp szl thb tjs tmt tnd top try ttd twd tzs uah ugx usd uyu uzs ves vnd vuv wst xaf xcd xof xpf yer zar zmw".split(" ").forEach(function(c){FIAT[c]=1});
var MT={xau:"Gold",xag:"Silver",xpt:"Platinum",xpd:"Palladium"};
var POP="usd eur gbp uzs rub kzt try aed cny jpy xau btc eth".split(" ");
var PC="usd eur gbp rub uzs kzt try aed cny xau btc".split(" ");
var names={},codes=[],cache={},tick=null;
function g(id){return document.getElementById(id)}
function E(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function lab(c){return MT[c]?MT[c]+" (troy ounce)":(names[c]||c.toUpperCase())}
function K(c){return MT[c]?"m":FIAT[c]?"f":"c"}
function tm(){return new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
function N(x){var a=Math.abs(x);if(!isFinite(x))return "\u2014";if(a>=1000)return x.toLocaleString("en-US",{maximumFractionDigits:2});if(a>=1)return x.toLocaleString("en-US",{maximumFractionDigits:4});if(a===0)return "0";return x.toLocaleString("en-US",{maximumSignificantDigits:5})}
function R(c){return cache[c]||(cache[c]=J("currencies/"+c+".min.json").catch(function(e){delete cache[c];throw e}))}
var app=g("app"),m=app.dataset.m;
var st=document.createElement("style");st.textContent=".amt{font-size:1.6rem;padding:14px 16px}.chips{display:flex;flex-wrap:wrap;margin:2px 0 10px}.chips .chip{margin:0 8px 8px 0}";document.head.appendChild(st);
var foot='<p class="note"><a href="index.html">All tools</a> \u00b7 <a href="currency-converter.html">Currency converter</a> \u00b7 <a href="exchange-rates.html">All exchange rates</a> \u00b7 <a href="gold-price.html">Gold price</a> \u00b7 <a href="privacy.html">Privacy policy</a></p><p class="note">Rates are indicative mid-market values from a free public dataset, not bank or exchange quotes. Check your bank or broker before you exchange money or trade.</p>';
function fill(sel,q,keep,only){q=(q||"").trim().toLowerCase();var h="",n=0;codes.forEach(function(c){if(only&&K(c)!=="f")return;var l=lab(c);if(q&&c.indexOf(q)<0&&l.toLowerCase().indexOf(q)<0)return;if(n++<400)h+='<option value="'+c+'">'+c.toUpperCase()+" \u2014 "+E(l)+"</option>"});sel.innerHTML=h||'<option value="">No match</option>';if(keep&&sel.querySelector('option[value="'+keep+'"]'))sel.value=keep}
function chips(id){return '<div class="chips" id="'+id+'">'+PC.map(function(c){return '<button type="button" class="chip" data-c="'+c+'">'+(c==="xau"?"Gold":c.toUpperCase())+'</button>'}).join("")+'</div>'}
function mark(box,v){[].forEach.call(box.children,function(b){b.className="chip"+(b.dataset.c===v?" on":"")})}
function conv(){
app.innerHTML='<section class="result" aria-live="polite"><div class="k" id="k">Result</div><div class="big sm notranslate" id="main">\u2026</div><div class="three notranslate" style="grid-template-columns:1fr"><div><b id="a"></b><span id="al"></span></div></div></section><div id="ad-slot"></div>'
+'<fieldset><legend>1. Amount</legend><input id="amt" class="amt" type="number" inputmode="decimal" value="1" aria-label="Amount"></fieldset>'
+'<fieldset><legend>2. From</legend>'+chips("c1")+'<select id="f" aria-label="From currency"></select><input id="s1" type="search" placeholder="Or search: euro, som, gold, bitcoin"></fieldset>'
+'<button class="btn" id="sw" type="button">\u21c5 Swap</button>'
+'<fieldset style="margin-top:12px"><legend>3. To</legend>'+chips("c2")+'<select id="t" aria-label="To currency"></select><input id="s2" type="search" placeholder="Or search"></fieldset><p class="note" id="info"></p>'+foot;
var F=g("f"),T=g("t"),A=g("amt"),C1=g("c1"),C2=g("c2");
fill(F,"",app.dataset.from||"usd");fill(T,"",app.dataset.to||"eur");
function run(){var f=F.value,t=T.value;mark(C1,f);mark(C2,t);if(!f||!t)return;R(f).then(function(d){var r=d[f][t],amt=parseFloat(A.value)||0;g("k").textContent=N(amt)+" "+f.toUpperCase()+" equals";g("main").textContent=N(amt*r)+" "+t.toUpperCase();g("a").textContent="1 "+f.toUpperCase()+" = "+N(r)+" "+t.toUpperCase();g("al").textContent="1 "+t.toUpperCase()+" = "+N(1/r)+" "+f.toUpperCase();g("info").textContent="Rates date: "+d.date+". Checked at "+tm()+". Refreshes every 10 minutes."}).catch(function(){g("main").textContent="\u2014";g("info").textContent="Could not load rates. Please try again."})}
g("s1").oninput=function(){fill(F,this.value,F.value);run()};
g("s2").oninput=function(){fill(T,this.value,T.value);run()};
function pick(box,sel,si){box.onclick=function(e){var c=e.target.dataset&&e.target.dataset.c;if(!c)return;g(si).value="";fill(sel,"",c);run()}}
pick(C1,F,"s1");pick(C2,T,"s2");
F.onchange=T.onchange=run;A.oninput=run;
g("sw").onclick=function(){var f=F.value,t=T.value;g("s1").value="";g("s2").value="";fill(F,"",t);fill(T,"",f);run()};
tick=run;run()}
function tab(){
app.innerHTML='<div id="ad-slot"></div><fieldset><legend>Exchange rates</legend><label for="base">1. Choose a base currency</label><select id="base"></select><label for="q">2. Search the list (optional)</label><input id="q" type="search" placeholder="gold, bitcoin, som, euro"><div id="chips"><button class="chip on" data-k="">All</button><button class="chip" data-k="f">Currencies</button><button class="chip" data-k="m">Metals</button><button class="chip" data-k="c">Crypto &amp; other</button></div></fieldset><p class="note" id="info"></p><div style="overflow-x:auto"><table id="tb" class="notranslate"></table></div>'+foot;
var B=g("base"),Q=g("q"),k="",data=null,db="";
fill(B,"",app.dataset.base||"usd");
function draw(){if(!data)return;var b=db,q=Q.value.trim().toLowerCase(),h='<tr><th>Currency</th><th>1 '+b.toUpperCase()+' =</th><th>1 unit =</th></tr>',n=0;codes.forEach(function(c){if(c===b||(k&&K(c)!==k))return;var l=lab(c);if(q&&c.indexOf(q)<0&&l.toLowerCase().indexOf(q)<0)return;var x=data[b][c];if(!x||n++>=500)return;h+='<tr><td><b>'+c.toUpperCase()+'</b> '+E(l)+'</td><td>'+N(x)+'</td><td>'+N(1/x)+'</td></tr>'});g("tb").innerHTML=h;g("info").textContent="Rates date: "+data.date+". Checked at "+tm()+". Refreshes every 10 minutes. Showing up to 500 rows."}
function load(){var b=B.value;if(!b)return;R(b).then(function(d){data=d;db=b;draw()}).catch(function(){g("info").textContent="Could not load rates. Please try again."})}
B.onchange=load;Q.oninput=draw;
g("chips").onclick=function(e){var t=e.target;if(t.dataset&&t.dataset.k!==undefined){k=t.dataset.k;[].forEach.call(this.children,function(c){c.className="chip"+(c===t?" on":"")});draw()}};
tick=load;load()}
function gold(){
app.innerHTML='<section class="result" aria-live="polite"><div class="k">Gold price per gram</div><div class="big sm notranslate" id="main">\u2026</div><div class="three notranslate" style="grid-template-columns:1fr 1fr"><div><b id="a"></b><span>per troy ounce</span></div><div><b id="b"></b><span>per kilogram</span></div></div></section><div id="ad-slot"></div><fieldset><legend>Currency</legend><label for="cur">Show prices in</label><select id="cur"></select></fieldset><p class="note" id="info"></p><div style="overflow-x:auto"><table id="tb" class="notranslate"></table></div><h2 style="font-size:1.05rem;margin:20px 0 4px">Gold by purity (per gram)</h2><div style="overflow-x:auto"><table id="kt" class="notranslate"></table></div>'+foot;
var C=g("cur");fill(C,"",app.dataset.cur||"usd",true);
function run(){var c=C.value;if(!c)return;var ms=["xau","xag","xpt","xpd"];Promise.all(ms.map(function(x){return R(x)})).then(function(a){var u=c.toUpperCase(),h='<tr><th>Metal</th><th>Per ounce</th><th>Per gram</th><th>Per kg</th></tr>';ms.forEach(function(mm,i){var x=a[i][mm][c];h+='<tr><td>'+MT[mm]+'</td><td>'+N(x)+'</td><td>'+N(x/31.1035)+'</td><td>'+N(x*32.1507)+'</td></tr>'});g("tb").innerHTML=h;var o=a[0].xau[c],gr=o/31.1035;g("main").textContent=N(gr)+" "+u;g("a").textContent=N(o)+" "+u;g("b").textContent=N(o*32.1507)+" "+u;var kt='<tr><th>Purity</th><th>Per gram</th></tr>';[[24,"24K (99.9%)"],[22,"22K"],[21,"21K"],[18,"18K"],[14,"14K"],[10,"10K"]].forEach(function(p){kt+='<tr><td>'+p[1]+'</td><td>'+N(gr*p[0]/24)+' '+u+'</td></tr>'});g("kt").innerHTML=kt;g("info").textContent="Prices in "+u+". Rates date: "+a[0].date+". Checked at "+tm()+". Refreshes every 10 minutes. Indicative values, not a jeweller or exchange quote."}).catch(function(){g("info").textContent="Could not load prices. Please try again."})}
C.onchange=run;tick=run;run()}
J("currencies.json").then(function(d){names=d;codes=Object.keys(d).filter(function(c){return /^[a-z0-9]+$/.test(c)});codes.sort(function(a,b){var x=POP.indexOf(a),y=POP.indexOf(b);x=x<0?99:x;y=y<0?99:y;return x-y||(a<b?-1:1)});if(m==="conv")conv();else if(m==="tab")tab();else gold();setInterval(function(){cache={};if(tick)tick()},600000)}).catch(function(){app.innerHTML='<p class="note">Could not load the currency list. Check your connection and reload the page.</p>'});
})();
