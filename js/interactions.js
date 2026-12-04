/* ===== INTERACTIONS.JS =====
   Number flip animation, magnetic mouse effects,
   smooth reveal animations, parallax tilt on cards
*/

(function () {
  'use strict';

  /* ---------- 0. NAV SCROLL: transparent → solid on scroll ---------- */
  var homeNav = document.querySelector('.home-nav');
  if (homeNav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) homeNav.classList.add('is-scrolled');
      else homeNav.classList.remove('is-scrolled');
    }, { passive: true });
  }

  /* ---------- 1. NUMBER FLIP / COUNTER ANIMATION ---------- */

  function createFlipCounter(el) {
    var text = el.textContent.trim();
    var suffix = text.replace(/[0-9.]/g, '');
    var numStr = text.replace(/[^0-9.]/g, '');
    if (!numStr || isNaN(Number(numStr))) return;

    el.innerHTML = '';

    var digits = numStr.split('');

    digits.forEach(function (d, i) {
      if (d === '.') {
        var dot = document.createElement('span');
        dot.className = 'flip-suffix';
        dot.textContent = '.';
        dot.style.transitionDelay = (i * 0.15) + 's';
        el.appendChild(dot);
        return;
      }

      var slot = document.createElement('span');
      slot.className = 'flip-slot';

      var inner = document.createElement('span');
      inner.className = 'flip-inner';
      inner.style.transitionDelay = (i * 0.15) + 's';

      for (var n = 0; n <= 9; n++) {
        var span = document.createElement('span');
        span.textContent = n;
        inner.appendChild(span);
      }

      inner.style.transform = 'translateY(0)';
      slot.appendChild(inner);
      el.appendChild(slot);

      inner._target = parseInt(d, 10);
    });

    if (suffix) {
      var suf = document.createElement('span');
      suf.className = 'flip-suffix';
      suf.textContent = suffix;
      suf.style.transitionDelay = (digits.length * 0.15 + 0.3) + 's';
      el.appendChild(suf);
    }

    el._flipReady = true;

    if (el.classList.contains('revealed') && !el._flipped) {
      el._flipped = true;
      setTimeout(function () { animateFlip(el); }, 50);
    }
  }

  function animateFlip(el) {
    var inners = el.querySelectorAll('.flip-inner');
    inners.forEach(function (inner) {
      var target = inner._target;
      inner.style.transform = 'translateY(-' + (target * 1.05) + 'em)';
    });
    var suf = el.querySelector('.flip-suffix');
    if (suf) suf.style.opacity = '1';
  }


  /* ---------- 2. CUSTOM CURSOR / MOUSE GLOW ---------- */

  var cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  var cursorDot = document.createElement('div');
  cursorDot.className = 'cursor-dot';
  document.body.appendChild(cursorDot);

  var mouseX = 0, mouseY = 0;
  var cursorX = 0, cursorY = 0;
  var dotX = 0, dotY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updateCursor() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    cursor.style.transform = 'translate(' + (cursorX - 20) + 'px, ' + (cursorY - 20) + 'px)';

    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    cursorDot.style.transform = 'translate(' + (dotX - 4) + 'px, ' + (dotY - 4) + 'px)';

    requestAnimationFrame(updateCursor);
  }
  requestAnimationFrame(updateCursor);

  document.addEventListener('mouseover', function (e) {
    var target = e.target.closest('a, button, .work-card-image, .service-row, .contact-cta, .testimonial-card');
    if (target) {
      cursor.classList.add('cursor-hover');
      cursorDot.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', function (e) {
    var target = e.target.closest('a, button, .work-card-image, .service-row, .contact-cta, .testimonial-card');
    if (target) {
      cursor.classList.remove('cursor-hover');
      cursorDot.classList.remove('cursor-hover');
    }
  });

  document.addEventListener('mouseleave', function () {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', function () {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
  });


  /* ---------- 3. MAGNETIC HOVER EFFECT ON BUTTONS / NAV ---------- */

  var magneticEls = document.querySelectorAll('.nav-links a, .contact-cta, .about-link');

  magneticEls.forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var rect = el.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = 'translate(' + (x * 0.3) + 'px, ' + (y * 0.3) + 'px)';
    });
    el.addEventListener('mouseleave', function () {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    el.addEventListener('mouseenter', function () {
      el.style.transition = 'none';
    });
  });


  /* ---------- 4. SPOTLIGHT BORDER GLOW ON WORK CARDS ---------- */

  var cards = document.querySelectorAll('.work-card-image');
  cards.forEach(function (card) {
    var glowBorder = document.createElement('div');
    glowBorder.className = 'card-glow-border';
    card.appendChild(glowBorder);

    var glowInner = document.createElement('div');
    glowInner.className = 'card-glow-inner';
    card.appendChild(glowInner);

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      glowBorder.style.setProperty('--glow-x', x + 'px');
      glowBorder.style.setProperty('--glow-y', y + 'px');
      glowInner.style.setProperty('--glow-x', x + 'px');
      glowInner.style.setProperty('--glow-y', y + 'px');

      var rotateX = ((0.5 - (y / rect.height)) * 4);
      var rotateY = (((x / rect.width) - 0.5) * 4);
      card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    card.addEventListener('mouseenter', function () {
      glowBorder.style.opacity = '1';
      glowInner.style.opacity = '1';
      card.style.transition = 'transform 0.1s ease-out';
    });

    card.addEventListener('mouseleave', function () {
      glowBorder.style.opacity = '0';
      glowInner.style.opacity = '0';
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s';
    });
  });


  /* ---------- 5. SCROLL-TRIGGERED REVEALS ---------- */

  function addRevealClass(selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('reveal');
    });
  }

  // Home page reveals
  addRevealClass('.section-label');
  addRevealClass('.work-card');
  addRevealClass('.about-image');
  addRevealClass('.about-content h2');
  addRevealClass('.about-content p');
  addRevealClass('.about-link');
  addRevealClass('.about-stats');
  addRevealClass('.service-row');
  addRevealClass('.contact-text h2');
  addRevealClass('.contact-cta');

  // Case study page reveals
  addRevealClass('.case-hero-content');
  addRevealClass('.case-section-header');
  addRevealClass('.case-heading');
  addRevealClass('.case-body');
  addRevealClass('.case-overview-left');
  addRevealClass('.case-overview-right');
  addRevealClass('.case-image-row');
  addRevealClass('.case-tags');
  addRevealClass('.case-gallery');
  addRevealClass('.case-stat');
  addRevealClass('.cs-card');
  addRevealClass('.case-next');
  addRevealClass('.final-design-col');

  function revealElement(el) {
    if (el.classList.contains('revealed')) return;
    el.classList.add('revealed');
    var stats = el.querySelectorAll('.stat-number');
    if (el.classList.contains('stat-number')) stats = [el];
    stats.forEach(function (s) {
      if (s._flipReady && !s._flipped) {
        s._flipped = true;
        animateFlip(s);
      }
    });
  }

  /* ---------- INIT: Set up flip counters + dedicated flip observer ---------- */
  var allStatEls = document.querySelectorAll('.stat-number');
  allStatEls.forEach(function (el) {
    createFlipCounter(el);
    el.classList.add('reveal');
  });

  function triggerFlip(el) {
    if (el._flipReady && !el._flipped) {
      el._flipped = true;
      animateFlip(el);
    }
  }

  if ('IntersectionObserver' in window) {
    var flipObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          triggerFlip(entry.target);
          flipObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });

    allStatEls.forEach(function (el) {
      flipObserver.observe(el);
    });
  }

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -20px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  function checkReveals() {
    var viewH = window.innerHeight;
    document.querySelectorAll('.reveal:not(.revealed)').forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < viewH - 20 && rect.bottom > 0) {
        revealElement(el);
      }
    });
  }
  window.addEventListener('scroll', checkReveals, { passive: true });
  checkReveals();

  window.addEventListener('load', function () {
    setTimeout(function () {
      document.querySelectorAll('.stat-number').forEach(function (s) {
        if (s._flipReady && !s._flipped) {
          var rect = s.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            s._flipped = true;
            animateFlip(s);
          }
        }
      });
    }, 300);
  });


  /* ---------- 6. SERVICE ROW HOVER SLIDE EFFECT ---------- */

  var serviceRows = document.querySelectorAll('.service-row');
  serviceRows.forEach(function (row) {
    row.addEventListener('mouseenter', function () {
      row.classList.add('service-active');
    });
    row.addEventListener('mouseleave', function () {
      row.classList.remove('service-active');
    });
  });


  /* ---------- 7. PARALLAX ON SCROLL ---------- */

  var heroText = document.querySelector('.hero-text');
  var heroStats = document.querySelector('.hero-stats');
  var caseHeroContent = document.querySelector('.case-hero-content');
  var caseHeroBg = document.querySelector('.case-hero-bg');

  var parallaxImages = document.querySelectorAll('.case-image-row img, .case-gallery img');

  window.addEventListener('scroll', function () {
    var scrollY = window.pageYOffset;

    if (heroText && scrollY < 1200) {
      heroText.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
      heroText.style.opacity = 1 - (scrollY / 800);
    }
    if (heroStats && scrollY < 1200) {
      heroStats.style.transform = 'translateY(' + (scrollY * 0.08) + 'px)';
      heroStats.style.opacity = 1 - (scrollY / 900);
    }

    if (caseHeroContent && scrollY < 800) {
      caseHeroContent.style.transform = 'translateY(' + (scrollY * 0.08) + 'px)';
      caseHeroContent.style.opacity = Math.max(0, 1 - (scrollY / 1000));
    }
    if (caseHeroBg && scrollY < 800) {
      caseHeroBg.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
    }

    parallaxImages.forEach(function (img) {
      var rect = img.getBoundingClientRect();
      var viewH = window.innerHeight;
      if (rect.top < viewH && rect.bottom > 0) {
        var progress = (viewH - rect.top) / (viewH + rect.height);
        var offset = (progress - 0.5) * 20;
        img.style.transform = 'translateY(' + offset + 'px)';
      }
    });
  }, { passive: true });


  /* ---------- 8. CASE STUDY IMAGE HOVER GLOW ---------- */

  var caseImages = document.querySelectorAll('.case-image-row img, .case-gallery img');
  caseImages.forEach(function (img) {
    img.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), filter 0.6s, box-shadow 0.6s';
    img.addEventListener('mouseenter', function () {
      img.style.transform = 'scale(1.015)';
      img.style.boxShadow = '0 20px 50px -10px rgba(0,0,0,0.4)';
    });
    img.addEventListener('mouseleave', function () {
      img.style.transform = 'scale(1)';
      img.style.boxShadow = 'none';
    });
  });


  /* ---------- 9. CASE SECTION HEADER LINE ANIMATION ---------- */

  var sectionLines = document.querySelectorAll('.case-section-line');
  if ('IntersectionObserver' in window) {
    var lineObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('line-animate');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    sectionLines.forEach(function (line) { lineObserver.observe(line); });
  }


  /* ---------- 10. SMOOTH SECTION NUMBER COUNTER FOR CASE STUDIES ---------- */

  var caseNumbers = document.querySelectorAll('.case-section-number');
  caseNumbers.forEach(function (num) {
    num.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)';
    num.style.opacity = '0';
    num.style.transform = 'translateX(-10px)';
  });
  if ('IntersectionObserver' in window) {
    var numObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          numObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    caseNumbers.forEach(function (num) { numObserver.observe(num); });
  }


  /* ---------- 11. VIDEO AUTOPLAY ON SCROLL ---------- */

  var autoplayVideos = document.querySelectorAll('.final-design-media video');
  if ('IntersectionObserver' in window && autoplayVideos.length) {
    var videoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(function () { /* autoplay blocked */ });
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 });
    autoplayVideos.forEach(function (v) { videoObserver.observe(v); });
  }


})();
