/* ==========================================================================
   Interactive UI Controller - Bar Restaurante El Fogón de Evelin
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Open/Closed status
  checkOpenStatus();
  // Update status every minute
  setInterval(checkOpenStatus, 60000);

  // Initialize navigation & UI handlers
  initNavigation();
  initMenuTabs();
  initContactForm();
});

/**
 * Navigation scroll behavior and Mobile Menu Toggle
 */
function initNavigation() {
  const header = document.querySelector('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');

  // Shrink header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Highlight active link on scroll
    let current = '';
    const scrollY = window.pageYOffset;
    const headerHeight = header.offsetHeight;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Hamburguer Toggle
  if (navToggle && navMenu) {
    const setMenuState = (isOpen) => {
      navMenu.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const lines = navToggle.querySelectorAll('.hamburger-line');

      if (isOpen) {
        lines[0].style.transform = 'translateY(7px) rotate(45deg)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
      }
    };

    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      setMenuState(!navMenu.classList.contains('open'));
    });

    // Close mobile menu when nav link clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    // Close mobile menu when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        setMenuState(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }
}

/**
 * Menu Category Switcher Tabs
 */
function initMenuTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuPanels = document.querySelectorAll('.menu-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Deactivate all buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      // Activate clicked button
      btn.classList.add('active');
      
      // Hide all panels
      menuPanels.forEach(panel => panel.classList.remove('active'));
      
      // Show targeted panel
      const targetId = btn.getAttribute('data-target');
      const activePanel = document.getElementById(targetId);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
}

/**
 * Calculate dynamic status: Abierto/Cerrado now based on Europe/Madrid timezone
 */
function checkOpenStatus() {
  const now = new Date();
  
  // Format current date in Europe/Madrid timezone to read actual day/time at the venue
  try {
    const options = { 
      timeZone: 'Europe/Madrid', 
      hour12: false, 
      weekday: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    };
    const formatter = new Intl.DateTimeFormat('en-US', options);
    const parts = formatter.formatToParts(now);
    
    let weekday = '';
    let hour = 0;
    let minute = 0;
    
    parts.forEach(part => {
      if (part.type === 'weekday') weekday = part.value; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      if (part.type === 'hour') hour = parseInt(part.value, 10);
      if (part.type === 'minute') minute = parseInt(part.value, 10);
    });
    
    const minutesOfDay = hour * 60 + minute;
    let isOpen = false;
    
    // Weekly opening hours in minutes from midnight (00:00)
    // Lunes: 13:00-23:00 (780 - 1380)
    // Martes: 13:00-17:00 (780 - 1020)
    // Miércoles: Cerrado
    // Jueves a Domingo: 13:00-23:00 (780 - 1380)
    switch(weekday) {
      case 'Mon':
      case 'Thu':
      case 'Fri':
      case 'Sat':
      case 'Sun':
        if (minutesOfDay >= 13 * 60 && minutesOfDay < 23 * 60) {
          isOpen = true;
        }
        break;
      case 'Tue':
        if (minutesOfDay >= 13 * 60 && minutesOfDay < 17 * 60) {
          isOpen = true;
        }
        break;
      case 'Wed':
        isOpen = false;
        break;
    }
    
    // Update all dynamic status badges in UI (hero & schedule card)
    document.querySelectorAll('.status-pill').forEach(statusPill => {
      const statusText = statusPill.querySelector('.status-text') || statusPill;
      if (isOpen) {
        statusPill.className = 'status-pill open';
        statusText.innerHTML = '<span class="status-pulse"></span>Abierto ahora';
      } else {
        statusPill.className = 'status-pill closed';
        statusText.innerHTML = '<span class="status-pulse"></span>Cerrado ahora';
      }
    });
    
    // Highlight current day in schedule table
    const dayMap = {
      'Mon': 'lunes',
      'Tue': 'martes',
      'Wed': 'miercoles',
      'Thu': 'jueves',
      'Fri': 'viernes',
      'Sat': 'sabado',
      'Sun': 'domingo'
    };
    
    const currentDayClass = dayMap[weekday];
    
    // Remove previous highlights
    document.querySelectorAll('.schedule-table tr').forEach(row => {
      row.classList.remove('today');
    });
    
    // Apply highlight
    if (currentDayClass) {
      const activeRow = document.getElementById(`row-${currentDayClass}`);
      if (activeRow) {
        activeRow.classList.add('today');
      }
    }
  } catch (error) {
    console.error('Error calculating open status timezone: ', error);
  }
}

/**
 * Handle contact/reservation form submissions
 */
function initContactForm() {
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const phone = document.getElementById('form-phone').value;
      const date = document.getElementById('form-date').value;
      const guests = document.getElementById('form-guests').value;
      
      // Compile message for WhatsApp redirect
      const message = `¡Hola! Me gustaría hacer una reserva a nombre de *${name}*.\n📞 Teléfono: ${phone}\n📅 Fecha: ${date}\n👥 Personas: ${guests}`;
      const encodedMsg = encodeURIComponent(message);
      
      // Redirect to phone call or generic whatsapp
      // We open a WhatsApp click-to-chat to the restaurant phone
      // Since it's a fixed line (871 96 12 18), we can format with country code: +34871961218
      // Note: If the fixed line doesn't support WhatsApp, it falls back to the user being able to send, 
      // or we can prompt them that calling is best.
      const whatsappUrl = `https://wa.me/34871961218?text=${encodedMsg}`;
      window.open(whatsappUrl, '_blank');
    });
  }
}
