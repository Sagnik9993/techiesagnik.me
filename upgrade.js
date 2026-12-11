/* Techie Sagnik homepage upgrade. Load with: <script src="upgrade.js" defer></script> before </body> */
(function(){
'use strict';
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)};
var FAQ=[["How do I free up disk space on Windows?", "Press Win + R, type cleanmgr and press Enter to open Disk Cleanup. Choose the drive, tick temporary files and the Recycle Bin, then confirm. You can also type %temp% in the Run box to open the temp folder and delete files that are not in use."], ["What does sfc /scannow do?", "System File Checker scans protected Windows system files and repairs corrupted ones from a cached copy. Open Command Prompt as administrator, run sfc /scannow and wait for the scan to finish."], ["How do I flush the DNS cache on Windows?", "Open Command Prompt and run ipconfig /flushdns. It clears the DNS resolver cache, which can help when a website will not load after its address has changed."], ["How do I open the emoji panel on a Windows PC?", "Press the Windows key together with the period key (Win + .) to open the emoji, GIF and symbol panel in any text field."], ["What does Win + V do?", "Win + V opens clipboard history so you can paste items you copied earlier. The first time, Windows asks you to turn clipboard history on."]];

/* ---------- Boot upgrade: progress ring, percent, system chips ---------- */
var wrap=$('.gate-avatar-wrap'),fill=$('#boot-fill');
if(wrap&&fill){
  wrap.insertAdjacentHTML('beforeend','<svg class="boot-ring" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00f2fe"/><stop offset=".6" stop-color="#7c3aed"/><stop offset="1" stop-color="#ff1e56"/></linearGradient></defs><circle class="tr" cx="60" cy="60" r="54"/><circle class="pg" cx="60" cy="60" r="54"/></svg><div class="gate-pct" id="gate-pct">0%</div>');
  var bar=$('.boot-bar');
  if(bar) bar.insertAdjacentHTML('afterend','<div class="boot-chips" aria-hidden="true"><span>TECH</span><span>CINEMA</span><span>RANK</span><span>ONLINE</span></div>');
  var pg=$('.boot-ring .pg'),pct=$('#gate-pct'),chips=document.querySelectorAll('.boot-chips span');
  var sync=function(){
    var p=parseFloat(fill.style.width)||0;
    pg.style.strokeDashoffset=(339.3*(1-p/100)).toFixed(1);
    pct.textContent=Math.round(p)+'%';
    chips.forEach(function(c,i){c.classList.toggle('on',p>=(i+1)*25)});
  };
  new MutationObserver(sync).observe(fill,{attributes:true,attributeFilter:['style']});
  sync();
}

/* ---------- Page sections ---------- */
var ticker=$('.ticker'),foot=$('footer');
if(ticker){
  var stats=document.createElement('section');
  stats.className='up-sec';
  stats.innerHTML='<div class="up-stats"><div class="up-stat"><b data-n="3">0</b><span>Dedicated hubs</span></div><div class="up-stat"><b data-n="6">0</b><span>CLI tools</span></div><div class="up-stat"><b data-n="6">0</b><span>Shortcuts</span></div><div class="up-stat"><b data-n="4">0</b><span>SFX pads</span></div></div>';
  ticker.insertAdjacentElement('beforebegin',stats);

  var run=document.createElement('section');
  run.className='up-sec';run.id='try-run';
  run.innerHTML='<h2>Try a Windows command</h2><p>A safe simulator. Nothing runs on your PC. Type a command or tap one.</p><div class="run"><div class="run-bar"><i></i><i></i><i></i><span>Run simulator</span></div><div class="run-out" id="run-out" aria-live="polite"></div><div class="run-quick" id="run-quick"></div><form class="run-form" id="run-form"><input id="run-in" autocomplete="off" spellcheck="false" placeholder="try: sfc /scannow" aria-label="Command"><button type="submit">Run</button></form></div>';
  ticker.insertAdjacentElement('beforebegin',run);
}
if(foot){
  var faq=document.createElement('section');
  faq.className='up-sec faq';
  faq.innerHTML='<h2>Windows quick answers</h2>'+FAQ.map(function(f){return '<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('');
  foot.insertAdjacentElement('beforebegin',faq);

  var L=function(s){return 'https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/'+s+'.svg'};
  var links=[['YouTube','https://www.youtube.com/@techiesagnik','youtube','#ff3b3b'],['GitHub','https://github.com/Sagnik9993','github','#e7ecf7'],['LinkedIn','https://www.linkedin.com/in/techiesagnik','linkedin','#2d9cdb'],['DEV','https://dev.to/techiesagnik','devdotto','#c9d1e6'],['Reddit','https://reddit.com/user/Personalityok4586','reddit','#ff5700'],['Discord','https://discord.com/users/Sagnik9993','discord','#7289ff']];
  var f=document.createElement('nav');
  f.className='up-foot';f.setAttribute('aria-label','Social profiles');
  f.innerHTML=links.map(function(l){return '<a href="'+l[1]+'" target="_blank" rel="noopener me" style="--b:'+l[3]+'"><i style="--s:url('+L(l[2])+')"></i>'+l[0]+'</a>'}).join('')+'<a href="about.html" style="--b:#00f2fe">About Sagnik</a>';
  foot.insertAdjacentElement('beforebegin',f);
}

/* ---------- Counters ---------- */
var counters=document.querySelectorAll('.up-stat b');
function count(el){
  var n=+el.dataset.n,i=0;
  if(reduce){el.textContent=n;return}
  var t=setInterval(function(){i++;el.textContent=i;if(i>=n)clearInterval(t)},160);
}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io.unobserve(e.target)}})},{threshold:.6});
  counters.forEach(function(c){io.observe(c)});
}else counters.forEach(count);

