(function(){var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
// 공지 기간
var today=new Date(Date.now()+9*36e5).toISOString().slice(0,10);
all('.notice').forEach(function(n){if((n.dataset.from&&today<n.dataset.from)||(n.dataset.to&&today>n.dataset.to))n.remove()});
// 객실 고르기
if($('#board')){var B=all('.pin'),cur='lapami';$('#board').classList.add('on');
var over='';var show=function(k){cur=k;all('[data-card]').forEach(function(c){c.hidden=c.dataset.card!==k});all('#board [data-k]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)})};
var run=function(){var n=+$('#n').value,o=$('#own').checked,p=$('#play').checked,ok=B.filter(function(b){return +b.dataset.m>=n&&(!o||b.dataset.o==='1')&&(!p||b.dataset.p==='1')}).map(function(b){return b.dataset.k});
all('#board [data-k]').forEach(function(b){b.classList.toggle('off',ok.indexOf(b.dataset.k)<0)});
var ask=B.filter(function(b){return b.dataset.ask&&+b.dataset.m<n&&(!o||b.dataset.o==='1')&&(!p||b.dataset.p==='1')}).map(function(b){return b.textContent});over=ok.length?n+'명이 묵을 수 있는 객실 '+ok.length+'곳'+(ask.length?', '+ask.join(', ')+'는 전화로 확인':''):'맞는 객실이 없습니다. 전화로 물어봐 주세요';$('#cnt').textContent=over;if(ok.length&&ok.indexOf(cur)<0)show(ok[0])};
all('#board [data-k]').forEach(function(b){b.onclick=function(){show(b.dataset.k);$('#cnt').textContent=b.classList.contains('off')?b.textContent+'는 고르신 조건과 맞지 않습니다':over}});['n','own','play'].forEach(function(i){$('#'+i).onchange=run});$('#pick').onsubmit=function(){return false};show(cur);run()}
all('[data-copy]').forEach(function(b){b.onclick=function(){navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='복사했습니다'})}});
// 방문 통계: 이름·IP 없이 쪽과 경로만
var send=function(u,d){try{void 0}catch(e){}};
if(location.protocol!=='file:'){var sid='';try{sid=sessionStorage.sid||(sessionStorage.sid=Math.random().toString(36).slice(2)+Date.now().toString(36))}catch(e){}
send('/api/hit',{p:location.pathname,s:sid,r:document.referrer,u:new URLSearchParams(location.search).get('utm_source')||''});
document.addEventListener('click',function(e){var a=e.target.closest('[data-c]');if(a)send('/api/click',{p:location.pathname,k:a.dataset.c})})}
})();
