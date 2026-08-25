(function(){
  "use strict";

  /* menu di động */
  var burger = document.getElementById('burger'),
      menu   = document.getElementById('menu');
  burger.addEventListener('click', function(){
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  });
  menu.addEventListener('click', function(e){
    if (e.target.tagName === 'A'){
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    }
  });

  /* accordion hỏi đáp */
  document.querySelectorAll('.qa-q').forEach(function(q){
    q.addEventListener('click', function(){
      var body = q.nextElementSibling,
          open = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', !open);
      body.style.maxHeight = open ? null : body.scrollHeight + 'px';
    });
  });
  window.addEventListener('resize', function(){
    document.querySelectorAll('.qa-q[aria-expanded="true"]').forEach(function(q){
      q.nextElementSibling.style.maxHeight = q.nextElementSibling.scrollHeight + 'px';
    });
  });

  /* xem ảnh chứng chỉ / giấy khen phóng to */
  var zoom  = document.getElementById('zoom'),
      zImg  = document.getElementById('zoomImg'),
      zCap  = document.getElementById('zoomCap'),
      zClose= document.getElementById('zoomClose');

  function openZoom(src, cap, alt){
    zImg.src = src;
    zImg.alt = alt || cap || '';
    zCap.textContent = cap || '';
    zoom.hidden = false;
    requestAnimationFrame(function(){ zoom.classList.add('on'); });
    document.body.style.overflow = 'hidden';
    zClose.focus();
  }
  function closeZoom(){
    zoom.classList.remove('on');
    document.body.style.overflow = '';
    setTimeout(function(){ zoom.hidden = true; zImg.src = ''; }, 220);
  }

  document.querySelectorAll('[data-zoom]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      var img = a.querySelector('img');
      openZoom(a.getAttribute('href'), a.dataset.cap, img && img.alt);
    });
  });
  zClose.addEventListener('click', closeZoom);
  zoom.addEventListener('click', function(e){ if (e.target === zoom) closeZoom(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !zoom.hidden) closeZoom();
  });

  /* hiện dần khi cuộn tới */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function(el, i){
      el.style.transitionDelay = (Math.min(i, 4) * 60) + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function(el){ el.classList.add('in'); });
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
