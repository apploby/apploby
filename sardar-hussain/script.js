/* ==========================================================================
   Sardar Hussain — Portfolio interactions
   Vanilla JS · no dependencies
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const linkedinUrl = 'https://www.linkedin.com/in/sardar-hussain/';

  /* ------------------------------------------------------------------------
     Project archive data
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    pharmacy: {
      num: '01',
      cat: 'Android · 2021',
      date: 'Nov 2021',
      accent: '#65f0b0',
      rgb: '101, 240, 176',
      title: 'Online Pharmacy <em>Management System</em>',
      summary: 'A complete pharmacy flow in one Android app — browse medicines, build a cart, collect reviews and send orders straight to the admin.',
      brief: 'Built in November 2021 as an end-to-end pharmacy system: a customer-facing Android app backed by PHP APIs and a SQL database.',
      built: [
        'Medicine catalogue with add, update and delete flows for admins.',
        'Role switching between admin and moderator permissions.',
        'Cart and checkout that route new orders directly to the admin.',
        'User accounts plus product reviews to keep the catalogue trustworthy.',
        'PHP APIs and a SQL database behind every screen.'
      ],
      tags: ['Java', 'PHP', 'JSON', 'loopj', 'SQL', 'Android Studio', 'XAMPP']
    },
    sharein: {
      num: '02',
      cat: 'Fintech · 2019',
      date: 'Oct – Dec 2019',
      accent: '#b49bff',
      rgb: '180, 155, 255',
      title: 'Share<em>In</em>',
      summary: 'A blockchain-powered Android wallet for moving virtual money with QR codes and secret numbers — and paying bills while you’re at it.',
      brief: 'Developed between October and December 2019 to make account-to-account virtual money transfers simple and secure.',
      built: [
        'Account-to-account virtual money transfers using QR codes and secret numbers.',
        'Bill payments and in-app purchases built into the same wallet flow.',
        'Secured API layer connecting the app to its backend.',
        'Native Android experience written in Java.'
      ],
      tags: ['Java', 'Android', 'Blockchain', 'QR Codes', 'Secured APIs']
    },
    idl: {
      num: '03',
      cat: 'Civic tech · 2018',
      date: 'Sep – Oct 2018',
      accent: '#ffc857',
      rgb: '255, 200, 87',
      title: 'IDL <em>Mardan</em>',
      summary: 'A driving-licence verification app built for Mardan — enter a CNIC and get licence details back, with saved records and a bilingual Urdu–English keyboard.',
      brief: 'Built in September–October 2018 for driving-licence verification in Mardan. A companion Kohat edition followed in November–December 2018.',
      built: [
        'CNIC lookup that returns matching driving-licence information.',
        'Record storage for the Mardan edition.',
        'Bilingual input with both Urdu and English keyboards.',
        'Java and XML interface backed by JSON data.'
      ],
      tags: ['Java', 'XML', 'JSON', 'Android', 'Urdu / English UI']
    },
    doctor: {
      num: '04',
      cat: 'Health · 2018',
      date: 'Jul – Aug 2018',
      accent: '#ff8a65',
      rgb: '255, 138, 101',
      title: 'Doctor Finder &amp; <em>Appointments</em>',
      summary: 'A two-sided clinic companion: doctors register and showcase their practice, manage appointments and patient records, while patients find care and book visits.',
      brief: 'Developed in July–August 2018 to connect doctors and patients in one Android app.',
      built: [
        'Doctor registration and practice profiles.',
        'Appointment scheduling and patient record management.',
        'Clinic discovery with Google Maps integration.',
        'PHP APIs exchanging data as JSON.'
      ],
      tags: ['Java', 'Google Maps', 'PHP', 'JSON', 'REST APIs']
    },
    informo: {
      num: '05',
      cat: 'Knowledge · 2017',
      date: 'Apr – Sep 2017',
      accent: '#6fd6ff',
      rgb: '111, 214, 255',
      title: '<em>Informo</em>',
      summary: 'My final-year project: one search across Wikipedia, YouTube and Flickr, returning text, videos and images you can save and share.',
      brief: 'Built from April to September 2017 at the University of Swat as my final-year project.',
      built: [
        'Unified search that pulls suggestions from Wikipedia.',
        'Text from Wikipedia, videos from YouTube and images from Flickr in one place.',
        'Saved articles, images, screenshots and video details for later.',
        'Java client talking to third-party REST APIs.'
      ],
      tags: ['Java', 'REST APIs', 'Wikipedia', 'YouTube', 'Flickr', 'JavaScript']
    },
    silent: {
      num: '06',
      cat: 'Utility · 2018',
      date: 'Jun – Jul 2018',
      accent: '#c8ff3d',
      rgb: '200, 255, 61',
      title: 'Find Silent <em>Phone</em>',
      summary: 'A lost-phone lifeline that works even when your phone is on silent — send a secret SMS command to find, ring, lock or wipe it.',
      brief: 'Built in June–July 2018 around one idea: your phone should still answer when it can’t ring.',
      built: [
        'Secret SMS commands to control a missing phone remotely, even in silent mode.',
        'LOC returns location, IMEI shares the device identifier and SIL rings the phone.',
        'CON clears contacts, IMG removes images and LOCK locks the device.',
        'Simple command syntax: your password followed by the command.'
      ],
      tags: ['Java', 'Android SDK', 'SMS', 'Location Services']
    }
  };
  const projectOrder = ['pharmacy', 'sharein', 'idl', 'doctor', 'informo', 'silent'];

  /* ------------------------------------------------------------------------
     Year + Swat clock
     ------------------------------------------------------------------------ */
  function initClock() {
    const year = String(new Date().getFullYear());
    const yearEls = [$('#year'), $('#preloaderYear')];
    yearEls.forEach(el => { if (el) el.textContent = year; });

    const localTime = $('#localTime');
    if (!localTime) return;
    const update = () => {
      const now = new Date();
      try {
        localTime.textContent = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
      } catch (err) {
        const shifted = new Date(now.getTime() + (now.getTimezoneOffset() + 300) * 60000);
        let hours = shifted.getHours();
        const minutes = String(shifted.getMinutes()).padStart(2, '0');
        const suffix = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        localTime.textContent = `${hours}:${minutes} ${suffix}`;
      }
    };
    update();
    window.setInterval(update, 30000);
  }

  /* ------------------------------------------------------------------------
     Header, scroll progress, active nav, portrait parallax
     ------------------------------------------------------------------------ */
  function initScrollUI() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');
    const navLinks = $$('.nav a');
    const sectionIds = ['about', 'work', 'toolkit', 'journey', 'contact'];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
    const portrait = $('.portrait__frame');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, y / max));

      if (header) header.classList.toggle('is-scrolled', y > 36);
      if (progress) progress.style.transform = `scaleX(${p.toFixed(4)})`;

      let currentId = '';
      const marker = window.innerHeight * 0.38;
      sections.forEach(sec => {
        if (sec.getBoundingClientRect().top <= marker) currentId = sec.id;
      });
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      });

      if (portrait && !reduceMotion) {
        const r = portrait.getBoundingClientRect();
        if (r.bottom > -80 && r.top < window.innerHeight + 80) {
          const rel = ((r.top + r.height / 2) - window.innerHeight / 2) / window.innerHeight;
          portrait.style.setProperty('--py', `${(-rel * 20).toFixed(1)}px`);
        }
      }
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  function initMenu() {
    const toggle = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.setAttribute('aria-hidden', String(!open));
      menu.classList.toggle('is-open', open);
      body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    $$('a', menu).forEach(link => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus({ preventScroll: true });
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    }, { passive: true });

    setOpen(false);
  }

  /* ------------------------------------------------------------------------
     Preloader
     ------------------------------------------------------------------------ */
  const preloader = $('#preloader');
  const preloaderBar = $('#preloaderBar');
  const preloaderCount = $('#preloaderCount');
  let experienceStarted = false;

  function startExperience() {
    if (experienceStarted) return;
    experienceStarted = true;
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    initReveals();
    startTypewriter();
  }

  function runPreloader() {
    if (reduceMotion || !preloader) {
      if (preloader) preloader.remove();
      startExperience();
      return;
    }
    const duration = 900;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(eased * 100);
      if (preloaderCount) preloaderCount.textContent = String(value).padStart(2, '0');
      if (preloaderBar) preloaderBar.style.width = `${value}%`;
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          startExperience();
          preloader.classList.add('is-done');
          window.setTimeout(() => preloader.remove(), 1100);
        }, 150);
      }
    };
    window.requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     Split headings into masked words
     ------------------------------------------------------------------------ */
  function splitWords(el) {
    if (!el || el.dataset.splitDone === 'true') return;
    el.dataset.splitDone = 'true';
    const counter = { n: 0 };
    const frag = document.createDocumentFragment();

    const build = (node, target) => {
      Array.from(node.childNodes).forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          child.textContent.split(/\s+/).filter(Boolean).forEach(word => {
            const wrap = document.createElement('span');
            wrap.className = 'word';
            const inner = document.createElement('span');
            inner.className = 'word__in';
            inner.textContent = word;
            inner.style.setProperty('--i', counter.n++);
            wrap.appendChild(inner);
            target.appendChild(wrap);
            target.appendChild(document.createTextNode(' '));
          });
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const clone = child.cloneNode(false);
          target.appendChild(clone);
          build(child, clone);
        }
      });
    };

    build(el, frag);
    el.replaceChildren(frag);
  }

  /* ------------------------------------------------------------------------
     Reveals + counters
     ------------------------------------------------------------------------ */
  function animateCounters() {
    const counters = $$('[data-count]');
    counters.forEach(el => {
      const target = parseInt(el.dataset.count || '0', 10);
      if (reduceMotion) {
        el.textContent = String(target);
        return;
      }
      const duration = target > 100 ? 1700 : 1100;
      let start = null;
      const step = (ts) => {
        if (start === null) start = ts;
        const p = Math.min(1, (ts - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = String(target);
      };
      el.textContent = '0';
      window.requestAnimationFrame(step);
    });
  }

  function initReveals() {
    $$('[data-split]').forEach(splitWords);

    const targets = $$('[data-reveal], [data-split]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-in'));
      const stats = $('#stats');
      if (stats) animateCounters();
      return;
    }

    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach(el => io.observe(el));

    const stats = $('#stats');
    if (stats) {
      const statsIO = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          animateCounters();
          observer.disconnect();
        });
      }, { threshold: 0.35 });
      statsIO.observe(stats);
    }
  }

  /* ------------------------------------------------------------------------
     Typewriter
     ------------------------------------------------------------------------ */
  function startTypewriter() {
    const el = $('#typewriter');
    if (!el || reduceMotion) return;
    const phrases = [
      'Android Developer',
      'Kotlin & Java craftsman',
      'UI-minded builder',
      '3+ years shipping apps'
    ];
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;

    const tick = () => {
      const word = phrases[phraseIndex];
      if (deleting) {
        charIndex -= 1;
        if (charIndex <= 0) {
          charIndex = 0;
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          el.textContent = '';
          window.setTimeout(tick, 360);
          return;
        }
      } else {
        charIndex += 1;
        if (charIndex >= word.length) {
          charIndex = word.length;
          deleting = true;
          el.textContent = word.slice(0, charIndex);
          window.setTimeout(tick, 2000);
          return;
        }
      }
      el.textContent = phrases[phraseIndex].slice(0, charIndex);
      window.setTimeout(tick, deleting ? 32 : 64);
    };

    window.setTimeout(tick, 1500);
  }

  /* ------------------------------------------------------------------------
     Hero particle canvas
     ------------------------------------------------------------------------ */
  function initHeroCanvas() {
    const canvas = $('#heroCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.closest('.hero');
    if (!ctx || !hero) return;

    const palette = ['244, 240, 230', '244, 240, 230', '244, 240, 230', '200, 255, 61', '255, 122, 77', '180, 155, 255'];
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let visible = true;

    const seed = () => {
      const count = Math.max(24, Math.min(66, Math.round((width * height) / 27000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.5 + 0.5,
        c: palette[Math.floor(Math.random() * palette.length)],
        a: Math.random() * 0.46 + 0.16
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = Math.min(130, Math.max(92, width / 11));

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(244, 240, 230, ${((1 - d / linkDist) * 0.1).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pd = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pd < 170) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(200, 255, 61, ${((1 - pd / 170) * 0.2).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c}, ${p.a.toFixed(3)})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    const play = () => {
      if (reduceMotion) {
        draw();
        return;
      }
      if (rafId === null) rafId = window.requestAnimationFrame(loop);
    };

    const pause = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    };

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.active = false; });

    if ('ResizeObserver' in window) {
      let resizeTimer = null;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 120);
      });
      ro.observe(hero);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          visible = entry.isIntersecting;
          if (visible && !document.hidden) play();
          else pause();
        });
      }, { threshold: 0.02 });
      io.observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
      else if (visible) play();
    });

    resize();
    if (reduceMotion) draw();
  }

  /* ------------------------------------------------------------------------
     Custom cursor
     ------------------------------------------------------------------------ */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    dot.setAttribute('aria-hidden', 'true');
    ring.dataset.label = 'Open';
    body.append(dot, ring);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let started = false;

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!started) {
        started = true;
        ringX = mouseX;
        ringY = mouseY;
        body.classList.add('has-cursor');
      }
      body.classList.remove('cursor-hidden');
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => {
      body.classList.add('cursor-hidden');
    });
    document.documentElement.addEventListener('mouseenter', () => {
      body.classList.remove('cursor-hidden');
    });
    document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
    document.addEventListener('pointerup', () => ring.classList.remove('is-down'));

    document.addEventListener('pointerover', (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      ring.classList.remove('is-hover', 'is-view');
      const view = target.closest('[data-cursor="view"], .project');
      if (view) {
        ring.dataset.label = view.dataset.cursorLabel || 'Open';
        ring.classList.add('is-view');
        return;
      }
      if (target.closest('a, button, [role="button"], input, textarea, select, .skill, .phone__tab, .tl-card')) {
        ring.classList.add('is-hover');
      }
    });

    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      window.requestAnimationFrame(render);
    };
    window.requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     Magnetic buttons
     ------------------------------------------------------------------------ */
  function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.32;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
      el.addEventListener('blur', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     Tilt: phone + toolkit cards, project spotlight
     ------------------------------------------------------------------------ */
  function initTiltAndSpotlights() {
    if (reduceMotion) return;

    const stage = $('#heroStage');
    const phoneWrap = $('#phoneWrap');
    if (stage && phoneWrap && finePointer) {
      stage.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = stage.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        phoneWrap.style.setProperty('--tiltX', `${(3 - ny * 7).toFixed(2)}deg`);
        phoneWrap.style.setProperty('--tiltY', `${(nx * 11).toFixed(2)}deg`);
      });
      stage.addEventListener('pointerleave', () => {
        phoneWrap.style.setProperty('--tiltX', '3deg');
        phoneWrap.style.setProperty('--tiltY', '0deg');
      });
    }

    $$('.skill[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--tiltY', `${(nx * 7).toFixed(2)}deg`);
        card.style.setProperty('--tiltX', `${(-ny * 7).toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tiltY', '0deg');
        card.style.setProperty('--tiltX', '0deg');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '20%');
      });
    });

    $$('.project').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '30%');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Phone preview tabs + auto rotation
     ------------------------------------------------------------------------ */
  function initPhone() {
    const tabs = $$('.phone__tab');
    const screens = $$('.app-screen');
    const stage = $('#heroStage');
    if (!tabs.length || !screens.length) return;

    const order = ['home', 'work', 'stack', 'contact'];
    const state = { active: 'home', hover: false, focus: false, inView: true, lastManual: 0 };

    const select = (target, focusTab = false) => {
      if (!order.includes(target)) return;
      state.active = target;
      tabs.forEach(tab => {
        const on = tab.dataset.target === target;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focusTab) tab.focus({ preventScroll: true });
      });
      screens.forEach(screen => {
        const on = screen.dataset.screen === target;
        screen.classList.toggle('is-active', on);
        if (on) screen.removeAttribute('aria-hidden');
        else screen.setAttribute('aria-hidden', 'true');
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        state.lastManual = Date.now();
        select(tab.dataset.target);
      });
      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          e.preventDefault();
          state.lastManual = Date.now();
          select(tabs[nextIndex].dataset.target, true);
        }
      });
    });

    if (stage) {
      stage.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        state.hover = true;
      });
      stage.addEventListener('pointerleave', () => { state.hover = false; });
      stage.addEventListener('focusin', () => { state.focus = true; });
      stage.addEventListener('focusout', () => {
        window.setTimeout(() => {
          state.focus = stage.contains(document.activeElement);
        }, 0);
      });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.forEach(entry => { state.inView = entry.isIntersecting; });
        }, { threshold: 0.2 });
        io.observe(stage);
      }
    }

    select('home');
    if (reduceMotion) return;

    window.setInterval(() => {
      if (state.hover || state.focus || !state.inView || document.hidden) return;
      if (Date.now() - state.lastManual < 4500) return;
      const index = order.indexOf(state.active);
      select(order[(index + 1) % order.length]);
    }, 5600);
  }

  /* ------------------------------------------------------------------------
     Copy profile link
     ------------------------------------------------------------------------ */
  function initCopy() {
    const btn = $('#copyLink');
    const label = $('#copyLinkLabel');
    if (!btn || !label) return;
    let timer = null;

    const copyText = async (text) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (err) { /* fall through to legacy copy */ }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
        body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (err) {
        return false;
      }
    };

    btn.addEventListener('click', async () => {
      const ok = await copyText(linkedinUrl);
      window.clearTimeout(timer);
      label.textContent = ok ? 'Link copied!' : 'Could not copy';
      btn.classList.toggle('is-copied', ok);
      timer = window.setTimeout(() => {
        label.textContent = 'Copy profile link';
        btn.classList.remove('is-copied');
      }, 2400);
    });
  }

  /* ------------------------------------------------------------------------
     Project dialog
     ------------------------------------------------------------------------ */
  let openDialogRef = null;

  function initDialog() {
    const dialog = $('#projectDialog');
    if (!dialog) return;
    const dialogVisual = $('#dialogVisual');
    const dialogBody = $('#dialogBody');
    const dialogClose = $('#dialogClose');
    const dialogPrev = $('#dialogPrev');
    const dialogNext = $('#dialogNext');
    const elIndex = $('#dialogIndex');
    const elCat = $('#dialogCat');
    const elTitle = $('#dialogTitle');
    const elSummary = $('#dialogSummary');
    const elBrief = $('#dialogBrief');
    const elList = $('#dialogList');
    const elTags = $('#dialogTags');

    let currentKey = null;
    let lastTrigger = null;
    let closing = false;
    let closeTimer = null;

    const make = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    };

    const populate = (key, animate = true) => {
      const data = PROJECTS[key];
      const card = $(`.project[data-project="${key}"]`);
      if (!data) return;
      currentKey = key;

      dialog.style.setProperty('--accent', data.accent);
      dialog.style.setProperty('--accent-rgb', data.rgb);

      // Visual column: cloned project art + big index
      dialogVisual.replaceChildren();
      dialogVisual.appendChild(make('span', 'dialog__big-num', data.num));

      const meta = make('div', 'dialog__visual-meta');
      meta.appendChild(make('span', 'dialog__visual-dot'));
      meta.appendChild(make('span', '', `${data.cat} — ${data.date}`));
      dialogVisual.appendChild(meta);

      const artWrap = make('div', 'dialog__art-wrap');
      const art = card ? card.querySelector('.project__art .art') : null;
      if (art) {
        const clone = art.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        artWrap.appendChild(clone);
      }
      dialogVisual.appendChild(artWrap);

      const foot = make('div', 'dialog__visual-foot');
      foot.appendChild(make('span', '', 'From the project archive'));
      foot.appendChild(make('strong', '', data.date));
      dialogVisual.appendChild(foot);

      // Text column
      elIndex.textContent = `${data.num} / 06`;
      elCat.textContent = data.cat;
      elTitle.innerHTML = data.title;
      elSummary.textContent = data.summary;
      elBrief.textContent = data.brief;

      elList.replaceChildren();
      data.built.forEach(item => elList.appendChild(make('li', '', item)));

      elTags.replaceChildren();
      data.tags.forEach(tag => elTags.appendChild(make('li', '', tag)));

      dialogBody.scrollTop = 0;

      if (animate && !reduceMotion) {
        dialogBody.animate(
          [{ opacity: 0.25, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 340, easing: 'cubic-bezier(.16, 1, .3, 1)' }
        );
        artWrap.animate(
          [{ opacity: 0, transform: 'scale(.92) translateY(10px)' }, { opacity: 1, transform: 'scale(1) translateY(0)' }],
          { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' }
        );
      }
    };

    const open = (key, trigger) => {
      if (!PROJECTS[key]) return;
      window.clearTimeout(closeTimer);
      closing = false;
      dialog.classList.remove('is-closing');
      lastTrigger = trigger || document.activeElement;
      populate(key, false);
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        body.classList.add('modal-open');
      }
      if (dialogClose) dialogClose.focus({ preventScroll: true });
    };

    const close = () => {
      if (!dialog.open || closing) return;
      closing = true;
      dialog.classList.add('is-closing');
      const finish = () => {
        closing = false;
        dialog.classList.remove('is-closing');
        if (dialog.open) {
          if (typeof dialog.close === 'function') dialog.close();
          else { dialog.removeAttribute('open'); handleClosed(); }
        }
      };
      if (reduceMotion) finish();
      else closeTimer = window.setTimeout(finish, 230);
    };

    const handleClosed = () => {
      window.clearTimeout(closeTimer);
      closing = false;
      dialog.classList.remove('is-closing');
      body.classList.remove('modal-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
    };

    const step = (direction) => {
      const index = projectOrder.indexOf(currentKey);
      const next = projectOrder[(index + direction + projectOrder.length) % projectOrder.length];
      if (next) populate(next, true);
    };

    $$('.project').forEach(card => {
      card.addEventListener('click', () => open(card.dataset.project, card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(card.dataset.project, card);
        }
      });
    });

    if (dialogClose) dialogClose.addEventListener('click', close);
    if (dialogPrev) dialogPrev.addEventListener('click', () => step(-1));
    if (dialogNext) dialogNext.addEventListener('click', () => step(1));

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) close();
    });
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
    dialog.addEventListener('close', handleClosed);
    dialog.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      }
    });

    openDialogRef = { open, close };
  }

  /* ------------------------------------------------------------------------
     Seamless marquees
     ------------------------------------------------------------------------ */
  function initTickers() {
    $$('.ticker__track').forEach(track => {
      const ticker = track.closest('.ticker');
      const template = track.querySelector('.ticker__group');
      if (!ticker || !template) return;

      const base = template.cloneNode(true);
      const speed = parseFloat(getComputedStyle(track).getPropertyValue('--marquee-speed')) || 36;
      let copies = 0;

      const currentAnim = () => (typeof track.getAnimations === 'function' ? track.getAnimations()[0] : null);
      const currentDuration = () => parseFloat(getComputedStyle(track).animationDuration) || 0;

      const refresh = () => {
        const width = ticker.clientWidth;
        const group = track.firstElementChild;
        if (!width || !group) return;
        const groupWidth = group.getBoundingClientRect().width;
        if (!groupWidth) return;

        // Each half of the track must be at least as wide as the ticker,
        // otherwise the loop runs out of content on wide screens.
        const needed = Math.max(1, Math.ceil((width + 4) / groupWidth));
        const half = needed * groupWidth;
        const duration = half / speed;

        // Keep the current loop phase when the copy count or duration changes.
        const anim = currentAnim();
        const oldDuration = currentDuration();
        const progress = anim && oldDuration > 0
          ? ((Number(anim.currentTime) || 0) % (oldDuration * 1000)) / (oldDuration * 1000)
          : null;

        if (needed !== copies) {
          const frag = document.createDocumentFragment();
          for (let i = 0; i < needed * 2; i++) {
            const clone = base.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            frag.appendChild(clone);
          }
          track.replaceChildren(frag);
          copies = needed;
        }

        track.style.animationDuration = `${duration.toFixed(3)}s`;

        if (progress !== null) {
          const next = currentAnim();
          if (next) {
            try {
              next.currentTime = progress * duration * 1000;
            } catch (err) { /* ignore */ }
          }
        }
      };

      refresh();

      let timer = null;
      const schedule = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(refresh, 140);
      };

      if ('ResizeObserver' in window) {
        new ResizeObserver(schedule).observe(ticker);
      } else {
        window.addEventListener('resize', schedule, { passive: true });
      }
      window.addEventListener('orientationchange', schedule, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(schedule);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function boot() {
    initClock();
    initScrollUI();
    initMenu();
    initHeroCanvas();
    initCursor();
    initMagnetic();
    initTiltAndSpotlights();
    initPhone();
    initTickers();
    initCopy();
    initDialog();
    runPreloader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
