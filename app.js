document.addEventListener('DOMContentLoaded', () => {
  // --- Brand Colors Reference ---
  const brandColors = {
    '#0068FF': 'Getly Blue (Primary)',
    '#10184A': 'Getly Navy (Dark UI)',
    '#00CFFF': 'Getly Cyan (Accent)',
    '#F3FF00': 'Getly Yellow (CTA/Alert)',
    '#B9F36A': 'Getly Green (Positive Accent)'
  };

  // --- Push Notifications Simulated Data ---
  const pushNotificationData = {
    'setup': {
      title: 'Welcome to Getly 🌍',
      message: 'You are 3 minutes away from a loaded wallet and a global eSIM. Let\'s set you up.',
      time: 'Just now'
    },
    'kyc-nudge': {
      title: 'One quick step left 🔒',
      message: 'Verify your identity and unlock your full Getly account. It takes only 3 minutes.',
      time: '12m ago'
    },
    'wallet-load': {
      title: 'Wallet Funded! 💰',
      message: 'Your wallet is funded. Spend like a local in 150+ countries. Where are you going first?',
      time: '34m ago'
    },
    'esim-active': {
      title: 'You\'re Connected! 📶',
      message: 'eSIM activated. No dodgy airport WiFi. No roaming shock. That\'s the Getly way.',
      time: '1h ago'
    },
    'monday-rate-1': {
      title: 'Interesting Rates Today 💸',
      message: 'Good morning! Check your Getly wallet. $1 = ₦1,444 | £1 = ₦1,870 | €1 = ₦1,600',
      time: '8:00 AM'
    },
    'monday-rate-2': {
      title: 'Chose Chaos? 😂',
      message: 'The BDC guy woke up and chose chaos. Meanwhile, Getly sits quietly with the real rate.',
      time: '8:05 AM'
    },
    'friday-fun': {
      title: '3 Wild Facts about Doha 🇶🇦',
      message: 'Doha has a falcon hospital, inland sea, and zero income tax. Get there with Getly eSIM!',
      time: '5:00 PM'
    },
    'card-hook': {
      title: 'Card Declined? 😳',
      message: 'Imagine finishing a meal abroad and your card gets declined. Never let that be your story.',
      time: '1h ago'
    },
    'red-flag': {
      title: 'Red Flag Warning 🚩',
      message: 'Landing and connecting to public WiFi. Please tell your people about Getly eSIM. 📶',
      time: '2h ago'
    },
    'app-store-1': {
      title: 'We are LIVE! 🎉',
      message: 'Getly is officially on the App Store. Download, tell a friend, and travel uninterrupted.',
      time: 'Just now'
    },
    'app-store-2': {
      title: 'No BDC Queues 😌',
      message: 'No more BDC queues. No more roaming shock. Getly is on the App Store now. Go get it.',
      time: '3h ago'
    }
  };

  // --- Elements Selection ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('svg');
  const sidebar = document.querySelector('.sidebar');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const searchInput = document.getElementById('search-input');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  const docSections = document.querySelectorAll('.doc-section');
  
  // Tab Elements
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  // Push Simulator Elements
  const pushTriggerCards = document.querySelectorAll('.push-trigger-card');
  const simNotification = document.getElementById('sim-notification');
  const simNotifTitle = document.getElementById('sim-notif-title');
  const simNotifMsg = document.getElementById('sim-notif-msg');
  const simNotifTime = document.getElementById('sim-notif-time');

  // Calendar Elements
  const filterButtons = document.querySelectorAll('.btn-filter');
  const calendarEvents = document.querySelectorAll('.calendar-event');

  // Color Card Elements
  const colorCards = document.querySelectorAll('.color-card');

  // --- Theme Toggle Controller ---
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
      `; // Sun icon
    } else {
      themeIcon.innerHTML = `
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      `; // Moon icon
    }
  }

  // --- Mobile Sidebar Toggle ---
  menuToggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar on link click (mobile)
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
      }
    });
  });

  // Close sidebar clicking outside
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      if (!sidebar.contains(e.target) && !menuToggleBtn.contains(e.target) && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
      }
    }
  });

  // --- Scrollspy: Active Navigation Tracking ---
  const scrollspyOptions = {
    root: null,
    rootMargin: '-10% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        sidebarLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            // Scroll sidebar menu to show active link if needed
            link.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, scrollspyOptions);

  docSections.forEach(section => {
    observer.observe(section);
  });

  // --- Search Utility Engine ---
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    
    sidebarLinks.forEach(link => {
      const text = link.textContent.toLowerCase();
      const href = link.getAttribute('href');
      const item = link.closest('.sidebar-menu-item');
      
      if (term === '' || text.includes(term)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });

    // Also highlight matching sections slightly on page (simple visual helper)
    docSections.forEach(section => {
      const text = section.textContent.toLowerCase();
      if (term !== '' && text.includes(term)) {
        section.style.opacity = '1';
      } else if (term !== '') {
        section.style.opacity = '0.35';
      } else {
        section.style.opacity = '1';
      }
    });
  });

  // --- Color Copier Manager ---
  colorCards.forEach(card => {
    card.addEventListener('click', () => {
      const hex = card.getAttribute('data-hex');
      navigator.clipboard.writeText(hex).then(() => {
        showCopyNotification(`Hex code ${hex} copied to clipboard!`);
        // Subtle micro-animation scale pulse
        card.style.transform = 'scale(0.96)';
        setTimeout(() => {
          card.style.transform = '';
        }, 150);
      }).catch(err => {
        console.error('Failed to copy color: ', err);
      });
    });
  });

  // --- Tabs Implementation ---
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabGroup = btn.closest('.tab-container');
      const groupTabButtons = tabGroup.querySelectorAll('.tab-btn');
      const groupTabPanels = tabGroup.querySelectorAll('.tab-panel');
      const targetPanelId = btn.getAttribute('data-tab');

      groupTabButtons.forEach(b => b.classList.remove('active'));
      groupTabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = tabGroup.querySelector(`.tab-panel[data-panel="${targetPanelId}"]`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // --- Copy Script/Template Utility ---
  window.copyTextContent = function(elementId, btn) {
    const element = document.getElementById(elementId);
    let text = '';
    
    if (element) {
      if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
        text = element.value;
      } else {
        text = element.innerText;
      }
    }

    navigator.clipboard.writeText(text).then(() => {
      showCopyNotification('Copied to clipboard successfully!');
      
      // Update button text temporarily
      const originalHTML = btn.innerHTML;
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="14" height="14">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
        </svg>
        Copied!
      `;
      btn.style.borderColor = 'var(--getly-green)';
      btn.style.color = 'var(--getly-green)';
      
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.borderColor = '';
        btn.style.color = '';
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy content: ', err);
    });
  };

  // --- Push Simulator Controller ---
  pushTriggerCards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-push-type');
      const data = pushNotificationData[type];
      
      if (data) {
        // Remove active state from other cards
        pushTriggerCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        // Trigger simulated slide-up-and-down visual transition on phone screen
        simNotification.style.animation = 'none';
        void simNotification.offsetWidth; // Trigger reflow to restart animation
        
        // Update simulation text values
        simNotifTitle.textContent = data.title;
        simNotifMsg.textContent = data.message;
        simNotifTime.textContent = data.time;
        
        simNotification.style.animation = 'slideDownNotification 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      }
    });
  });

  // --- Content Calendar Filters ---
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active states on button group
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      calendarEvents.forEach(evt => {
        if (filterValue === 'all') {
          evt.style.display = 'block';
        } else {
          if (evt.classList.contains(filterValue)) {
            evt.style.display = 'block';
          } else {
            evt.style.display = 'none';
          }
        }
      });
    });
  });

  // --- Global Notification Handler ---
  function showCopyNotification(msg) {
    // Remove existing notifications
    const existing = document.querySelector('.copy-tooltip');
    if (existing) {
      existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'copy-tooltip';
    notification.innerHTML = msg;
    
    document.body.appendChild(notification);
    
    // Automatically self-destructs via CSS animation, but remove from DOM after 2.3s
    setTimeout(() => {
      notification.remove();
    }, 2300);
  }

  // --- Dynamic Lock Screen Clock Simulator ---
  function updateMockClock() {
    const clockElement = document.getElementById('mock-clock');
    if (clockElement) {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      
      // Formatting pad
      hours = hours < 10 ? '0' + hours : hours;
      minutes = minutes < 10 ? '0' + minutes : minutes;
      
      clockElement.textContent = `${hours}:${minutes}`;
    }
  }

  updateMockClock();
  setInterval(updateMockClock, 60000); // Update every minute
});
