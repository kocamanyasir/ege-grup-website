/**
 * ========================================================
 * EGE GRUP KREDİ YÖNETİM DANIŞMANLIĞI - MAIN JAVASCRIPT
 * ========================================================
 */

// İletişim haritasını yalnızca İletişim sekmesi açıldığında yükle
function loadContactMap() {
  const mapFrame = document.getElementById('contact-map-iframe');
  if (mapFrame && !mapFrame.getAttribute('src') && mapFrame.dataset.src) {
    mapFrame.setAttribute('src', mapFrame.dataset.src);
  }
}

let currentSection = 0;
let isTransitioning = false;
const slides = [
  document.getElementById('slide-0'),
  document.getElementById('slide-1'),
  document.getElementById('slide-2')
];
const navLinks = document.querySelectorAll('.nav-container .nav-link');
const mobileBtns = document.querySelectorAll('.mobile-nav-btn');

const sectionHashes = ['#anasayfa', '#hakkimizda', '#iletisim'];

/**
 * Sekmeler arası yukarıdan aşağıya yumuşak geçiş motoru
 * @param {number} index - Hedef sekme indeksi (0: Ana Sayfa, 1: Hakkımızda, 2: İletişim)
 * @param {Event} [event] - Olay nesnesi
 */
function goToSection(index, event) {
  if (event) event.preventDefault();
  if (index === currentSection || index < 0 || index > 2) return;
  if (isTransitioning) return;
  isTransitioning = true;

  const prevIndex = currentSection;
  currentSection = index;

  const outgoingSlide = slides[prevIndex];
  const incomingSlide = slides[currentSection];

  // 1. Önceki slayt aşağı doğru süzülerek çıkar
  if (outgoingSlide) {
    outgoingSlide.classList.remove('active-tab');
    outgoingSlide.classList.add('exit-down');
  }

  // 2. Yeni slayt yukarıdan yumuşakça süzülerek sahneye oturur
  if (incomingSlide) {
    incomingSlide.classList.remove('exit-down');
    incomingSlide.scrollTop = 0;
    requestAnimationFrame(() => {
      incomingSlide.classList.add('active-tab');
      if (index === 1 && typeof syncAboutCarousel === 'function') {
        syncAboutCarousel();
      }
      if (index === 2) {
        loadContactMap();
      }
    });
  }

  // 3. Geçiş tamamlanınca eski slaytın sınıflarını temizle
  setTimeout(() => {
    if (outgoingSlide) outgoingSlide.classList.remove('exit-down');
    isTransitioning = false;
  }, 420);

  // 4. Masaüstü Navigasyon Vurgusu
  navLinks.forEach((link, i) => {
    if (i === index) link.classList.add('active-nav');
    else link.classList.remove('active-nav');
  });

  // 5. Mobil Navigasyon Butonları
  mobileBtns.forEach((btn, i) => {
    if (i === index) {
      btn.classList.add('text-[#FBBF24]');
      btn.classList.remove('text-stone-300');
    } else {
      btn.classList.remove('text-[#FBBF24]');
      btn.classList.add('text-stone-300');
    }
  });

  // 6. URL Hash Güncelleme
  if (window.location.hash !== sectionHashes[index]) {
    history.pushState(null, null, sectionHashes[index]);
  }
}

// URL Hash Kontrolü ve Başlangıç Konumu
function checkHash() {
  const hash = window.location.hash;
  let target = 0;
  if (hash === '#hakkimizda') target = 1;
  else if (hash === '#iletisim') target = 2;

  if (target !== currentSection) {
    slides.forEach((slide, i) => {
      if (i === target) {
        slide.classList.add('active-tab');
        slide.classList.remove('exit-down');
      } else {
        slide.classList.remove('active-tab', 'exit-down');
      }
    });
    currentSection = target;
    if (target === 2) {
      loadContactMap();
    }
    navLinks.forEach((link, i) => {
      if (i === target) link.classList.add('active-nav');
      else link.classList.remove('active-nav');
    });
    mobileBtns.forEach((btn, i) => {
      if (i === target) {
        btn.classList.add('text-[#FBBF24]');
        btn.classList.remove('text-stone-300');
      } else {
        btn.classList.remove('text-[#FBBF24]');
        btn.classList.add('text-stone-300');
      }
    });
  }
}

window.addEventListener('popstate', checkHash);
window.addEventListener('DOMContentLoaded', checkHash);

// Klavye Yön Tuşları ve Tab İle Sekme Döngüsü (0 -> 1 -> 2 -> 0)
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'Tab') {
    e.preventDefault();
    const nextSection = e.shiftKey ? (currentSection + 2) % 3 : (currentSection + 1) % 3;
    goToSection(nextSection);
    return;
  }
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') goToSection(Math.min(currentSection + 1, 2));
  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') goToSection(Math.max(currentSection - 1, 0));
});

