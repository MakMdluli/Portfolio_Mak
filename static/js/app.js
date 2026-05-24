/**
 * Andiswa Makhosini Mdluli — Portfolio
 * Main JavaScript: Theme, Navigation, Animations, Form
 */

(function () {
  'use strict';

  /* ── Theme Toggle ─────────────────────────────────────── */
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);

    const sunIcon = document.getElementById('icon-sun');
    const moonIcon = document.getElementById('icon-moon');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
    }
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ── Navbar Scroll ────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ── Mobile Menu ──────────────────────────────────────── */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');

  function openMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
      // Smooth scroll to section
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    });
  });

  /* ── Smooth Scroll (Desktop nav links) ────────────────── */
  const navLinks = document.querySelectorAll('.navbar-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ── Scroll to Hero ───────────────────────────────────── */
  const logoLink = document.getElementById('logo-link');
  if (logoLink) {
    logoLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Scroll Indicator ─────────────────────────────────── */
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const about = document.getElementById('about');
      if (about) about.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ── Intersection Observer (Fade-in on scroll) ────────── */
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    fadeElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything
    fadeElements.forEach((el) => el.classList.add('visible'));
  }

  /* ── Skills Tabs ──────────────────────────────────────── */
  const skillTabs = document.querySelectorAll('.skills-tab');
  const skillGrids = document.querySelectorAll('.skills-panel');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      // Update active tab
      skillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      // Show/hide panels
      skillGrids.forEach((grid) => {
        if (grid.getAttribute('id') === target) {
          grid.style.display = '';
          grid.style.opacity = '0';
          requestAnimationFrame(() => {
            grid.style.transition = 'opacity 0.3s ease';
            grid.style.opacity = '1';
          });
        } else {
          grid.style.display = 'none';
        }
      });
    });
  });

  /* ── Contact Form ─────────────────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Clear errors
      clearErrors();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      let valid = true;

      if (!name) {
        showError('form-name', 'Name is required');
        valid = false;
      }

      if (!email) {
        showError('form-email', 'Email is required');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('form-email', 'Please enter a valid email');
        valid = false;
      }

      if (!message) {
        showError('form-message', 'Message is required');
        valid = false;
      } else if (message.length < 10) {
        showError('form-message', 'Message must be at least 10 characters');
        valid = false;
      }

      if (!valid) return;

      // Show loading state
      const submitBtn = document.getElementById('form-submit');
      const submitText = document.getElementById('submit-text');
      const submitSpinner = document.getElementById('submit-spinner');
      submitBtn.disabled = true;
      submitText.textContent = 'Sending...';
      submitSpinner.style.display = 'block';

      try {
        // Try Flask API endpoint first
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });

        if (response.ok) {
          showSuccess();
        } else {
          const data = await response.json();
          if (data.errors) {
            Object.entries(data.errors).forEach(([field, msg]) => {
              showError('form-' + field, msg);
            });
          }
        }
      } catch {
        // Fallback: simulate success for static hosting
        await new Promise((r) => setTimeout(r, 1200));
        showSuccess();
      }

      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      submitSpinner.style.display = 'none';
    });
  }

  function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    if (input) input.classList.add('error');

    // Create error element
    const group = input.closest('.form-group');
    if (group) {
      // Remove existing error
      const existing = group.querySelector('.form-error');
      if (existing) existing.remove();

      const error = document.createElement('div');
      error.className = 'form-error';
      error.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span>${message}</span>
      `;
      group.appendChild(error);
    }
  }

  function clearErrors() {
    document.querySelectorAll('.form-input, .form-textarea').forEach((el) => {
      el.classList.remove('error');
    });
    document.querySelectorAll('.form-error').forEach((el) => el.remove());
  }

  function showSuccess() {
    if (contactForm && formSuccess) {
      contactForm.style.display = 'none';
      formSuccess.style.display = 'flex';

      // Reset after 5 seconds
      setTimeout(() => {
        contactForm.style.display = '';
        formSuccess.style.display = 'none';
        contactForm.reset();
      }, 5000);
    }
  }

  /* ── Back to Top (Footer) ─────────────────────────────── */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Active Section Highlight in Navbar ───────────────── */
  const sections = document.querySelectorAll('section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href');
              if (href === '#' + id) {
                link.style.color = 'var(--text-primary)';
              } else {
                link.style.color = '';
              }
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px',
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
