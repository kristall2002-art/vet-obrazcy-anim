/* Готовые анимации на страницах сайта ветклиники (la_deco.py, 20.12). Проигрыватель и файл анимации грузятся, только когда блок
   подходит к экрану; вне экрана — пауза. «Уменьшить движение» — неподвижный кадр, стаи птиц нет; версия для слабовидящих — без анимаций. */
(function(){
  'use strict';
  var d=document,H=d.documentElement;
  var mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var els=[].slice.call(d.querySelectorAll('.la[data-la]')),vts=[].slice.call(d.querySelectorAll('.lvt'));
  if(!els.length&&!vts.length||!window.IntersectionObserver)return;
  function hc(){return H.getAttribute('data-hc')==='1'}
  function still(){return mq.matches||hc()}
  var q={};
  function load(src,cb){
    if(q[src]===true)return cb();
    if(q[src])return q[src].push(cb);
    q[src]=[cb];var s=d.createElement('script');s.src=src;
    s.onload=function(){var l=q[src];q[src]=true;l.forEach(function(f){f()})};d.head.appendChild(s);
  }
  function seq(list,cb){var i=0;(function n(){if(i>=list.length)return cb();load(list[i++],n)})()}
  function start(el){
    if(el._a){if(!still())el._a.play();return}
    el._a=lottie.loadAnimation({container:el,renderer:'svg',loop:true,autoplay:false,path:'assets/anim/'+el.getAttribute('data-la')+'.json',
      rendererSettings:{preserveAspectRatio:el.getAttribute('data-fit')==='slice'?'xMidYMid slice':'xMidYMid meet',progressiveLoad:true}});
    el._a.addEventListener('DOMLoaded',function(){if(still()||!el._on)el._a.goToAndStop(Math.floor(el._a.totalFrames*.35),true);else el._a.play()});
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target;el._on=e.isIntersecting;
    if(e.isIntersecting){if(!hc())load('assets/lottie_svg.min.js',function(){start(el)})}
    else if(el._a)el._a.pause();
  })},{rootMargin:'200px 0px'});
  els.forEach(function(el){io.observe(el)});
  function col(el,v){var c=(getComputedStyle(el).getPropertyValue(v)||'').trim()||'#888888';return parseInt(c.replace('#',''),16)}
  var vio=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target;el._on=e.isIntersecting;
    if(e.isIntersecting&&!still()&&!el._v){
      seq(['assets/three.min.js','assets/vanta.birds.min.js'],function(){
        if(el._on&&!el._v&&!still()&&window.VANTA)el._v=VANTA.BIRDS({el:el,mouseControls:false,touchControls:false,gyroControls:false,
          backgroundAlpha:0,color1:col(el,'--lv1'),color2:col(el,'--lv2'),quantity:3,birdSize:1,wingSpan:28,speedLimit:4,separation:40,scale:1,scaleMobile:1});
      });
    }else if(!e.isIntersecting&&el._v){el._v.destroy();el._v=null}
  })},{rootMargin:'100px 0px'});
  vts.forEach(function(el){vio.observe(el)});
  d.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-a="hc"]'))setTimeout(function(){
    if(still()){els.forEach(function(el){if(el._a)el._a.pause()});vts.forEach(function(el){if(el._v){el._v.destroy();el._v=null}})}
    else els.forEach(function(el){if(el._on)load('assets/lottie_svg.min.js',function(){start(el)})});
  },0)});
})();