// Mobil & Tablet Kart Karuseli (Telefonda <640px 1 Kart, Tablette 640-1023px Yan Yana 2 Kart)
let currentMobileCard = 0;
const mobileCards = Array.from(document.querySelectorAll('#slide-0 .hop-card'));

function isTabletCardView() {
  return window.innerWidth >= 768 && window.innerWidth < 1024;
}

function applyMobileCardsVisibility() {
  if (!mobileCards.length) return;
  if (isTabletCardView()) {
    const startIdx = Math.min(currentMobileCard, Math.max(0, mobileCards.length - 2));
    currentMobileCard = startIdx;
    mobileCards.forEach((card, i) => {
      const visible = (i === startIdx || i === startIdx + 1);
      card.classList.toggle('mobile-active-card', visible);
    });
  } else {
    mobileCards.forEach((card, i) => {
      card.classList.toggle('mobile-active-card', i === currentMobileCard);
    });
  }
}

function changeMobileCard(direction) {
  if (!mobileCards.length) return;
  if (isTabletCardView()) {
    const pairCount = Math.max(1, mobileCards.length - 1);
    currentMobileCard = ((currentMobileCard + direction) % pairCount + pairCount) % pairCount;
  } else {
    currentMobileCard = (currentMobileCard + direction + mobileCards.length) % mobileCards.length;
  }
  applyMobileCardsVisibility();
}

window.addEventListener('DOMContentLoaded', applyMobileCardsVisibility);
window.addEventListener('resize', applyMobileCardsVisibility, { passive: true });

// Mobilde Harita Dokunma Kilidi (Kaydırma sırasında haritanın parmağı tutmasını önler)
function toggleMobileMapInteractive(enable) {
  const shield = document.getElementById('map-touch-shield');
  const lockBtn = document.getElementById('map-lock-btn');
  if (!shield || !lockBtn) return;

  if (enable) {
    shield.classList.add('hidden');
    lockBtn.classList.remove('hidden');
  } else {
    shield.classList.remove('hidden');
    lockBtn.classList.add('hidden');
  }
}

// Mobilde & Tablette Hakkımızda 5 Özellik Kartları Dinamik Yatay Karuseli
const aboutTrack = document.getElementById('about-features-track');
const aboutDots = Array.from(document.querySelectorAll('.about-dot'));
let currentAboutFeature = 0;

function getAboutScrollStops() {
  if (!aboutTrack || window.innerWidth >= 1024) return [0];
  const boxes = Array.from(aboutTrack.querySelectorAll('.feature-box'));
  const maxScroll = Math.max(0, aboutTrack.scrollWidth - aboutTrack.clientWidth);
  if (!boxes.length || maxScroll <= 4) return [0];

  const stops = [];
  boxes.forEach((box) => {
    const pos = Math.min(maxScroll, Math.max(0, Math.round(box.offsetLeft - aboutTrack.offsetLeft)));
    if (!stops.length || pos - stops[stops.length - 1] > 16) {
      stops.push(pos);
    }
  });

  if (stops[stops.length - 1] < maxScroll - 16) {
    stops.push(maxScroll);
  } else {
    stops[stops.length - 1] = maxScroll;
  }
  return stops;
}

function getClosestAboutStopIndex(stops) {
  if (!aboutTrack || !stops.length) return 0;
  const maxScroll = Math.max(0, aboutTrack.scrollWidth - aboutTrack.clientWidth);
  const left = aboutTrack.scrollLeft;
  if (maxScroll > 4 && left >= maxScroll - 8) return stops.length - 1;

  let closestIdx = 0;
  let minDist = Infinity;
  stops.forEach((stop, idx) => {
    const dist = Math.abs(stop - left);
    if (dist < minDist) {
      minDist = dist;
      closestIdx = idx;
    }
  });
  return closestIdx;
}

function updateAboutDots(activeIdx, stopCount) {
  const total = stopCount || getAboutScrollStops().length;
  currentAboutFeature = Math.min(activeIdx, Math.max(0, total - 1));
  aboutDots.forEach((dot, i) => {
    dot.classList.toggle('hidden', i >= total);
    if (i === currentAboutFeature) {
      dot.classList.add('w-5', 'bg-[#FBBF24]');
      dot.classList.remove('w-1.5', 'bg-white/30');
    } else {
      dot.classList.remove('w-5', 'bg-[#FBBF24]');
      dot.classList.add('w-1.5', 'bg-white/30');
    }
  });
}

function syncAboutCarousel() {
  if (!aboutTrack || window.innerWidth >= 1024) return;
  const stops = getAboutScrollStops();
  const closestIdx = getClosestAboutStopIndex(stops);
  updateAboutDots(closestIdx, stops.length);
}

function goToAboutFeature(index) {
  if (!aboutTrack) return;
  const stops = getAboutScrollStops();
  if (!stops.length) return;
  const targetIdx = ((index % stops.length) + stops.length) % stops.length;
  aboutTrack.scrollTo({ left: stops[targetIdx], behavior: 'smooth' });
  updateAboutDots(targetIdx, stops.length);
}

