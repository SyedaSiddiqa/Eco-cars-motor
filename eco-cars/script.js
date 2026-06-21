// Heart toggle
document.querySelectorAll('.heart, .fav-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const icon = this.querySelector('i');
    icon.classList.toggle('far');
    icon.classList.toggle('fas');
    icon.style.color = icon.classList.contains('fas') ? '#cc0000' : '';
  });
});

// Search tabs
document.querySelectorAll('.search-tabs .nav-link').forEach(tab => {
  tab.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.search-tabs .nav-link').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});

// Reg input uppercase
const regInput = document.querySelector('.reg-input');
if (regInput) {
  regInput.addEventListener('input', function() {
    this.value = this.value.toUpperCase();
  });
}

// ─── HERO CAROUSEL ───
const heroSlides = [
  {
    bg: 'https://images.67degreescdn.co.uk/CHjcJy2un4IiUwOKZrmm9YI8eQA=/1439x809/smart/247/6/03d766ec66c0c3fddd42_adobestock_324701559_editorial_use_only.jpeg',
    title: 'Eco Cars Motor Company',
  },
  {
    bg: 'https://images.67degreescdn.co.uk/e-ql_oDUzs9SLAk9co26uDdGln0=/1439x809/smart/247/6/055287d5c8205661a636_vehicle-sourcing.jpg',
    title: 'Eco Cars Motor Company',
  },
  
];

let currentSlide = 0;
const heroBgOverlay = document.querySelector('.hero-bg-overlay');
const heroTitle = document.querySelector('.hero-content h1');
const heroSub = document.querySelector('.hero-content .hero-subtitle');
const heroDots = document.querySelectorAll('.hero-dot');

function goToSlide(index) {
  currentSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[currentSlide];

  if (heroBgOverlay) heroBgOverlay.style.backgroundImage = `url('${slide.bg}')`;
  if (heroTitle) {
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(20px)';
    setTimeout(() => {
      heroTitle.textContent = slide.title;
      heroTitle.style.opacity = '1';
      heroTitle.style.transform = 'translateY(0)';
    }, 300);
  }
  if (heroSub) {
    heroSub.style.opacity = '0';
    setTimeout(() => {
      heroSub.textContent = slide.sub;
      heroSub.style.opacity = '1';
    }, 400);
  }
  heroDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
document.querySelector('.hero-arrow.next')?.addEventListener('click', () => goToSlide(currentSlide + 1));
heroDots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));
setInterval(() => goToSlide(currentSlide + 1), 5000);

// ─── READ MORE ───
const readMoreBtn = document.querySelector('.read-more');
const aboutExtra = document.querySelector('.about-extra');
if (readMoreBtn && aboutExtra) {
  readMoreBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const isOpen = aboutExtra.classList.toggle('open');
    this.innerHTML = isOpen
      ? 'Read less <i class="fas fa-arrow-up"></i>'
      : 'Read more <i class="fas fa-arrow-right"></i>';
  });
}

// ─── USED VEHICLES SLIDER ───
const vehicleTrack = document.querySelector('.vehicle-track');
if (vehicleTrack) {
  const cards = vehicleTrack.querySelectorAll('.vehicle-card-wrap');
  const totalCards = cards.length;
  const dots = document.querySelectorAll('.vehicle-dot');
  let currentVehicle = 0;

  const visibleCards = () =>
    window.innerWidth >= 992 ? 3 : window.innerWidth >= 768 ? 2 : 1;

  function updateVehicleSlider() {
    const visible = visibleCards();
    const cardWidth = vehicleTrack.parentElement.offsetWidth / visible;
    cards.forEach(c => c.style.width = cardWidth + 'px');
    vehicleTrack.style.transform = `translateX(-${currentVehicle * cardWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentVehicle));
  }

  function goTo(index) {
    const visible = visibleCards();
    const maxIndex = totalCards - visible;
    currentVehicle = Math.max(0, Math.min(index, maxIndex));
    updateVehicleSlider();
  }

  function nextVehicle() {
    const visible = visibleCards();
    const maxIndex = totalCards - visible;
    currentVehicle = currentVehicle >= maxIndex ? 0 : currentVehicle + 1;
    updateVehicleSlider();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  updateVehicleSlider();
  window.addEventListener('resize', updateVehicleSlider);
  setInterval(nextVehicle, 3500);

  // Touch support
  let startX = 0;
  vehicleTrack.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
  vehicleTrack.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextVehicle() : goTo(currentVehicle - 1);
    }
  });
}

// ─── SIDE PANEL ───
const sidePanel = document.getElementById('sidePanel');
const sidePanelClose = document.getElementById('sidePanelClose');
const sidePanelOverlay = document.getElementById('sidePanelOverlay');

function openPanel() {
  sidePanel?.classList.add('open');
  sidePanelOverlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';
}

function closePanel() {
  sidePanel?.classList.remove('open');
  sidePanelOverlay?.classList.remove('open');
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.width = '';
}

// ALL .nav-menu-trigger elements — desktop icon bar + mobile button
document.querySelectorAll('.nav-menu-trigger').forEach(el => {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    openPanel();
  });
});

sidePanelClose?.addEventListener('click', closePanel);
sidePanelOverlay?.addEventListener('click', closePanel);

// Side panel sub-menu toggles
document.querySelectorAll('.sp-menu-item.has-sub .sp-menu-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const item = this.closest('.sp-menu-item');
    item.classList.toggle('open');
  });
});