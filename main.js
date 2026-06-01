/* ===== SUJIT.CLOUD — MAIN JS ===== */
(function(){
  'use strict';

  // ===== CUSTOM CURSOR =====
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');
  if (cursor && dot && window.matchMedia('(min-width: 901px)').matches) {
    let cx = 0, cy = 0, dx = 0, dy = 0;
    document.addEventListener('mousemove', e => {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      cx = e.clientX; cy = e.clientY;
    });
    function lerp(){ dx += (cx-dx)*.18; dy += (cy-dy)*.18; cursor.style.left = dx+'px'; cursor.style.top = dy+'px'; requestAnimationFrame(lerp); }
    lerp();
    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));
    document.querySelectorAll('a, button, .btn, .filter-btn, .card, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  // ===== MATRIX RAIN =====
  const canvas = document.getElementById('matrix-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const chars = '01ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ◆◇▲△□■';
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);
    function draw(){
      ctx.fillStyle = 'rgba(3,5,14,0.06)';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = '#00eeff';
      ctx.font = fontSize + 'px monospace';
      for (let i=0;i<drops.length;i++) {
        const t = chars[Math.floor(Math.random()*chars.length)];
        ctx.fillText(t, i*fontSize, drops[i]*fontSize);
        if (drops[i]*fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    setInterval(draw, 80);
  }

  // ===== REVEAL ON SCROLL =====
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => io.observe(el));

  // ===== SKILL BAR FILL =====
  const skillIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.dataset.fill;
        e.target.style.width = fill + '%';
        skillIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-bar').forEach(b => skillIO.observe(b));

  // ===== TYPEWRITER ROTATING =====
  const typewriter = document.getElementById('typewriter');
  if (typewriter) {
    const phrases = [
      'Cybersecurity Enthusiast · Ethical Hacker · Builder',
      'I break things to learn how they work',
      'Security researcher · MSc Cybersecurity · London',
      'Hands-on offensive security & embedded systems'
    ];
    let pi = 0, ci = 0, deleting = false;
    function tick(){
      const phrase = phrases[pi];
      if (!deleting) {
        typewriter.textContent = phrase.slice(0, ++ci);
        if (ci === phrase.length) { deleting = true; setTimeout(tick, 2400); return; }
      } else {
        typewriter.textContent = phrase.slice(0, --ci);
        if (ci === 0) { deleting = false; pi = (pi+1) % phrases.length; }
      }
      setTimeout(tick, deleting ? 25 : 60);
    }
    tick();
  }

  // ===== STAT COUNTERS =====
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suf = el.dataset.suf || '';
        let n = 0;
        const step = target / 40;
        const id = setInterval(() => {
          n += step;
          if (n >= target) { n = target; clearInterval(id); }
          el.textContent = (target % 1 ? n.toFixed(1) : Math.floor(n)) + suf;
        }, 30);
        counterIO.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

  // ===== MOBILE NAV =====
  const navBtn = document.getElementById('nav-mobile-btn');
  const navLinks = document.getElementById('nav-links');
  if (navBtn && navLinks) {
    navBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navBtn.textContent = navLinks.classList.contains('open') ? '[ X ]' : '[ MENU ]';
    });
  }

  // ===== PROJECT FILTERS =====
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-cat]');
  filterBtns.forEach(b => {
    b.addEventListener('click', () => {
      filterBtns.forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const f = b.dataset.filter;
      filterItems.forEach(it => {
        if (f === 'all' || it.dataset.cat === f) it.style.display = '';
        else it.style.display = 'none';
      });
    });
  });

})();
