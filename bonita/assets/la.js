/* Готовые анимации на страницах сайта ветклиники (la_deco.py, 21.12). Проигрыватель и файл анимации грузятся, только когда блок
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
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-a="hc"]'))setTimeout(function(){
    if(still())els.forEach(function(el){if(el._a)el._a.pause()});
    else els.forEach(function(el){if(el._on)load('assets/lottie_svg.min.js',function(){start(el)})});
  },0)});
})();
