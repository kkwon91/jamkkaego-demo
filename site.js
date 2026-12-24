(function(){var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)'),press=function(g,b){g.forEach(function(x){x.setAttribute('aria-pressed',x===b)})},ease=function(){return calm.matches?'instant':'smooth'};
// 공지 기간
var today=new Date(Date.now()+9*36e5).toISOString().slice(0,10);
all('.notice').forEach(function(n){if((n.dataset.from&&today<n.dataset.from)||(n.dataset.to&&today>n.dataset.to))n.remove()});
// 휴대폰 메뉴: 고르거나 바깥을 누르면 닫힘
var mm=$('.m-menu');if(mm)document.addEventListener('click',function(e){if(mm.open&&(!mm.contains(e.target)||e.target.closest('.m-menu a')))mm.open=false}),document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mm.open){mm.open=false;$('summary',mm).focus()}});
// 첫 사진 물 위로 올라오는 김. 사진을 바꾸거나 움직임 줄이기를 켰거나 WebGL 이 없으면 사진만 보인다
(function(){var h=$('.hero>img');if(!h||calm.matches||!/pool-night/.test(h.getAttribute('src')))return;var c=document.createElement('canvas');c.width=800;c.height=Math.round(800*h.getAttribute('height')/h.getAttribute('width'));c.setAttribute('aria-hidden','true');
var g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!g)return;
var sh=function(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);g.attachShader(P,o)},P=g.createProgram();
sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}');
sh(g.FRAGMENT_SHADER,'#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 v;uniform float t;uniform sampler2D m;'
+'float r(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}'
+'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}'
+'float b(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}'
+'float w(vec2 q,float k,float u){vec2 p=vec2(q.x*7.*k+sin(q.y*9.+t*.25)*.18,q.y*4.6*k+t*u+40.);vec2 d=vec2(b(p*.8+vec2(0.,t*.05)),b(p*.8+vec2(5.2,1.3-t*.04)))-.47;return smoothstep(.34,.72,b(p+d*2.4));}'
+'void main(){float k=texture2D(m,v).r;if(k<.01){gl_FragColor=vec4(0.);return;}vec2 q=vec2(v.x*1.546,v.y);float s=w(q,1.,.3)*.62+w(q+3.7,1.9,.52)*.38;s*=.55+.75*n(vec2(q.x*2.2+t*.06,t*.11));float a=clamp(s*pow(k,.62)*1.5,0.,.66);gl_FragColor=vec4(mix(vec3(.80,.82,.97),vec3(.78,.93,1.),k)*a,a);}');
g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
var u=g.getUniformLocation(P,'t'),im=new Image,see=true,on=0,last=0,T=20,ok=true,run=function(x){on=0;if(!see||document.hidden||!ok||calm.matches){last=0;return}if(!last||x-last>31){T+=last?Math.min(.1,(x-last)/1e3):0;last=x;g.uniform1f(u,T);g.drawArrays(g.TRIANGLES,0,3)}go()},go=function(){if(!on)on=requestAnimationFrame(run)};
im.onload=function(){g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]].forEach(function(z){g.texParameteri(g.TEXTURE_2D,z[0],z[1])});
h.after(c);new IntersectionObserver(function(e){see=e[0].isIntersecting;if(see)go()}).observe(c);document.addEventListener('visibilitychange',go);calm.addEventListener('change',function(){c.hidden=calm.matches;go()});c.addEventListener('webglcontextlost',function(){ok=false;c.remove()});go();setTimeout(function(){c.classList.add('on')},60)};
im.src=h.getAttribute('src').replace(/pool-night.*$/,'steam.webp')})();
// 사진 넘기기: 밀기, 화살표 단추, 방향키
all('.galbox').forEach(function(b){var t=$('.track',b),im=all('img',t),cap=$('.cap',b).children,p=$('.prev',b),n=$('.next',b);if(!p)return;
var at=function(){return Math.round(t.scrollLeft/(t.clientWidth||1))},to=function(d){t.scrollTo({left:(at()+d)*t.clientWidth,behavior:ease()})};
p.onclick=function(){to(-1)};n.onclick=function(){to(1)};t.onkeydown=function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();to(d)}};
t.addEventListener('scroll',function(){var i=Math.min(at(),im.length-1);p.disabled=i<1;n.disabled=i>im.length-2;cap[0].textContent=im[i].dataset.cap;cap[1].textContent=(i+1)+' / '+im.length},{passive:true})});
// 돔: 안에서, 걷은 날, 밤 조명
all('.seg').forEach(function(s){var w=s.closest('.dome'),B=all('button',s);B.forEach(function(b,i){b.onclick=function(){press(B,b);all('.stage img',w).forEach(function(m,j){m.classList.toggle('on',i===j)});all('[data-s]',w).forEach(function(q,j){q.hidden=i!==j})}})});
// 객실 거르기. 놀이시설을 고르면 놀이시설 사진으로 바뀜
var list=$('#list'),chips=all('#chips button');
var draw=function(f){if(!list)return;press(chips,chips.filter(function(b){return b.dataset.f===f})[0]);list.className=f==='all'?'':'few';all('.room',list).forEach(function(r){r.hidden=!(f==='all'||(f==='play'?r.dataset.p==='1':r.dataset.g===f));var g=$('.gp',r);if(g){g.hidden=f!=='play';$('.gm',r).hidden=f==='play'}})};
chips.forEach(function(b){b.onclick=function(){draw(b.dataset.f)}});
// 배치도: 스크롤 위치가 장면을 정하고, 건물을 누르면 그 건물로 다가감
var map=$('#map');if(map){var view=$('.view'),cam=$('.cam'),panel=$('.panel'),sky=$('.sky'),top=$('.top'),slim=matchMedia('(max-width:640px),(max-width:960px) and (orientation:portrait)'),step=0,unit=null,BOX={},SET=[[],[],[],[]],CAT={};
all('.pin').forEach(function(p){var k=p.dataset.u,c=+p.dataset.set;BOX[k]=p.dataset.b.split(',').map(Number);CAT[k]=c;SET[c].push(k)});
var fit=function(){var W=view.clientWidth,H=view.clientHeight,wide=!slim.matches,base=Math.max(W,H*2816/1690),bh=base*1690/2816;cam.style.width=base+'px';
var L=wide&&step&&(step<3||unit==='dome')?panel.offsetLeft+panel.offsetWidth+30:0,on=unit?[unit]:SET[step],s=1,x=(W-base)/2,y=(H-bh)/2,lim=Math.min,big=Math.max;
if(on.length){var b=on.map(function(k){return BOX[k]}),g=function(f,h){return f.apply(null,b.map(h))},x0=g(lim,function(q){return q[0]})/100*base,y0=g(lim,function(q){return q[1]})/100*bh,x1=g(big,function(q){return q[0]+q[2]})/100*base,y1=g(big,function(q){return q[1]+q[3]})/100*bh;
s=big(1,lim(unit?2.5:3,(W-L)*.86/(x1-x0),H*(wide?.66:.62)/(y1-y0)));if(!wide&&unit)s=lim(4.2,W*.6/(x1-x0),H*.58/(y1-y0));x=L+(W-L)/2-(x0+x1)/2*s;y=H*(wide?.55:.6)-(y0+y1)/2*s}
x=lim(0,big(W-base*s,x));y=lim(0,big(H-bh*s,y));cam.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';cam.style.setProperty('--k',1/s)};
var show=function(){panel.classList.toggle('right',unit==='summer');var on=unit?[unit]:SET[step];map.classList.toggle('pick',step>0);all('.cam [data-u]').forEach(function(e){e.classList.toggle('on',on.indexOf(e.dataset.u)>=0)});
all('.tabs button').forEach(function(b,i){b.setAttribute('aria-pressed',i===step)});all('[data-say]').forEach(function(d){d.hidden=!!unit||+d.dataset.say!==step});all('[data-unit]').forEach(function(d){d.hidden=d.dataset.unit!==unit});
all('.units').forEach(function(d){d.hidden=+d.dataset.units!==step});all('.units button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.u===unit)});fit()};
var still=function(){return map.classList.contains('still')},range=function(){return map.offsetHeight-sky.offsetHeight};
var go=function(c,u,far){step=c;unit=u||null;if(!still())scrollTo({top:map.getBoundingClientRect().top+scrollY-top.offsetHeight+range()*c/3,behavior:'instant'});else if(far)map.scrollIntoView();show()};
var seen=function(){if(still())return;var n=Math.max(0,Math.min(3,Math.round((top.offsetHeight-map.getBoundingClientRect().top)/range()*3)));if(n!==step){step=n;unit=null;show()}};
var lastW=0,mode=function(){if(innerWidth!==lastW){lastW=innerWidth;map.classList.toggle('still',calm.matches||innerHeight<600)}seen();fit()};
all('.tabs button').forEach(function(b){b.onclick=function(){go(+b.dataset.t)}});all('.cam polygon,.pin').forEach(function(e){e.addEventListener('click',function(){go(CAT[e.dataset.u],e.dataset.u)})});
all('.units button').forEach(function(b){b.onclick=function(){go(step,b.dataset.u===unit?null:b.dataset.u)}});
all('[data-card]').forEach(function(a){a.onclick=function(e){e.preventDefault();draw('all');$('#room-'+a.dataset.card).scrollIntoView({behavior:ease()})}});
all('[data-go]').forEach(function(a){a.onclick=function(e){e.preventDefault();go(CAT[a.dataset.go],a.dataset.go,1)}});
var ask=function(){var k=new URLSearchParams(location.search).get('map');if(k&&k in CAT)go(CAT[k],k,1)};
addEventListener('scroll',seen,{passive:true});addEventListener('resize',mode);mode();show();ask();if(document.readyState!=='complete')addEventListener('load',ask,{once:true});
// 보고 있는 구간을 메뉴에 표시
var io=new IntersectionObserver(function(es){es.forEach(function(e){var a=$('.top nav a[href="#'+e.target.id+'"]');if(a)e.isIntersecting?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})},{rootMargin:'-45% 0px -54% 0px'});all('main section[id]').forEach(function(s){io.observe(s)})}
// 계곡 영상: 화면에 보일 때만 재생
all('.leaf').forEach(function(l){var v=$('video',l),b=$('button',l),play=!calm.matches,say=function(){b.textContent=play?'영상 멈춤':'영상 재생'};say();
b.onclick=function(){play=!play;play?v.play():v.pause();say()};new IntersectionObserver(function(e){e[0].isIntersecting&&play?v.play().catch(function(x){if(x.name!=='AbortError'){play=false;say()}}):v.pause()}).observe(v)});
// 주소 복사
all('[data-copy]').forEach(function(b){b.onclick=function(){var t='주소 복사',d=function(x){b.textContent=x;setTimeout(function(){b.textContent=t},2000)};try{navigator.clipboard.writeText(b.dataset.copy).then(function(){d('복사했어요')},function(){d('주소를 길게 눌러 복사해 주세요')})}catch(e){d('주소를 길게 눌러 복사해 주세요')}}});
// 방문 통계: 이름·IP 없이 쪽과 경로만
var send=function(u,d){try{void 0}catch(e){}};
if(location.protocol!=='file:'){var sid='';try{sid=sessionStorage.sid||(sessionStorage.sid=Math.random().toString(36).slice(2)+Date.now().toString(36))}catch(e){}
send('/api/hit',{p:location.pathname,s:sid,r:document.referrer,u:new URLSearchParams(location.search).get('utm_source')||''});
document.addEventListener('click',function(e){var a=e.target.closest('[data-c]');if(a)send('/api/click',{p:location.pathname,k:a.dataset.c})})}
})();
