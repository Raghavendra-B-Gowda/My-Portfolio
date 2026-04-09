/* ===================================================================
   RAGHAVENDRA PORTFOLIO — Vanilla JavaScript
   Handles: Navbar, Scroll animations, Mobile menu, EmailJS contact
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  lucide.createIcons();

  // Footer year
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  // ========================
  // 1. NAVBAR SCROLL LOGIC
  // ========================
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = ['home', 'about', 'skills', 'projects', 'contact'];

  function updateNavbar() {
    // Scrolled state (glass effect)
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll progress bar
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progressBar.style.width = progress + '%';

    // Active section detection
    const scrollPos = window.scrollY + 120;
    let currentSection = 'home';

    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el && scrollPos >= el.offsetTop - 100) {
        currentSection = sections[i];
        break;
      }
    }

    // Update desktop nav
    navLinks.forEach(link => {
      if (link.dataset.section === currentSection) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update mobile nav
    mobileNavLinks.forEach(link => {
      if (link.dataset.section === currentSection) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });

  // Nav link click handlers
  function handleNavClick(section) {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    // Close mobile menu if open
    closeMobileMenu();
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => handleNavClick(link.dataset.section));
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => handleNavClick(link.dataset.section));
  });

  // ========================
  // 2. MOBILE MENU
  // ========================
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  let menuOpen = false;

  function toggleMobileMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      mobileMenu.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
    } else {
      closeMobileMenu();
    }
  }

  function closeMobileMenu() {
    menuOpen = false;
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  }

  mobileToggle.addEventListener('click', toggleMobileMenu);

  // ========================
  // 3. SCROLL ANIMATIONS (IntersectionObserver)
  // ========================
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // ========================
  // 4. EMAILJS CONTACT FORM
  // ========================
  const EMAILJS_SERVICE_ID = 'service_r1cujml';
  const EMAILJS_TEMPLATE_ID = 'template_q3yrijf';
  const EMAILJS_PUBLIC_KEY = 'ALaqlzaFWC-DGYmJB';

  // Initialize EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const submitText = document.getElementById('submit-text');
  const sendIcon = document.getElementById('send-icon');
  const loaderIcon = document.getElementById('loader-icon');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) return;

    // Set loading state
    submitBtn.disabled = true;
    submitText.textContent = 'Sending...';
    sendIcon.classList.add('hidden');
    loaderIcon.classList.remove('hidden');

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: name,
        from_email: email,
        message: message,
      });

      showToast("Message sent! I'll get back to you soon.", 'success');

      // Reset form
      contactForm.reset();
    } catch (err) {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      // Reset button
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      sendIcon.classList.remove('hidden');
      loaderIcon.classList.add('hidden');
    }
  });

  // ========================
  // 5. TOAST NOTIFICATIONS
  // ========================
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    // Auto-remove after animation
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 3200);
  }
});
