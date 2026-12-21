/* Готовые анимации на страницах сайта ветклиники (la_deco.py, 21.12; следы за котёнком — 21.12). Проигрыватель и файл анимации грузятся, только когда блок
   подходит к экрану (проигрыватель — сразу); до того виден неподвижный кадр из la.css; вне экрана — пауза. «Уменьшить движение» — неподвижный кадр; версия для слабовидящих — без анимаций. */
(function(){
  'use strict';
  var d=document,H=d.documentElement;
  var mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var els=[].slice.call(d.querySelectorAll('.la[data-la]'));
  if(!els.length||!window.IntersectionObserver)return;
  function hc(){return H.getAttribute('data-hc')==='1'}
  function still(){return mq.matches||hc()}
  var q={};
  function load(src,cb){
    if(q[src]===true)return cb();
    if(q[src])return q[src].push(cb);
    q[src]=[cb];var s=d.createElement('script');s.src=src;
    s.onload=function(){var l=q[src];q[src]=true;l.forEach(function(f){f()})};d.head.appendChild(s);
  }
  function start(el){
    if(el._a){if(!still())el._a.play();return}
    el._a=lottie.loadAnimation({container:el,renderer:'svg',loop:true,autoplay:false,path:'assets/anim/'+el.getAttribute('data-la')+'.json',
      rendererSettings:{preserveAspectRatio:el.getAttribute('data-fit')==='slice'?'xMidYMid slice':'xMidYMid meet',progressiveLoad:true}});
    el._a.addEventListener('DOMLoaded',function(){el.classList.add('lo');if(still()||!el._on)el._a.goToAndStop(Math.floor(el._a.totalFrames*.35),true);else el._a.play()});
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target;el._on=e.isIntersecting;
    if(e.isIntersecting){if(!hc())load('assets/lottie_svg.min.js',function(){start(el)})}
    else if(el._a)el._a.pause();
  })},{rootMargin:'200px 0px'});
  els.forEach(function(el){io.observe(el)});
  if(!hc())load('assets/lottie_svg.min.js',function(){});   // проигрыватель — сразу, не дожидаясь прокрутки
  // следы за бегущим котёнком (Сергей 21.12): шаг за шагом отпечаток там, где сейчас задние лапы, — остаётся позади и гаснет (la.css .lpaw)
  [].forEach.call(d.querySelectorAll('.lband.run'),function(b){
    var k=b.querySelector('.la[data-la="02"]'),t=b.querySelector('template.lpawt'),last=null,side=0;
    if(!k||!t||!t.content)return;
    setInterval(function(){
      if(!k._on||still()||d.hidden)return;
      var B=b.getBoundingClientRect(),K=k.getBoundingClientRect(),h=B.height;
      var x=K.left-B.left+K.width*.42,y=K.top-B.top+K.height*.69;
      if(last!==null&&x<last-h)last=null;   // котёнок пошёл на новый круг
      if(x<0||x>B.width||(last!==null&&x-last<h*.22))return;
      last=x;side^=1;
      var p=d.createElement('span');p.className='lpaw';p.appendChild(t.content.firstElementChild.cloneNode(true));
      p.style.transform='translate('+x.toFixed(1)+'px,'+(y+(side?-1:1)*h*.06).toFixed(1)+'px) rotate(90deg)';
      p.addEventListener('animationend',function(){if(p.parentNode)p.parentNode.removeChild(p)});
      b.appendChild(p);
    },60);
  });
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-a="hc"]'))setTimeout(function(){
    if(still())els.forEach(function(el){if(el._a)el._a.pause()});
    else els.forEach(function(el){if(el._on)load('assets/lottie_svg.min.js',function(){start(el)})});
  },0)});
})();
