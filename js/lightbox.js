// Lightbox - click images to view enlarged, with arrow navigation for groups
(function () {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = '<button class="lightbox-close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg></button><button class="lightbox-prev" aria-label="Previous"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 4l-8 8 8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="lightbox-img-wrap"><img class="lightbox-img" /></div><button class="lightbox-next" aria-label="Next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 4l8 8-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="lightbox-zoom-controls"><button class="lightbox-zoom-out" aria-label="Zoom out"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg></button><span class="lightbox-zoom-level">100%</span><button class="lightbox-zoom-in" aria-label="Zoom in"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg></button><button class="lightbox-zoom-reset" aria-label="Reset zoom">Reset</button></div>';
  document.body.appendChild(overlay);

  const img = overlay.querySelector('.lightbox-img');
  const closeBtn = overlay.querySelector('.lightbox-close');
  const prevBtn = overlay.querySelector('.lightbox-prev');
  const nextBtn = overlay.querySelector('.lightbox-next');
  const zoomInBtn = overlay.querySelector('.lightbox-zoom-in');
  const zoomOutBtn = overlay.querySelector('.lightbox-zoom-out');
  const zoomResetBtn = overlay.querySelector('.lightbox-zoom-reset');
  const zoomLevelEl = overlay.querySelector('.lightbox-zoom-level');

  var currentGroup = null;
  var currentIndex = 0;
  var zoom = 1;
  var panX = 0;
  var panY = 0;
  var MIN_ZOOM = 0.5;
  var MAX_ZOOM = 4;
  var ZOOM_STEP = 0.25;

  function applyTransform() {
    img.style.transform = 'translate(' + panX + 'px, ' + panY + 'px) scale(' + zoom + ')';
    zoomLevelEl.textContent = Math.round(zoom * 100) + '%';
    img.style.cursor = zoom > 1 ? 'grab' : 'zoom-in';
  }
  function zoomIn() {
    zoom = Math.min(MAX_ZOOM, Math.round((zoom + ZOOM_STEP) * 100) / 100);
    if (zoom <= 1) { panX = 0; panY = 0; }
    applyTransform();
  }
  function zoomOut() {
    zoom = Math.max(MIN_ZOOM, Math.round((zoom - ZOOM_STEP) * 100) / 100);
    if (zoom <= 1) { panX = 0; panY = 0; }
    applyTransform();
  }
  function zoomReset() {
    zoom = 1;
    panX = 0;
    panY = 0;
    applyTransform();
  }

  zoomInBtn.addEventListener('click', function(e) { e.stopPropagation(); zoomIn(); });
  zoomOutBtn.addEventListener('click', function(e) { e.stopPropagation(); zoomOut(); });
  zoomResetBtn.addEventListener('click', function(e) { e.stopPropagation(); zoomReset(); });
  closeBtn.addEventListener('click', function(e) { e.stopPropagation(); close(); });

  // Mouse wheel zoom
  overlay.addEventListener('wheel', function(e) {
    if (!overlay.classList.contains('active')) return;
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  }, { passive: false });

  // Drag-to-pan when zoomed
  var isDragging = false;
  var dragStartX = 0, dragStartY = 0;
  var panStartX = 0, panStartY = 0;

  img.addEventListener('mousedown', function(e) {
    if (zoom <= 1) return;
    e.preventDefault();
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    panStartX = panX;
    panStartY = panY;
    img.style.cursor = 'grabbing';
    img.style.transition = 'none';
  });
  document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    panX = panStartX + (e.clientX - dragStartX);
    panY = panStartY + (e.clientY - dragStartY);
    applyTransform();
  });
  document.addEventListener('mouseup', function() {
    if (!isDragging) return;
    isDragging = false;
    img.style.cursor = zoom > 1 ? 'grab' : 'zoom-in';
    img.style.transition = '';
  });

  // Touch support for drag
  img.addEventListener('touchstart', function(e) {
    if (zoom <= 1 || e.touches.length !== 1) return;
    isDragging = true;
    dragStartX = e.touches[0].clientX;
    dragStartY = e.touches[0].clientY;
    panStartX = panX;
    panStartY = panY;
    img.style.transition = 'none';
  }, { passive: true });
  document.addEventListener('touchmove', function(e) {
    if (!isDragging || e.touches.length !== 1) return;
    panX = panStartX + (e.touches[0].clientX - dragStartX);
    panY = panStartY + (e.touches[0].clientY - dragStartY);
    applyTransform();
  }, { passive: true });
  document.addEventListener('touchend', function() {
    if (!isDragging) return;
    isDragging = false;
    img.style.transition = '';
  });

  function updateArrows() {
    if (!currentGroup || currentGroup.length <= 1) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    } else {
      prevBtn.style.display = currentIndex > 0 ? 'flex' : 'none';
      nextBtn.style.display = currentIndex < currentGroup.length - 1 ? 'flex' : 'none';
    }
  }

  function showImage(index) {
    currentIndex = index;
    img.src = currentGroup[currentIndex].src;
    zoomReset();
    updateArrows();
  }

  // Close on click overlay or press Escape
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'ArrowLeft' && currentGroup && currentIndex > 0) {
      showImage(currentIndex - 1);
    }
    if (e.key === 'ArrowRight' && currentGroup && currentIndex < currentGroup.length - 1) {
      showImage(currentIndex + 1);
    }
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomIn(); }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomOut(); }
    if (e.key === '0') { e.preventDefault(); zoomReset(); }
  });

  prevBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (currentGroup && currentIndex > 0) showImage(currentIndex - 1);
  });

  nextBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (currentGroup && currentIndex < currentGroup.length - 1) showImage(currentIndex + 1);
  });

  function open(src, group, index) {
    currentGroup = group || null;
    currentIndex = index || 0;
    img.src = src;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    zoomReset();
    updateArrows();
  }

  function close() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    currentGroup = null;
  }

  // Persona slides - grouped for arrow navigation
  var personaSlides = document.querySelectorAll('.persona-slide');
  if (personaSlides.length > 0) {
    var personaGroup = Array.from(personaSlides);
    personaSlides.forEach(function(el, i) {
      el.style.cursor = 'zoom-in';
      el.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        open(this.src, personaGroup, i);
      });
    });
  }

  // Attach to all other case study images (not persona slides)
  document.querySelectorAll('.case-image-row img, .case-image-full, .kino-quadrant img, .kino-audience-flow-img, .case-section img').forEach(function (el) {
    if (el.classList.contains('persona-slide')) return; // skip, already handled
    el.style.cursor = 'zoom-in';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      open(this.src);
    });
  });
})();
