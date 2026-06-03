/**
 * ============================================
 * DIGITAL PHILOSOPHY - SCRIPT.JS
 * ============================================
 * Повна реалізація без сторонніх бібліотек
 */

// ============================================
// 1. STICKY HEADER
// ============================================

class StickyHeader {
  constructor() {
    this.header = document.querySelector('.header');
    this.scrollThreshold = 50;
    if (!this.header) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
  }

  onScroll() {
    if (window.scrollY > this.scrollThreshold) {
      this.header.classList.add('header--scrolled');
    } else {
      this.header.classList.remove('header--scrolled');
    }
  }
}

// ============================================
// 2. BURGER MENU
// ============================================

class BurgerMenu {
  constructor() {
    this.toggle = document.querySelector('.header__toggle');
    this.nav = document.querySelector('.header__nav');
    this.burger = document.querySelector('.header__burger');
    this.links = document.querySelectorAll('.header__link, .header__btn');
    
    if (!this.toggle || !this.nav || !this.burger) {
      console.warn('⚠️ Burger menu elements not found');
      return;
    }
    this.init();
  }

  init() {
    this.burger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.toggleMenu();
    });

    this.links.forEach(link => {
      link.addEventListener('click', () => {
        setTimeout(() => this.closeMenu(), 100);
      });
    });

    document.addEventListener('click', (e) => {
      if (this.toggle.checked && 
          !this.nav.contains(e.target) && 
          !this.burger.contains(e.target)) {
        this.closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.toggle.checked) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.toggle.checked = !this.toggle.checked;
  }

  closeMenu() {
    this.toggle.checked = false;
  }
}

// ============================================
// 3. GO TOP BUTTON
// ============================================

class GoTopButton {
  constructor() {
    this.button = document.querySelector('.go-top');
    this.scrollThreshold = window.innerHeight;
    if (!this.button) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    this.button.addEventListener('click', (e) => {
      e.preventDefault();
      this.scrollToTop();
    });
  }

  onScroll() {
    if (window.scrollY > this.scrollThreshold) {
      this.button.classList.add('go-top--visible');
    } else {
      this.button.classList.remove('go-top--visible');
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ============================================
// 4. COOKIE BAR
// ============================================

class CookieBar {
  constructor() {
    this.cookieBar = document.querySelector('.cookie-bar');
    this.acceptBtn = document.querySelector('.cookie-bar__accept');
    this.storageKey = 'digitalPhilosophyCookieAccepted';
    
    if (!this.cookieBar || !this.acceptBtn) return;
    this.init();
  }

  init() {
    if (this.isCookieAccepted()) {
      this.hideCookieBar();
    } else {
      this.showCookieBar();
    }
    
    this.acceptBtn.addEventListener('click', () => this.acceptCookie());
  }

  isCookieAccepted() {
    try {
      return localStorage.getItem(this.storageKey) === 'true';
    } catch (e) {
      return false;
    }
  }

  acceptCookie() {
    try {
      localStorage.setItem(this.storageKey, 'true');
      this.hideCookieBar();
    } catch (e) {
      console.error('localStorage error:', e);
    }
  }

  showCookieBar() {
    this.cookieBar.classList.add('cookie-bar--visible');
  }

  hideCookieBar() {
    this.cookieBar.classList.remove('cookie-bar--visible');
  }
}

// ============================================
// 5. SCROLL ANIMATIONS
// ============================================

class ScrollAnimations {
  constructor() {
    this.animatedElements = ['.about-card', '.step-card', '.review-card', '.teacher-card'];
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    this.animatedElements.forEach(selector => {
      document.querySelectorAll(selector).forEach(element => {
        observer.observe(element);
      });
    });
  }
}

// ============================================
// 6. MODAL WINDOW
// ============================================

class Modal {
  constructor(modalSelector, triggerSelector) {
    this.modal = document.querySelector(modalSelector);
    this.triggers = document.querySelectorAll(triggerSelector);
    
    if (!this.modal || this.triggers.length === 0) return;
    
    this.closeBtn = this.modal.querySelector('.modal__close');
    this.overlay = this.modal.querySelector('.modal__overlay');
    this.content = this.modal.querySelector('.modal__content');
    this.init();
  }

  init() {
    this.triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.openModal();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeModal();
      });
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.closeModal());
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.classList.contains('modal--active')) {
        this.closeModal();
      }
    });

    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.closeModal();
    });

    if (this.content) {
      this.content.addEventListener('click', (e) => e.stopPropagation());
    }
  }

  openModal() {
    this.modal.classList.add('modal--active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modal.classList.remove('modal--active');
    document.body.style.overflow = '';
  }
}

