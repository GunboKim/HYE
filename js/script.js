/**
 * HANYANG ENTERPRISE Official Website - Core JavaScript
 * Handles Header Scroll, Mobile Nav, Bilingual Toggle (KOR/ENG),
 * Product Filter, RFQ Modal, and Contact Form Submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initBilingualSupport();
  initProductFilter();
  initModals();
  initContactForm();
  initImageAttributes();
});

/* ==========================================================================
   Header Scroll State
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  function updateHeader() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else {
      if (header.classList.contains('transparent-hero')) {
        header.classList.add('transparent');
      }
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader);
  updateHeader();
}

/* ==========================================================================
   Mobile Navigation Toggle
   ========================================================================== */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('open');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.classList.remove('open');
    });
  });
}

/* ==========================================================================
   Bilingual Support (KOR | ENG Toggle)
   ========================================================================== */
function initBilingualSupport() {
  const savedLang = localStorage.getItem('hanyang_lang') || 'ko';
  setLanguage(savedLang);

  const btnKor = document.getElementById('lang-kor');
  const btnEng = document.getElementById('lang-eng');

  if (btnKor) {
    btnKor.addEventListener('click', () => {
      setLanguage('ko');
    });
  }

  if (btnEng) {
    btnEng.addEventListener('click', () => {
      setLanguage('en');
    });
  }
}

function setLanguage(lang) {
  localStorage.setItem('hanyang_lang', lang);
  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';

  const btnKor = document.getElementById('lang-kor');
  const btnEng = document.getElementById('lang-eng');

  if (btnKor && btnEng) {
    if (lang === 'ko') {
      btnKor.classList.add('active');
      btnEng.classList.remove('active');
    } else {
      btnEng.classList.add('active');
      btnKor.classList.remove('active');
    }
  }

  // Swap text elements with data-ko and data-en attributes
  const translatableElements = document.querySelectorAll('[data-ko][data-en]');
  translatableElements.forEach(el => {
    const text = lang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text;
      }
    }
  });
}

/* ==========================================================================
   Product Category Filter
   ========================================================================== */
function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (!filterBtns.length || !productCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* ==========================================================================
   Modals & Product RFQ Dialogs
   ========================================================================== */
function initModals() {
  const modalOverlay = document.getElementById('rfq-modal');
  const closeBtns = document.querySelectorAll('.modal-close, .modal-cancel');

  if (!modalOverlay) return;

  // Open modal buttons
  document.querySelectorAll('.open-rfq-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productName = btn.getAttribute('data-product-name') || 'Product Inquiry';
      const inputProd = document.getElementById('modal-product-name');
      if (inputProd) inputProd.value = productName;
      modalOverlay.classList.add('active');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

/* ==========================================================================
   Contact Form & RFQ Modal Form Handler (Formspree Integration)
   ========================================================================== */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqernkje';

function initContactForm() {
  const form = document.getElementById('contact-form');
  const modalRfqForm = document.getElementById('rfq-form');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
      const currentLang = localStorage.getItem('hanyang_lang') || 'ko';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = currentLang === 'ko' ? '전송 중...' : 'Sending...';
      }

      try {
        const formData = new FormData(form);
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const successMsg = currentLang === 'ko'
            ? '문의가 성공적으로 전송되었습니다! 담당자가 신속히 확인 후 연락드리겠습니다.'
            : 'Your inquiry has been successfully sent! Our team will contact you shortly.';
          alert(successMsg);
          form.reset();
        } else {
          throw new Error('Formspree response not ok');
        }
      } catch (err) {
        console.error('Form submission error:', err);
        const errorMsg = currentLang === 'ko'
          ? '문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주시거나 전화(02-784-4543)로 연락해주시기 바랍니다.'
          : 'An error occurred while sending your inquiry. Please try again later or call us directly.';
        alert(errorMsg);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }

  if (modalRfqForm) {
    modalRfqForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = modalRfqForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
      const modalOverlay = document.getElementById('rfq-modal');
      const currentLang = localStorage.getItem('hanyang_lang') || 'ko';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = currentLang === 'ko' ? '전송 중...' : 'Sending...';
      }

      try {
        const formData = new FormData(modalRfqForm);
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const successMsg = currentLang === 'ko'
            ? '제품 견적 및 사양 문의가 성공적으로 전송되었습니다. 감사합니다.'
            : 'Your product quote request has been successfully sent. Thank you.';
          alert(successMsg);
          if (modalOverlay) modalOverlay.classList.remove('active');
          modalRfqForm.reset();
        } else {
          throw new Error('Formspree response not ok');
        }
      } catch (err) {
        console.error('RFQ submission error:', err);
        const errorMsg = currentLang === 'ko'
          ? '문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
          : 'An error occurred while sending your quote request. Please try again later.';
        alert(errorMsg);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }
}

/* ==========================================================================
   Image Attributes Initialization
   ========================================================================== */
function initImageAttributes() {
  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('referrerpolicy', 'no-referrer');
  });
}
