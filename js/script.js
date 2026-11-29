    // Draw milestone progress line when scrolled into view
  (function(){
    var path = document.getElementById('milestone-progress');
    var svg = document.getElementById('milestone-svg');
    if (!path || !svg) return;
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          path.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.65,0,0.35,1)';
          path.style.strokeDashoffset = '0';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(svg);
  })();

  (function(){
    var els = document.querySelectorAll('.reveal');
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function(el){ obs.observe(el); });
  })();

  // Floating data particles across the hero
  (function(){
    var canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var hero = document.getElementById('top');
    var particles = []; var heroInView = true, idle = false;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize(){
      var rect = hero.getBoundingClientRect();
      canvas.width = rect.width * Math.min(window.devicePixelRatio || 1, 2);
      canvas.height = rect.height * Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(Math.min(window.devicePixelRatio || 1, 2),0,0,Math.min(window.devicePixelRatio || 1, 2),0,0);
    }

    function initParticles(){
      var rect = hero.getBoundingClientRect();
      var count = rect.width < 700 ? 9 : 26;
      particles = [];
      for (var i=0;i<count;i++){
        particles.push({
          x: Math.random()*rect.width,
          y: Math.random()*rect.height,
          r: 0.8 + Math.random()*1.6,
          speedY: 0.06 + Math.random()*0.18,
          drift: (Math.random()-0.5)*0.1,
          alpha: 0.10 + Math.random()*0.25,
          color: Math.random() > 0.55 ? '76,141,255' : '114,214,160'
        });
      }
    }

    function tick(){
      var rect = hero.getBoundingClientRect();
      ctx.clearRect(0,0,rect.width,rect.height);
      particles.forEach(function(p){
        p.y -= p.speedY;
        p.x += p.drift;
        if (p.y < -10){ p.y = rect.height + 10; p.x = Math.random()*rect.width; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(' + p.color + ',' + p.alpha + ')';
        ctx.fill();
      });
      if (!reduceMotion){ if (heroInView && !document.hidden) requestAnimationFrame(tick); else idle = true; }
    }

    resize();
    initParticles();
    if (!reduceMotion) requestAnimationFrame(tick);
    else tick();
    window.addEventListener('resize', function(){ resize(); initParticles(); });
    function wake(){ if (idle && heroInView && !document.hidden && !reduceMotion){ idle = false; requestAnimationFrame(tick); } }
    if ('IntersectionObserver' in window){ new IntersectionObserver(function(es){ heroInView = es[0].isIntersecting; wake(); }, {threshold: 0}).observe(hero); }
    document.addEventListener('visibilitychange', wake);
  })();

  // Spotlight + 3D tilt follow cursor over the portrait panel
  (function(){
    var stage = document.querySelector('.hero-photo-stage');
    var panel = document.getElementById('hero-photo-panel');
    var spot = document.getElementById('hero-spotlight');
    if (!panel || !spot || !stage) return;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    stage.addEventListener('mousemove', function(e){
      var rect = panel.getBoundingClientRect();
      var mx = ((e.clientX - rect.left) / rect.width) * 100;
      var my = ((e.clientY - rect.top) / rect.height) * 100;
      spot.style.setProperty('--mx', mx + '%');
      spot.style.setProperty('--my', my + '%');
      spot.style.opacity = '1';

      if (!reduceMotion){
        var rx = ((my - 50) / 50) * -6;
        var ry = ((mx - 50) / 50) * 6;
        panel.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.015)';
      }
    });
    stage.addEventListener('mouseleave', function(){
      spot.style.opacity = '0';
      panel.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  })();

  // Gentle parallax: photo stage drifts slightly slower than page scroll
  (function(){
    var stage = document.querySelector('.hero-photo-stage');
    var hero = document.getElementById('top');
    if (!stage || !hero) return;
    var ticking = false;
    function update(){
      var rect = hero.getBoundingClientRect();
      var progress = Math.min(Math.max(-rect.top / (rect.height || 1), 0), 1);
      var mob = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
      if (mob){
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
          var pr = stage.parentNode.getBoundingClientRect();
          var dd = ((pr.top + pr.height / 2) - window.innerHeight / 2) / window.innerHeight;
          dd = Math.max(-1, Math.min(1, dd));
          stage.style.transform = 'translateY(' + (-dd * 36) + 'px)';
        }
      } else {
        stage.style.transform = 'translateY(' + (progress * 24) + 'px)';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if (!ticking){
        requestAnimationFrame(update);
        ticking = true;
      }
    });
  })();

/* ===== Logo intro ===== */
(function(){
  var intro = document.getElementById('logo-intro');
  var box = document.getElementById('logo-intro-text');
  var root = document.documentElement;
  if (!intro || !box || root.classList.contains('skip-intro')) return;
  root.classList.add('intro-lock');
  var NAME = "Tr\u1ea7n \u0110an Thanh";
  var timers = [], done = false;
  function later(fn, ms){ timers.push(setTimeout(fn, ms)); }
  function finish(){
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('logoIntroSeen', '1'); } catch(e){}
    root.classList.remove('intro-hold');
    intro.classList.add('hide');
    setTimeout(function(){ intro.style.display = 'none'; root.classList.remove('intro-lock'); }, 650);
  }
  var cursor = document.createElement('span');
  cursor.className = 'li-cursor';
  box.appendChild(cursor);
  var chars = Array.from(NAME);
  var step = 1500 / chars.length;
  var start = 300;
  chars.forEach(function(c, i){
    later(function(){
      var s = document.createElement('span');
      s.className = 'li-ch new';
      s.textContent = c;
      box.insertBefore(s, cursor);
    }, start + i * step);
  });
  var end = start + chars.length * step;
  later(function(){ cursor.classList.add('off'); }, end + 100);
  later(finish, end + 500);
  intro.addEventListener('click', finish);
  document.addEventListener('keydown', finish);
  intro.addEventListener('touchstart', finish, {passive:true});
})();
/* ===== Polish effects ===== */
(function(){
  var bar = document.createElement('div');
  bar.id = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  var ticking = false;
  function update(){
    ticking = false;
    var de = document.documentElement;
    var max = de.scrollHeight - de.clientHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, de.scrollTop / max)) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
  }
  window.addEventListener('scroll', function(){ if (!ticking){ ticking = true; requestAnimationFrame(update); } }, {passive:true});
  window.addEventListener('resize', update);
  update();
})();

