/**
 * Portfolio Main Interactive Scripts
 * Author: Achal Mathew
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State & Theme / Accent Settings
  initThemeAndAccent();

  // 2. Navigation & Scroll Spy
  initNavigation();

  // 3. Typed Hero Role Animation
  initTypewriter();

  // 4. Interactive Spotlight Mouse Effect on Glass Cards
  initCardSpotlight();

  // 5. About Section Tabs Switcher
  initAboutTabs();

  // 6. Stats Counter Animation on Scroll
  initStatsCounter();

  // 7. Skills Category Filter
  initSkillsFilter();

  // 8. Project Category Filter
  initProjectsFilter();

  // 9. Contact Form & Email Copy & Live Clock
  initContactFeatures();

  // 10. Back to Top Scroll Button
  initBackToTop();
});

/* ==========================================================================
   1. THEME & ACCENT PICKER
   ========================================================================== */
function initThemeAndAccent() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const accentDots = document.querySelectorAll('.accent-dot');

  // Load saved preferences
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  const savedAccent = localStorage.getItem('portfolio-accent') || 'cyan';

  document.documentElement.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-accent', savedAccent);

  updateThemeIcon(savedTheme);
  updateActiveAccentDot(savedAccent);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Theme switched to ${newTheme} mode`);
    });
  }

  accentDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const accent = dot.getAttribute('data-accent');
      if (accent) {
        document.documentElement.setAttribute('data-accent', accent);
        localStorage.setItem('portfolio-accent', accent);
        updateActiveAccentDot(accent);
        showToast(`Accent changed to ${accent.toUpperCase()}`);
      }
    });
  });

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  function updateActiveAccentDot(accent) {
    accentDots.forEach(dot => {
      if (dot.getAttribute('data-accent') === accent) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
}

/* ==========================================================================
   2. NAVIGATION, MOBILE MENU & SCROLL SPY
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle-btn');
  const navLinks = document.querySelector('.nav-links');
  const navBackdrop = document.querySelector('.mobile-nav-backdrop');
  const mobileCta = document.querySelector('.mobile-nav-cta');
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function setMobileMenuState(isOpen) {
    mobileToggle?.classList.toggle('active', isOpen);
    mobileToggle?.setAttribute('aria-expanded', String(isOpen));
    navLinks?.classList.toggle('open', isOpen);
    navBackdrop?.classList.toggle('active', isOpen);
    header?.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
  }

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Scroll spy for active link
    let currentSectionId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const willOpen = !navLinks.classList.contains('open');
      setMobileMenuState(willOpen);
    });

    // Close mobile menu when clicking nav link or drawer CTA
    navItems.forEach(link => {
      link.addEventListener('click', () => setMobileMenuState(false));
    });

    mobileCta?.addEventListener('click', () => setMobileMenuState(false));
    navBackdrop?.addEventListener('click', () => setMobileMenuState(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMobileMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
        setMobileMenuState(false);
      }
    });
  }
}

/* ==========================================================================
   3. TYPED HERO TEXT EFFECT
   ========================================================================== */
function initTypewriter() {
  const typewriterElem = document.getElementById('typewriter-text');
  if (!typewriterElem) return;

  const phrases = [
    'Software Developer',
    'Web Application Developer',
    'Building with React and Python'
  ];

  let phraseIndex = 0;
  let letterIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typewriterElem.textContent = currentPhrase.substring(0, letterIndex - 1);
      letterIndex--;
      typingSpeed = 50;
    } else {
      typewriterElem.textContent = currentPhrase.substring(0, letterIndex + 1);
      letterIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && letterIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end of phrase
    } else if (isDeleting && letterIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before typing new phrase
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();
}

/* ==========================================================================
   4. GLASS CARDS SPOTLIGHT MOUSE EFFECT
   ========================================================================== */
function initCardSpotlight() {
  const cards = document.querySelectorAll('.glass-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   5. ABOUT TABS SWITCHER
   ========================================================================== */
function initAboutTabs() {
  const tabBtns = document.querySelectorAll('.about-tab-btn');
  const tabContents = document.querySelectorAll('.about-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const activeContent = document.getElementById(targetTab);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   6. STATS COUNTER ON SCROLL
   ========================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(num => {
          const target = parseInt(num.getAttribute('data-target'), 10) || 0;
          const suffix = num.getAttribute('data-suffix') || '';
          animateNumber(num, 0, target, 2000, suffix);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) {
    observer.observe(statsSection);
  }

  function animateNumber(element, start, end, duration, suffix) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * (end - start) + start);
      element.textContent = current + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = end + suffix;
      }
    };
    window.requestAnimationFrame(step);
  }
}

/* ==========================================================================
   7. SKILLS CATEGORY FILTER & PROFICIENCY BARS
   ========================================================================== */
function initSkillsFilter() {
  const categoryBtns = document.querySelectorAll('.skill-category-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  // Trigger skill bar fill animation on view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        skillBars.forEach(bar => {
          const level = bar.getAttribute('data-level') || '90%';
          bar.style.width = level;
        });
      }
    });
  }, { threshold: 0.2 });

  const skillsGrid = document.querySelector('.skills-grid');
  if (skillsGrid) {
    observer.observe(skillsGrid);
  }

  // Filter skills by category
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');

      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   8. PROJECTS FILTER & CASE STUDY MODAL
   ========================================================================== */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(item => item.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.style.display = matches ? 'flex' : 'none';
      });
    });
  });
}

/* ==========================================================================
   9. CONTACT FORM, 1-CLICK EMAIL COPY & LIVE CLOCK
   ========================================================================== */
function initContactFeatures() {
  // Live Clock (Local + UTC / Developer Time)
  const clockElem = document.getElementById('live-clock');
  if (clockElem) {
    function updateClock() {
      const now = new Date();
      clockElem.textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Copy Email to Clipboard
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'achalmathew3@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard! 📋');
      }).catch(() => {
        showToast('Direct email: achalmathew3@gmail.com');
      });
    });
  }

  // Contact Form Submission (Client validation & simulation)
  const contactForm = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status-msg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origBtnText = submitBtn.innerHTML;

      // Simple inputs validation
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        showStatus('Please fill in all required fields.', 'error');
        return;
      }

      // Submit feedback animation
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnText;
        contactForm.reset();
        showStatus('Thank you! Your message has been sent successfully. I will get back to you within 24 hours.', 'success');
        showToast('Message sent successfully! 🚀');
      }, 1200);
    });
  }

  function showStatus(text, type) {
    if (!statusMsg) return;
    statusMsg.className = `form-status-msg ${type}`;
    statusMsg.textContent = text;
    statusMsg.style.display = 'block';
  }
}

/* ==========================================================================
   10. TOAST NOTIFICATION & BACK TO TOP
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'toast-container';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="fas fa-info-circle"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
