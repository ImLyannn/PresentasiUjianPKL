(function(){
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')})}
})();

(function(){
  var all=[].slice.call(document.querySelectorAll('.tbtn'));
  if(!all.length)return;
  var sets=[document.getElementById('set-a'),document.getElementById('set-b')],cur=0;
  function visible(){return all.filter(function(b){return !b.closest('.tset').hidden})}
  function pick(t,focus){
    all.forEach(function(b){
      var on=b===t;
      b.setAttribute('aria-selected',on);
      b.tabIndex=on?0:-1;
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
    if(focus)t.focus();
  }
  all.forEach(function(b){
    b.addEventListener('click',function(){pick(b)});
    b.addEventListener('keydown',function(e){
      var tabs=visible(),i=tabs.indexOf(b),n=null;
      if(e.key==='ArrowDown'||e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
      else if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
      else if(e.key==='Home')n=tabs[0];
      else if(e.key==='End')n=tabs[tabs.length-1];
      if(n){e.preventDefault();pick(n,true)}
    });
  });
  var swap=document.getElementById('swap');
  if(swap&&sets[0]&&sets[1])swap.addEventListener('click',function(){
    cur=1-cur;
    sets[0].hidden=cur!==0;
    sets[1].hidden=cur!==1;
    pick(visible()[0]);
  });
})();

(function(){
  var dlg=document.getElementById('viewer');
  if(!dlg||!dlg.showModal)return;
  var img=dlg.querySelector('img'),cap=dlg.querySelector('figcaption');
  [].forEach.call(document.querySelectorAll('.tile'),function(t){
    t.addEventListener('click',function(){
      var s=t.querySelector('img');
      img.src=s.currentSrc||s.src;img.alt=s.alt;cap.textContent=t.querySelector('span').textContent;
      dlg.showModal();
    });
  });
  dlg.querySelector('.vclose').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();

(function(){
  var root=document.querySelector('.slider');
  if(!root)return;
  var track=root.querySelector('.track'),
      slides=[].slice.call(root.querySelectorAll('.slide')),
      dots=[].slice.call(root.querySelectorAll('.dots button')),
      n=slides.length,i=0,timer=null,hover=false,focus=false,
      DELAY=5000,
      reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  function go(k){
    i=(k+n)%n;
    track.style.transform='translateX('+(-i*100)+'%)';
    slides.forEach(function(s,j){s.setAttribute('aria-hidden',j!==i)});
    dots.forEach(function(d,j){if(j===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  }
  function stop(){clearInterval(timer);timer=null;track.setAttribute('aria-live','polite')}
  function play(){
    if(timer||hover||focus||document.hidden||reduce.matches)return;
    track.setAttribute('aria-live','off');
    timer=setInterval(function(){go(i+1)},DELAY);
  }
  function restart(){stop();play()}
  root.querySelector('.prev').addEventListener('click',function(){go(i-1);restart()});
  root.querySelector('.next').addEventListener('click',function(){go(i+1);restart()});
  dots.forEach(function(d,j){d.addEventListener('click',function(){go(j);restart()})});
  root.addEventListener('mouseenter',function(){hover=true;stop()});
  root.addEventListener('mouseleave',function(){hover=false;play()});
  root.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){focus=true;stop()}});
  root.addEventListener('focusout',function(){focus=false;play()});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){go(i-1);restart()}
    else if(e.key==='ArrowRight'){go(i+1);restart()}
  });
  var sx=null;
  root.addEventListener('pointerdown',function(e){sx=e.target.closest('button')?null:e.clientX});
  root.addEventListener('pointercancel',function(){sx=null});
  root.addEventListener('pointerup',function(e){
    if(sx===null)return;
    var dx=e.clientX-sx;sx=null;
    if(Math.abs(dx)>40){go(i+(dx<0?1:-1));restart()}
  });
  document.addEventListener('visibilitychange',function(){document.hidden?stop():play()});
  if(reduce.addEventListener)reduce.addEventListener('change',function(){reduce.matches?stop():play()});
  go(0);
  play();
})();

(function(){
  var a=document.getElementById('steps-a'),b=document.getElementById('steps-b'),btn=document.getElementById('swap-steps');
  if(!a||!b||!btn)return;
  btn.addEventListener('click',function(){
    var showB=b.hidden;
    a.hidden=showB;
    b.hidden=!showB;
    btn.setAttribute('aria-label',showB?'Tampilkan tahapan 1–4':'Tampilkan tahapan 5–8');
  });
})();

(function(){
  var a=document.getElementById('gal-a'),b=document.getElementById('gal-b'),btn=document.getElementById('swap-gal');
  if(!a||!b||!btn)return;
  btn.addEventListener('click',function(){
    var showB=b.hidden;
    a.hidden=showB;
    b.hidden=!showB;
    btn.setAttribute('aria-label',showB?'Tampilkan foto 1–5':'Tampilkan foto 6–10');
  });
})();