(function(){
  var links = [].slice.call(document.querySelectorAll('.nav-link[href^="#"], .mobile-nav a[href^="#"]'));
  var seen = {}, secs = [];
  links.forEach(function(a){
    var id = a.getAttribute('href').slice(1);
    if (id && id !== 'top' && !seen[id]){
      var s = document.getElementById(id);
      if (s){ seen[id] = true; secs.push(s); }
    }
  });
  var topEl = document.getElementById('top');
  if (topEl) secs.push(topEl);
  if (!secs.length) return;
  secs.sort(function(a, b){ return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1; });
  var mn = document.querySelector('.mobile-nav');
  var current = undefined, ticking = false;
  function setActive(id){
    if (id === current) return;
    current = id;
    links.forEach(function(a){
      var on = !!id && a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (id && mn && mn.scrollWidth > mn.clientWidth){
      var a = mn.querySelector('a.active');
      if (a){
        var r = a.getBoundingClientRect(), m = mn.getBoundingClientRect();
        mn.scrollBy({ left: (r.left - m.left) - (m.width - r.width) / 2, behavior: 'smooth' });
      }
    }
  }
  function compute(){
    ticking = false;
    var vh = window.innerHeight, cur = null;
    for (var i = 0; i < secs.length; i++){
      if (secs[i].getBoundingClientRect().top <= vh * 0.4) cur = secs[i].id;
    }
    if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1].id;
    setActive(cur === 'top' ? null : cur);
  }
  window.addEventListener('scroll', function(){ if (!ticking){ ticking = true; requestAnimationFrame(compute); } }, {passive:true});
  window.addEventListener('resize', compute);
  compute();
})();

(function(){
  function idx(el){ return Array.prototype.indexOf.call(el.parentNode.children, el); }
  document.querySelectorAll('.work-card').forEach(function(c){ c.style.setProperty('--i', Math.min(idx(c), 6)); });
  document.querySelectorAll('.trophy-case .trophy-card').forEach(function(c){ c.style.setProperty('--i', Math.min(idx(c), 8)); });
  document.querySelectorAll('.skill-pill').forEach(function(p){ p.style.setProperty('--i', Math.min(idx(p), 10)); });
  var cards = document.querySelectorAll('.work-card.reveal');
  if ('IntersectionObserver' in window){
    var o = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting){
          var el = e.target;
          setTimeout(function(){ el.classList.add('settled'); }, 1300);
          o.unobserve(el);
        }
      });
    }, { threshold: 0.12 });
    cards.forEach(function(c){ o.observe(c); });
  } else {
    cards.forEach(function(c){ c.classList.add('settled'); });
  }
  document.addEventListener('pointermove', function(e){
    if (e.pointerType === 'touch') return;
    var card = e.target.closest && e.target.closest('.work-card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, {passive:true});
})();
/* ===== Mobile effects ===== */
(function(){
  var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('touchstart', function(){}, {passive:true});
  if (touch && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ e.target.classList.toggle('in-view', e.isIntersecting); });
    }, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
    document.querySelectorAll('.work-card').forEach(function(c){ io.observe(c); });
  }
  if (!reduce){
    document.addEventListener('pointerdown', function(e){
      if (e.pointerType === 'mouse') return;
      var btn = e.target.closest && e.target.closest('.btn-primary, .btn-outline');
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height) * 2;
      var s = document.createElement('span');
      s.className = 'li-ripple';
      s.style.width = s.style.height = d + 'px';
      s.style.left = (e.clientX - r.left - d / 2) + 'px';
      s.style.top = (e.clientY - r.top - d / 2) + 'px';
      btn.appendChild(s);
      setTimeout(function(){ if (s.parentNode) s.parentNode.removeChild(s); }, 650);
    }, {passive:true});
  }
  requestAnimationFrame(function(){ window.dispatchEvent(new Event('scroll')); });
})();