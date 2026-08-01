(function() {
    // Preloader
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => { preloader.classList.add('hide'); });

    // Theme toggle
    const toggleBtn = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const root = document.documentElement;
    let dark = localStorage.getItem('theme') === 'dark';
    if (dark) root.setAttribute('data-theme','dark');
    else root.removeAttribute('data-theme');
    const moonPath = 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z';
    const sunPath = 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.36-6.36l-.7.7M6.34 18.66l-.7.7m12.02.7l-.7-.7M6.34 6.34l-.7-.7M12 7a5 5 0 100 10 5 5 0 000-10z';
    const updateIcon = (isDark) => {
      icon.setAttribute('d', isDark ? moonPath : sunPath);
    };
    updateIcon(dark);
    toggleBtn.addEventListener('click', () => {
      dark = !dark;
      if (dark) root.setAttribute('data-theme','dark');
      else root.removeAttribute('data-theme');
      localStorage.setItem('theme', dark ? 'dark' : 'light');
      updateIcon(dark);
    });

    // Typewriter
    const typeEl = document.getElementById('typewriter');
    const texts = [
      "Hello, I'm <span class='highlight'>Pavithira</span>",
      "Frontend Developer",
      "UI/UX Enthusiast",
      "Creative Coder"
    ];
    let idx = 0, charIdx = 0, isDeleting = false;
    function typeLoop() {
      const current = texts[idx];
      if (!isDeleting) {
        typeEl.innerHTML = current.substring(0, charIdx+1) + '<span class="caret" id="caret"></span>';
        charIdx++;
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
        setTimeout(typeLoop, 70);
      } else {
        typeEl.innerHTML = current.substring(0, charIdx-1) + '<span class="caret" id="caret"></span>';
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          idx = (idx+1) % texts.length;
          setTimeout(typeLoop, 400);
          return;
        }
        setTimeout(typeLoop, 35);
      }
    }
    typeLoop();

    // Contact slider
    const icons = [
      { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/pavithiranilavalagan' },
      { icon: 'fab fa-github', url: 'https://github.com/pavithira-nilavalagan' },
      { icon: 'fas fa-envelope', url: 'mailto:pavithiranilavalagan@gmail.com' },
      { icon: 'fas fa-phone', url: 'tel:+918870620676' }
    ];
    let currentIcon = 0;
    const container = document.getElementById('iconContainer');
    const nextBtn = document.getElementById('nextIcon');
    const prevBtn = document.getElementById('prevIcon');
    function updateContactIcon(index) {
      const data = icons[index % icons.length];
      container.innerHTML = `<a href="${data.url}" target="_blank" style="color:var(--text);"><i class="${data.icon}"></i></a>`;
    }
    nextBtn.addEventListener('click', () => { currentIcon = (currentIcon+1) % icons.length; updateContactIcon(currentIcon); });
    prevBtn.addEventListener('click', () => { currentIcon = (currentIcon-1+icons.length) % icons.length; updateContactIcon(currentIcon); });
    updateContactIcon(0);

    // Back to top
    document.getElementById('backToTop').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); });

    // Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // ----- EXPERIENCE POPUP -----
    const expData = [
      {
        title: 'Frontend Developer Intern',
        org: 'Prodigy Infotech · Remote',
        date: 'Nov 2024',
        img: 'assets/prodigy.png',
        details: [
          'Built responsive Coffee House UI with interactive menu & reservation system.',
          'Developed Trackify – stopwatch & lap tracker with real-time chart visualizations.',
          'Created X-O Arena game with bot AI and multiplayer modes.',
          'Designed Skyra weather app with dynamic maps and forecast trends.'
        ]
      },
      {
        title: 'Project Intern · SonarFusionNet',
        org: 'Periyar Maniammai Institute, Thanjavur',
        date: 'Dec 2024 – May 2025',
        img: 'assets/infyro.png',
        details: [
          'Built ML pipeline for underwater rock/mine detection using semi-supervised learning.',
          'Developed a real-time route-planning interface for naval navigation.',
          'Enhanced safety in marine research and naval missions.'
        ]
      },
      {
        title: 'Freelance Frontend Developer',
        org: 'Self-Employed · Global',
        date: '2023 – Present',
        img: 'assets/besant.png',
        details: [
          'Designed and developed custom websites for small businesses and startups.',
          'Built e-commerce interfaces with payment integration and admin dashboards.',
          'Collaborated with designers to create pixel-perfect, accessible UIs.',
          'Maintained and optimized client websites for performance and SEO.'
        ]
      }
    ];

    const popup = document.getElementById('expPopup');
    const popupImg = document.getElementById('popupImg');
    const popupTitle = document.getElementById('popupTitle');
    const popupOrg = document.getElementById('popupOrg');
    const popupDate = document.getElementById('popupDate');
    const popupList = document.getElementById('popupList');
    const closePopup = document.getElementById('closePopup');

    function openPopup(index) {
      const data = expData[index];
      if (!data) return;
      popupImg.src = data.img;
      popupTitle.textContent = data.title;
      popupOrg.textContent = data.org;
      popupDate.textContent = data.date;
      popupList.innerHTML = data.details.map(d => `<li>${d}</li>`).join('');
      popup.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closePopupFn() {
      popup.classList.remove('active');
      document.body.style.overflow = '';
    }

    // click on cards
    document.querySelectorAll('.exp-card').forEach(card => {
      card.addEventListener('click', function(e) {
        const idx = parseInt(this.dataset.exp, 10);
        if (!isNaN(idx)) openPopup(idx);
      });
    });

    closePopup.addEventListener('click', closePopupFn);
    popup.addEventListener('click', function(e) {
      if (e.target === this) closePopupFn();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closePopupFn();
    });

  })();