function scrollAboutFeature(delta) {
  goToAboutFeature(currentAboutFeature + delta);
}

if (aboutTrack) {
  window.addEventListener('DOMContentLoaded', syncAboutCarousel);
  window.addEventListener('resize', syncAboutCarousel, { passive: true });

  aboutTrack.addEventListener('scroll', () => {
    if (window.innerWidth >= 1024) return;
    const stops = getAboutScrollStops();
    const closestIdx = getClosestAboutStopIndex(stops);
    if (closestIdx !== currentAboutFeature) {
      updateAboutDots(closestIdx, stops.length);
    }
  }, { passive: true });

  // Fare / Pointer ile Sürükleyerek Kaydırma (Özellikle masaüstü mobil görünüm testleri ve hibrit cihazlar için)
  let aboutDragActive = false;
  let aboutDragStartX = 0;
  let aboutDragStartScroll = 0;

  aboutTrack.addEventListener('pointerdown', (e) => {
    if (window.innerWidth >= 1024 || e.pointerType === 'touch') return;
    aboutDragActive = true;
    aboutDragStartX = e.clientX;
    aboutDragStartScroll = aboutTrack.scrollLeft;
    aboutTrack.classList.add('is-dragging');
    aboutTrack.style.scrollSnapType = 'none';
    aboutTrack.style.scrollBehavior = 'auto';
  });

  window.addEventListener('pointermove', (e) => {
    if (!aboutDragActive) return;
    const dx = e.clientX - aboutDragStartX;
    aboutTrack.scrollLeft = aboutDragStartScroll - dx;
  });

  const endAboutDrag = () => {
    if (!aboutDragActive) return;
    aboutDragActive = false;
    aboutTrack.classList.remove('is-dragging');
    aboutTrack.style.scrollSnapType = '';
    aboutTrack.style.scrollBehavior = '';

    const stops = getAboutScrollStops();
    goToAboutFeature(getClosestAboutStopIndex(stops));
  };

  window.addEventListener('pointerup', endAboutDrag);
  window.addEventListener('pointercancel', endAboutDrag);
}

// Ana Sayfa Mobil & Tablet Kart Sürükle-Bırak (Hem 1 Kart Hem 2 Kart Görünümünde Akıcı Sürükleme)
const slide0Grid = document.querySelector('#slide-0 .grid');
if (slide0Grid) {
  let cardDragActive = false;
  let cardDragStartX = 0;
  let cardDragStartY = 0;
  let cardDragDx = 0;
  let cardDragDy = 0;

  slide0Grid.addEventListener('pointerdown', (e) => {
    if (window.innerWidth >= 1024 || currentSection !== 0) return;
    if (e.target.closest('.mobile-card-arrow')) return;
    cardDragActive = true;
    cardDragStartX = e.clientX;
    cardDragStartY = e.clientY;
    cardDragDx = 0;
    cardDragDy = 0;
    slide0Grid.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!cardDragActive) return;
    cardDragDx = e.clientX - cardDragStartX;
    cardDragDy = e.clientY - cardDragStartY;
    if (Math.abs(cardDragDx) > Math.abs(cardDragDy) && Math.abs(cardDragDx) > 8) {
      slide0Grid.style.transform = 'translateX(' + (cardDragDx * 0.28) + 'px)';
      slide0Grid.style.opacity = String(Math.max(0.7, 1 - Math.abs(cardDragDx) / 480));
    }
  });

  const endCardDrag = () => {
    if (!cardDragActive) return;
    const finalDx = cardDragDx;
    const finalDy = cardDragDy;
    cardDragActive = false;

    slide0Grid.style.transition = '';
    slide0Grid.style.transform = '';
    slide0Grid.style.opacity = '';

    if (Math.abs(finalDx) > Math.abs(finalDy) && Math.abs(finalDx) > 42) {
      changeMobileCard(finalDx < 0 ? 1 : -1);
    }
  };

  window.addEventListener('pointerup', endCardDrag);
  window.addEventListener('pointercancel', endCardDrag);
}

// Dikey Mobil Swipe (Kaydırılabilir Olmayan Sekmelerde Yukarı/Aşağı Sekme Geçişi)
let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;

window.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  touchEndY = e.changedTouches[0].screenY;
  const diffX = touchEndX - touchStartX;
  const diffY = touchEndY - touchStartY;

  // Yatay kaydırmalarda dikey sekme atlama yapma
  if (Math.abs(diffX) > Math.abs(diffY)) return;

  // Aktif sekme dikeyde kaydırılabiliyorsa (ör. İletişim veya yatay ekran) swipe ile sekme değiştirme, scroll çalışsın
  const activeSlide = slides[currentSection];
  if (activeSlide && activeSlide.scrollHeight > activeSlide.clientHeight + 4) {
    return;
  }

  if (Math.abs(diffY) > 45) {
    if (diffY < 0) goToSection(Math.min(currentSection + 1, 2));
    else goToSection(Math.max(currentSection - 1, 0));
  }
}, { passive: true });
