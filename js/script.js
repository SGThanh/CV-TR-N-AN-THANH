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
    var particles = [];
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize(){
      var rect = hero.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    }

    function initParticles(){
      var rect = hero.getBoundingClientRect();
      var count = rect.width < 700 ? 14 : 26;
      particles = [];
      for (var i=0;i<count;i++){
        particles.push({
          x: Math.random()*rect.width,
          y: Math.random()*rect.height,
          r: 0.8 + Math.random()*1.6,
          speedY: 0.06 + Math.random()*0.18,
          drift: (Math.random()-0.5)*0.1,
          alpha: 0.10 + Math.random()*0.25,
          color: Math.random() > 0.55 ? '76,141,255' : '242,184,75'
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
      if (!reduceMotion) requestAnimationFrame(tick);
    }

    resize();
    initParticles();
    if (!reduceMotion) requestAnimationFrame(tick);
    else tick();
    window.addEventListener('resize', function(){ resize(); initParticles(); });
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
      stage.style.transform = 'translateY(' + (progress * 24) + 'px)';
      ticking = false;
    }
    window.addEventListener('scroll', function(){
      if (!ticking){
        requestAnimationFrame(update);
        ticking = true;
      }
    });
  })();
