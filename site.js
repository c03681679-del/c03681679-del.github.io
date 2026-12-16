(function(){
var L=[["en","English"],["ru","Русский"],["uz","O‘zbek"],["tr","Türkçe"],["es","Español"],["fr","Français"],["de","Deutsch"],["pt","Português"],["ar","العربية"],["zh-CN","中文"],["hi","हिन्दी"],["id","Indonesia"]];
var mt=document.cookie.match(/googtrans=\/[^\/]+\/([^;]+)/),cur=mt?mt[1]:"en";
var bar=document.createElement("div");bar.className="bar";
bar.innerHTML='<a class="logo notranslate" href="index.html">Rate<i>Kit</i></a><select class="lang notranslate" aria-label="Language">'+L.map(function(l){return '<option value="'+l[0]+'"'+(l[0]===cur?' selected':'')+'>'+l[1]+'</option>'}).join("")+'</select>';
var mn=document.querySelector("main");if(!mn)return;mn.insertBefore(bar,mn.firstChild);
bar.querySelector("select").onchange=function(){var v=this.value;document.cookie=v==="en"?"googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/":"googtrans=/en/"+v+";path=/";location.reload()};
if(cur!=="en"){window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:L.slice(1).map(function(l){return l[0]}).join(","),autoDisplay:false},"gt")};var d=document.createElement("div");d.id="gt";d.style.display="none";document.body.appendChild(d);var s=document.createElement("script");s.src="https://translate.google.com/translate_a/element.js?cb=gtInit";document.body.appendChild(s)}
})();