// ============================================
// 7. FORM VALIDATION
// ============================================

class FormValidation {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    this.emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!this.form) return;
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));

    const inputs = this.form.querySelectorAll('.form__input, .form__textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.validateField(input));
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    const fields = this.form.querySelectorAll('.form__input, .form__textarea');
    let isValid = true;

    fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      this.submitForm();
    }

    return false;
  }

  validateField(field) {
    const fieldWrapper = field.closest('.form__field');
    if (!fieldWrapper) return false;

    const errorElement = fieldWrapper.querySelector('.form__error');
    let isValid = true;
    let errorMessage = '';
    const value = field.value.trim();

    if (field.name === 'email') {
      if (!this.emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Помилка: введіть коректну email-адресу.';
      }
    } else if (field.name === 'name') {
      if (value.length < 2) {
        isValid = false;
        errorMessage = 'Помилка: введіть ім\'я (мінімум 2 символи).';
      }
    } else if (field.name === 'message') {
      if (value.length < 10) {
        isValid = false;
        errorMessage = 'Помилка: повідомлення має містити щонайменше 10 символів.';
      }
    }

    if (isValid) {
      fieldWrapper.classList.remove('form__field--error');
      if (errorElement) {
        errorElement.style.display = 'none';
      }
    } else {
      fieldWrapper.classList.add('form__field--error');
      if (errorElement) {
        errorElement.textContent = errorMessage;
        errorElement.style.display = 'block';
      }
    }

    return isValid;
  }

  submitForm() {
    const formData = new FormData(this.form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      timestamp: new Date().toISOString()
    };

    try {
      localStorage.setItem('lastFormSubmit', JSON.stringify(data));
    } catch (e) {
      console.error('localStorage error:', e);
    }

    this.form.reset();
    this.showSuccessMessage();
  }

  showSuccessMessage() {
    const cta = document.querySelector('.cta__box');
    if (!cta) return;

    const successMsg = document.createElement('div');
    successMsg.className = 'form__success';
    successMsg.setAttribute('role', 'alert');
    successMsg.textContent = '✓ Дякуємо! Ваша заявка прийнята. Ми скоро зв\'яжемось з вами.';

    const form = cta.querySelector('.form');
    if (form) {
      cta.insertBefore(successMsg, form);
    }

    setTimeout(() => {
      successMsg.style.opacity = '0';
      setTimeout(() => successMsg.remove(), 300);
    }, 5000);
  }
}

// ============================================
// 8. THEME SWITCHER
// ============================================

class ThemeSwitcher {
  constructor() {
    this.themeToggle = document.querySelector('.theme-toggle');
    this.storageKey = 'digitalPhilosophyTheme';
    
    if (!this.themeToggle) return;
    this.init();
  }

  init() {
    const savedTheme = localStorage.getItem(this.storageKey) || 'dark';
    this.applyTheme(savedTheme);
    this.themeToggle.addEventListener('click', () => this.toggleTheme());
  }

  toggleTheme() {
    const currentTheme = localStorage.getItem(this.storageKey) || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
  }