/* ---------- Run simulator ---------- */
var CMD={
 'sfc /scannow':['Beginning system scan. This process will take some time.','Windows Resource Protection did not find any integrity violations.','Tip: run it from an administrator Command Prompt.'],
 'cleanmgr':['Disk Cleanup opens and lists temporary files, thumbnails and the Recycle Bin.','Tick what you want to remove, then press OK.'],
 '%temp%':['Opens your temporary files folder.','Delete what you can. Skip any file marked as in use.'],
 'mrt':['Opens the Microsoft Malicious Software Removal Tool.','Pick Quick scan for a fast check.'],
 'resmon':['Opens Resource Monitor.','Use the CPU, Memory, Disk and Network tabs to see which app is slowing your PC.'],
 'perfmon':['Opens Performance Monitor.','Great for graphing CPU, RAM and disk activity over time.'],
 'ipconfig /flushdns':['Windows IP Configuration','Successfully flushed the DNS Resolver Cache.']
};
var out=$('#run-out'),inp=$('#run-in'),form=$('#run-form'),quick=$('#run-quick');
if(out&&form){
  var add=function(h){out.insertAdjacentHTML('beforeend',h);out.scrollTop=out.scrollHeight};
  var esc=function(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
  var exec=function(raw){
    var c=raw.trim().toLowerCase().replace(/\s+/g,' ');if(!c)return;
    add('<div><span class="p">C:\\&gt;</span> '+esc(raw.trim())+'</div>');
    if(c==='help'){add('<div class="ok">Try: '+Object.keys(CMD).join(', ')+', clear</div>')}
    else if(c==='clear'){out.innerHTML=''}
    else if(CMD[c]){CMD[c].forEach(function(l,i){setTimeout(function(){add('<div class="ok">'+esc(l)+'</div>')},reduce?0:i*350)})}
    else add('<div class="er">\''+esc(raw.trim())+'\' is not in this simulator. Type help for the list.</div>');
  };
  quick.innerHTML=Object.keys(CMD).map(function(k){return '<button type="button">'+k+'</button>'}).join('');
  quick.addEventListener('click',function(e){if(e.target.tagName==='BUTTON')exec(e.target.textContent)});
  form.addEventListener('submit',function(e){e.preventDefault();exec(inp.value);inp.value=''});
  add('<div class="ok">Techie Sagnik Run simulator. Type help to begin.</div>');
}

/* ---------- Keyboard: press / or Ctrl+K to search ---------- */
var si=$('#search-input');
if(si){
  si.insertAdjacentHTML('afterend','');
  document.addEventListener('keydown',function(e){
    var typing=/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName);
    if((e.key==='/'&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
      if(document.documentElement.classList.contains('needs-gate')&&!$('#login-gate.gone'))return;
      e.preventDefault();si.focus();si.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
    }
  });
  var sc=$('.search-container');
  if(sc)sc.insertAdjacentHTML('beforeend','<div class="kbd-hint">Press / or Ctrl+K to search</div>');
}

/* ---------- Click sparks ---------- */
if(!reduce){
  var cols=['#00f2fe','#7c3aed','#ff1e56','#ffb703'];
  document.addEventListener('pointerdown',function(e){
    if(document.documentElement.classList.contains('needs-gate')&&!$('#login-gate.gone'))return;
    for(var i=0;i<8;i++){
      var s=document.createElement('i');s.className='spark';
      s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.style.background=cols[i%4];
      document.body.appendChild(s);
      var a=Math.PI*2*i/8,d=26+Math.random()*26;
      s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(0)',opacity:0}],{duration:520,easing:'ease-out'}).onfinish=(function(n){return function(){n.remove()}})(s);
    }
  });
}

/* ---------- Back to top ---------- */
var tt=document.createElement('button');
tt.id='to-top';tt.type='button';tt.setAttribute('aria-label','Back to top');tt.textContent='\u2191';
document.body.appendChild(tt);
tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>500)},{passive:true});
})();