  applyTheme(theme) {
    localStorage.setItem(this.storageKey, theme);
    
    const html = document.documentElement;

    if (theme === 'light') {
      html.style.setProperty('--color-bg', '#ffffff');
      html.style.setProperty('--color-surface', '#f8f8f8');
      html.style.setProperty('--color-text', '#1a1a1a');
      html.style.setProperty('--color-muted', '#666666');
      html.style.setProperty('--color-border', '#e0e0e0');
      html.style.setProperty('--color-accent', '#00cc44');
      this.themeToggle.textContent = '🌙';
    } else {
      html.style.setProperty('--color-bg', '#07110f');
      html.style.setProperty('--color-surface', '#10211d');
      html.style.setProperty('--color-text', '#edf7f4');
      html.style.setProperty('--color-muted', '#9ab0aa');
      html.style.setProperty('--color-border', '#1f3833');
      html.style.setProperty('--color-accent', '#00ff66');
      this.themeToggle.textContent = '☀️';
    }
  }
}

// ============================================
// 9. SIMPLE SLIDER
// ============================================

class SimpleSlider {
  constructor(sliderSelector, options = {}) {
    this.slider = document.querySelector(sliderSelector);
    if (!this.slider) return;

    this.track = this.slider.querySelector('.slider__track');
    this.slides = this.slider.querySelectorAll('.slider__slide');
    this.prevBtn = this.slider.querySelector('.slider__prev');
    this.nextBtn = this.slider.querySelector('.slider__next');
    this.dots = this.slider.querySelectorAll('.slider__dot');

    if (!this.track || this.slides.length === 0) return;

    this.currentIndex = 0;
    this.autoplayInterval = null;
    this.touchStartX = 0;
    this.touchEndX = 0;
    this.options = {
      autoplay: options.autoplay || true,
      autoplayDelay: options.autoplayDelay || 5000,
      loop: options.loop !== false,
      ...options
    };

    this.init();
  }

  init() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    this.addSwipeSupport();

    if (this.options.autoplay) {
      this.startAutoplay();
      this.slider.addEventListener('mouseenter', () => this.stopAutoplay());
      this.slider.addEventListener('mouseleave', () => this.startAutoplay());
    }

    this.updateSlider();
  }

  goToSlide(index) {
    if (this.options.loop) {
      this.currentIndex = ((index % this.slides.length) + this.slides.length) % this.slides.length;
    } else {
      this.currentIndex = Math.max(0, Math.min(index, this.slides.length - 1));
    }
    this.updateSlider();
  }

  next() {
    this.goToSlide(this.currentIndex + 1);
  }

  prev() {
    this.goToSlide(this.currentIndex - 1);
  }

  updateSlider() {
    const offset = -this.currentIndex * 100;
    this.track.style.transform = `translateX(${offset}%)`;

    this.dots.forEach((dot, index) => {
      dot.classList.toggle('slider__dot--active', index === this.currentIndex);
      dot.setAttribute('aria-current', index === this.currentIndex ? 'true' : 'false');
    });
  }

  addSwipeSupport() {
    this.track.addEventListener('touchstart', (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, false);

    this.track.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, false);
  }

  handleSwipe() {
    const diff = this.touchStartX - this.touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        this.next();
      } else {
        this.prev();
      }
    }
  }

  startAutoplay() {
    if (!this.autoplayInterval) {
      this.autoplayInterval = setInterval(() => {
        this.next();
      }, this.options.autoplayDelay);
    }
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }
}

// ============================================
// 10. COUNTDOWN TIMER
// ============================================

class CountdownTimer {
  constructor(targetDate = '2027-02-15', displaySelector = '.countdown-timer', eventName = 'Новий курс') {
    this.display = document.querySelector(displaySelector);
    this.targetDate = new Date(targetDate).getTime();
    this.eventName = eventName;
    
    if (!this.display) return;
    this.init();
  }

  init() {
    this.updateTimer();
    this.intervalId = setInterval(() => this.updateTimer(), 1000);
  }

  updateTimer() {
    const now = new Date().getTime();
    const timeLeft = this.targetDate - now;

    if (timeLeft < 0) {
      this.display.innerHTML = `
        <div style="text-align: center; padding: 30px;">
          <h3 style="color: var(--color-accent); font-size: 24px; margin: 0 0 10px 0;">🎉 ${this.eventName} вже доступний!</h3>
          <p style="color: var(--color-muted); margin: 0;">Записуйтесь на новий курс прямо зараз</p>
        </div>
      `;
      clearInterval(this.intervalId);
      return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    this.display.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <h3 style="color: var(--color-text); font-size: 20px; margin: 0;">⏳ До появи ${this.eventName}:</h3>
      </div>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(80px, 1fr)); gap: 15px; max-width: 500px; margin: 0 auto;">
        <div style="text-align: center;">
          <div style="font-size: 36px; font-weight: 800; color: var(--color-accent); line-height: 1;">${this.pad(days)}</div>
          <div style="font-size: 12px; color: var(--color-muted); margin-top: 5px; text-transform: uppercase;">Дні</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 36px; font-weight: 800; color: var(--color-accent); line-height: 1;">${this.pad(hours)}</div>
          <div style="font-size: 12px; color: var(--color-muted); margin-top: 5px; text-transform: uppercase;">Години</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 36px; font-weight: 800; color: var(--color-accent); line-height: 1;">${this.pad(minutes)}</div>
          <div style="font-size: 12px; color: var(--color-muted); margin-top: 5px; text-transform: uppercase;">Хвилини</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 36px; font-weight: 800; color: var(--color-accent); line-height: 1;">${this.pad(seconds)}</div>
          <div style="font-size: 12px; color: var(--color-muted); margin-top: 5px; text-transform: uppercase;">Секунди</div>
        </div>
      </div>
    `;
  }

  pad(num) {
    return String(num).padStart(2, '0');
  }
}

// ============================================
// 11. INJECT STYLES
// ============================================

function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* Scroll animations */
    .about-card,
    .step-card,
    .review-card,
    .teacher-card {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .about-card.is-visible,
    .step-card.is-visible,
    .review-card.is-visible,
    .teacher-card.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Sticky Header */
    .header {
      transition: all 0.3s ease-in-out !important;
    }

    .header.header--scrolled {
      background-color: rgba(7, 17, 15, 0.99) !important;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6) !important;
    }

    /* Go Top Button */
    .go-top {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--color-accent);
      color: var(--color-bg);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease, transform 0.3s ease;
      z-index: 999;
      font-weight: 700;
      line-height: 1;
    }

    .go-top--visible {
      opacity: 1;
      pointer-events: auto;
    }

    .go-top:hover {
      transform: translateY(-5px);
    }

    .go-top:active {
      transform: translateY(0);
    }

    /* Cookie Bar */
    .cookie-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      padding: 20px;
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.3);
      transform: translateY(150px);
      transition: transform 0.4s ease;
      z-index: 998;
    }

    .cookie-bar--visible {
      transform: translateY(0);
    }

    .cookie-bar__content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      color: var(--color-muted);
      padding: 0 var(--spacing-sm);
    }

    .cookie-bar__text {
      flex: 1;
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .cookie-bar__accept {
      padding: 12px 24px;
      background: var(--color-accent);
      color: var(--color-bg);
      border: none;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s ease;
      white-space: nowrap;
      font-family: inherit;
      font-size: 0.95rem;
    }

    .cookie-bar__accept:hover {
      transform: scale(1.05);
    }

    .cookie-bar__accept:active {
      transform: scale(0.98);
    }

    /* Modal */
    .modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10000;
    }

    .modal--active {
      display: flex;
    }

    .modal__overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(4px);
    }

    .modal__content {
      position: relative;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: 20px;
      padding: 40px;
      max-width: 500px;
      margin: auto;
      max-height: 90vh;
      overflow-y: auto;
      animation: modalSlideIn 0.3s ease;
    }

    @keyframes modalSlideIn {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .modal__close {
      position: absolute;
      top: 20px;
      right: 20px;
      width: 40px;
      height: 40px;
      background: none;
      border: none;
      font-size: 28px;
      cursor: pointer;
      color: var(--color-text);
      transition: color 0.2s ease;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }

    .modal__close:hover {
      color: var(--color-accent);
    }

    .modal__title {
      margin-bottom: 20px;
      font-size: 24px;
      font-weight: 700;
    }

    /* Theme Switcher */
    .theme-toggle {
      background: none;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      width: 44px;
      height: 44px;
      cursor: pointer;
      font-size: 20px;
      transition: border-color 0.2s ease, transform 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      font-weight: 700;
    }

    .theme-toggle:hover {
      border-color: var(--color-accent);
      transform: scale(1.1);
    }

    .theme-toggle:active {
      transform: scale(0.95);
    }

    /* Simple Slider */
    .slider {
      position: relative;
      overflow: hidden;
    }

    .slider__wrapper {
      overflow: hidden;
      border-radius: var(--radius-md);
    }

    .slider__track {
      display: flex;
      transition: transform 0.5s ease;
    }

    .slider__slide {
      min-width: 100%;
      flex: 0 0 100%;
    }

    .slider__controls {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-top: 20px;
    }

    .slider__nav {
      display: flex;
      gap: 12px;
      margin-top: 20px;
      justify-content: center;
    }

    .slider__prev,
    .slider__next {
      width: 44px;
      height: 44px;
      border: 1px solid var(--color-border);
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      color: var(--color-text);
      font-size: 20px;
      transition: all 0.2s ease;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }

    .slider__prev:hover,
    .slider__next:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
      transform: scale(1.1);
    }

    .slider__prev:active,
    .slider__next:active {
      transform: scale(0.95);
    }

    .slider__dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--color-border);
      border: none;
      cursor: pointer;
      transition: background 0.2s ease;
      padding: 0;
    }

    .slider__dot--active {
      background: var(--color-accent);
    }

    /* Form Success Message */
    .form__success {
      padding: 16px;
      margin-bottom: 20px;
      background: rgba(0, 255, 102, 0.1);
      border: 1px solid #00ff66;
      border-radius: 10px;
      color: #00ff66;
      animation: slideIn 0.3s ease;
      transition: opacity 0.3s ease;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 768px) {
      .go-top {
        width: 44px;
        height: 44px;
        bottom: 20px;
        right: 20px;
        font-size: 18px;
      }

      .cookie-bar__content {
        flex-direction: column;
        align-items: stretch;
      }

      .cookie-bar__text {
        order: 2;
      }

      .cookie-bar__accept {
        width: 100%;
        order: 3;
      }

      .modal__content {
        padding: 30px 20px;
        border-radius: 16px;
        margin: 20px;
        max-width: calc(100% - 40px);
      }

      .slider__prev,
      .slider__next {
        width: 40px;
        height: 40px;
        font-size: 18px;
      }
    }
  `;

  document.head.appendChild(style);
}

// ============================================
// 12. INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Ініціалізація Digital Philosophy...');

  injectStyles();

  new StickyHeader();
  new BurgerMenu();
  new GoTopButton();
  new CookieBar();
  new ScrollAnimations();
  new FormValidation('.form');
  new Modal('.modal', '[data-modal-trigger]');
  new ThemeSwitcher();
  new SimpleSlider('.slider', {
    autoplay: true,
    autoplayDelay: 5000,
    loop: true
  });
  new CountdownTimer('2027-02-15', '.countdown-timer', 'Новий предмет "Аристотель"');

  console.log('✓ Всі компоненти успішно ініціалізовані');
});