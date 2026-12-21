/* 
  Ferdian - Portfolio Website Interactive Script
  Vanilla JavaScript Logic for Animations, Developer Terminal, 3D Cards, Modals, Filters & Canvas
*/

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Interactive Constellation Particle Canvas
  // ==========================================
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 60);
    const mouse = { x: null, y: null, radius: 120 };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        // Interaction with mouse
        if (mouse.x && mouse.y) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const angle = Math.atan2(dy, dx);
            this.x -= Math.cos(angle) * 1.5;
            this.y -= Math.sin(angle) * 1.5;
          }
        }
      }

      draw() {
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        ctx.fillStyle = isDark ? 'rgba(99, 102, 241, 0.6)' : 'rgba(79, 70, 229, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const opacity = 1 - (dist / 110);
            ctx.strokeStyle = isDark 
              ? `rgba(99, 102, 241, ${opacity * 0.25})` 
              : `rgba(79, 70, 229, ${opacity * 0.15})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animateCanvas);
    }

    initParticles();
    animateCanvas();
  }


  // ==========================================
  // 2. Mobile Menu Toggle
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.className = 'fa-solid fa-bars';
      });
    });
  }


  // ==========================================
  // 3. Sticky Header
  // ==========================================
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // ==========================================
  // 4. Light / Dark Theme Manager
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';

  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let targetTheme = 'dark';
      if (document.documentElement.getAttribute('data-theme') === 'dark') {
        targetTheme = 'light';
      }
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme', targetTheme);
    });
  }


  // ==========================================
  // 4b. Language Switcher (ID / EN)
  // ==========================================
  const langToggle = document.getElementById('lang-toggle');
  const translations = {
    id: {
      'nav.home': 'Home',
      'nav.about': 'Tentang',
      'nav.experience': 'Pengalaman',
      'nav.projects': 'Proyek',
      'nav.certifications': 'Sertifikat',
      'nav.contact': 'Kontak',
      'hero.welcome': 'Halo, Selamat Datang!',
      'hero.greeting': 'Saya',
      'hero.typingPrefix': 'Saya seorang',
      'hero.description': 'Mahasiswa Sistem Informasi semester 5 di UPN "Veteran" Jawa Timur yang berfokus pada Full-Stack Web Development (React, Laravel, Node.js, Express.js, PostgreSQL) dan integrasi kecerdasan buatan (Google Gemini API). Berpengalaman membangun aplikasi end-to-end serta memimpin tim pengembangan solusi digital.',
      'hero.contact': 'Hubungi Saya',
      'hero.cv': 'Unduh CV',
      'hero.tabProfile': 'Profil',
      'terminal.hint': 'Ketik perintah atau klik tombol cepat di bawah:',
      'terminal.help': 'Perintah tersedia: <span class="term-key">bio</span>, <span class="term-key">skills</span>, <span class="term-key">projects</span>, <span class="term-key">contact</span>, <span class="term-key">clear</span>',
      'terminal.placeholder': 'ketik perintah...',
      'about.subtitle': 'Mengenal Saya',
      'about.title': 'Tentang Saya',
      'about.desc': 'Saya memiliki minat mendalam dalam menerjemahkan kebutuhan bisnis yang rumit ke dalam aplikasi web yang interaktif, responsif, dan ramah pengguna. Dengan landasan kuat di bidang pemrograman web dan analitis pemecahan masalah, saya terus mengembangkan keterampilan saya untuk tetap relevan dengan standar teknologi terkini.',
      'about.statCerts': 'Sertifikasi & Kursus',
      'about.statProjects': 'Proyek Pilihan',
      'about.tabTech': 'Keahlian Teknis',
      'about.tabLang': 'Bahasa Pemrograman',
      'about.tabTools': 'Peralatan',
      'exp.subtitle': 'Rekam Jejak',
      'exp.title': 'Pengalaman & Pendidikan',
      'exp.asah.date': 'Agu 2026 - Sekarang',
      'exp.asah.b1': 'Terpilih sebagai 1 dari 2.000 peserta beasiswa nasional pada learning path AI Full-Stack Developer (900+ jam pelatihan intensif).',
      'exp.asah.b2': 'Mengembangkan aplikasi web end-to-end mencakup front-end (React), back-end (Node.js & Express.js), dan integrasi AI.',
      'exp.asah.b3': 'Menjabat sebagai Capstone Project Team Lead, memimpin tim lintas fungsi beranggotakan 5 orang untuk membangun solusi digital berskala produksi.',
      'exp.ftb.b1': 'Mengeksekusi dokumentasi visual komprehensif selama bootcamp berlangsung untuk materi publikasi digital pasca-acara.',
      'exp.ftb.b2': 'Mendesain 3+ aset grafis kustom termasuk tata letak rekap Instagram dan branding visual form Google.',
      'exp.pkm.date': 'Sep 2025 - Okt 2025',
      'exp.pkm.b1': 'Mengelola pengadaan serta distribusi peralatan operasional dan konsumsi untuk 3 fase acara utama secara efisien.',
      'exp.pkm.b2': 'Menjadi Technical Operator utama untuk 3 rapat virtual berskala besar, mengelola kelancaran transmisi media streaming untuk 250+ peserta.',
      'exp.upn.date': 'Agu 2024 - Sekarang',
      'exp.upn.body': 'IPK 3.83/4.0 | Semester 5 | Konsentrasi: Pengembangan Web. Mempelajari dan mendalami pemodelan proses bisnis, algoritma pemrograman, basis data relasional, serta arsitektur aplikasi web modern.',
      'exp.sma.body': 'IT Club (Programming & Design) | Nilai: 89.7/100. Aktif dalam pembelajaran sains, matematika, pemrograman, dan desain sebagai pondasi logika serta penyelesaian masalah analitis.',
      'projects.subtitle': 'Hasil Karya',
      'projects.title': 'Proyek Portofolio',
      'projects.filterAll': 'Semua',
      'projects.filterWeb': 'Web & Backend',
      'projects.filterMobile': 'Mobile',
      'projects.filterUiux': 'Desain UI/UX',
      'projects.github': 'GitHub',
      'projects.demo': 'Live Demo',
      'proj.lintang': 'Platform analitik ulasan pelanggan & ekspansi cabang berbasis AI untuk UMKM Lintang Bakso (Capstone Asah Dicoding × GoTo). Dilengkapi analisis sentimen ABSA, benchmarking kompetitor, evaluasi lokasi ekspansi Google Maps, serta chatbot RAG + Gemini AI.',
      'proj.keebflow': 'Adaptive Typing & Productivity Web App dengan 6 mode mengetik, cuplikan kode developer, algoritma latihan weak-key adaptif, analitik WPM real-time, session replay, dan command palette.',
      'proj.notes': 'Modular RESTful API untuk aplikasi catatan kolaboratif dengan autentikasi JWT/bcrypt, validasi Joi, migrasi PostgreSQL, caching Redis, antrean RabbitMQ, dan penyimpanan AWS S3.',
      'proj.skyglass': 'Dashboard prakiraan cuaca dengan desain glassmorphism, integrasi cuaca real-time, pelacakan Indeks Kualitas Udara (AQI), prakiraan 24 jam, dan riwayat pencarian berbasis SQLite.',
      'proj.poketools': 'Platform analitik Pokemon kompetitif dengan simulasi pertarungan, team builder, kalkulator tipe, visualisasi Plotly, dan asisten PokéChat bertenaga Google Gemini AI.',
      'proj.kerjainWeb': 'Platform manajemen pendidikan dan magang yang menghubungkan mahasiswa, mentor, dan mitra industri dengan manajemen tugas, portofolio, evaluasi mentor, dan sertifikasi digital.',
      'proj.kerjainMobile': 'Aplikasi Android pendamping platform KerjaIn dengan arsitektur MVVM, sinkronisasi data real-time, autentikasi Firebase, Cloud Firestore, dan Firebase Storage.',
      'proj.linkdesa': 'Proyek kolaborasi redesain UI/UX platform LinkDesa dengan fokus pada kenyamanan alur pengguna, konsistensi responsif, dan estetika antarmuka modern.',
      'proj.linkaja': 'Redesain antarmuka aplikasi e-wallet LinkAja yang mengintegrasikan pola UX sistem pembayaran modern yang intuitif, cepat, dan ramah aksesibilitas.',
      'certs.subtitle': 'Kredensial',
      'certs.title': 'Sertifikasi & Kursus',
      'certs.dicoding': 'Lihat Profil Dicoding',
      'cert.1': 'Pelatihan 90 jam tervalidasi AWS mencakup plugin Hapi, validasi Joi, PostgreSQL (Amazon RDS), message broker RabbitMQ (Amazon MQ), penyimpanan objek AWS S3, dan caching Redis (Amazon ElastiCache).',
      'cert.2': 'Pelatihan 45 jam berstandar kompetensi AWS mengenai protokol HTTP, modul inti Node.js, Hapi, serta pengembangan dan deployment CRUD Bookshelf RESTful API ke Amazon EC2 via SSH.',
      'cert.3': 'Pelatihan 18+ jam menguasai PropTypes, React Router, Component Lifecycle, React Context, dan Hooks. Membangun aplikasi SPA multi-halaman dengan integrasi RESTful API asinkron.',
      'cert.4': 'Berpartisipasi sebagai desainer teknis tingkat nasional bertema "Designing Intuitive Experiences for a Sustainable Digital Future", merancang purwarupa interaktif dan visual empati pengguna.',
      'contact.subtitle': 'Hubungi Saya',
      'contact.title': 'Kirim Pesan',
      'contact.emailLabel': 'Email (Klik untuk salin)',
      'contact.phoneLabel': 'Telepon / WA (Klik untuk salin)',
      'contact.locationLabel': 'Lokasi',
      'contact.formName': 'Nama Lengkap',
      'contact.formNamePlaceholder': 'Masukkan nama Anda',
      'contact.formEmail': 'Alamat Email',
      'contact.formEmailPlaceholder': 'Masukkan email Anda',
      'contact.formMessage': 'Pesan Anda',
      'contact.formMessagePlaceholder': 'Tuliskan pesan Anda di sini...',
      'contact.formSubmit': 'Kirim Pesan',
      'footer.copy': '© 2026 Ferdian. Seluruh hak cipta dilindungi undang-undang.',
      'toast.copied': 'Berhasil disalin ke clipboard!'
    },
    en: {
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.certifications': 'Certificates',
      'nav.contact': 'Contact',
      'hero.welcome': 'Hello, Welcome!',
      'hero.greeting': "I'm",
      'hero.typingPrefix': "I'm a",
      'hero.description': '5th-semester Information Systems student at UPN "Veteran" Jawa Timur focusing on Full-Stack Web Development (React, Laravel, Node.js, Express.js, PostgreSQL) and AI integration (Google Gemini API). Experienced in building end-to-end applications and leading digital solution teams.',
      'hero.contact': 'Contact Me',
      'hero.cv': 'Download CV',
      'hero.tabProfile': 'Profile',
      'terminal.hint': 'Type a command or click a quick button below:',
      'terminal.help': 'Available commands: <span class="term-key">bio</span>, <span class="term-key">skills</span>, <span class="term-key">projects</span>, <span class="term-key">contact</span>, <span class="term-key">clear</span>',
      'terminal.placeholder': 'type a command...',
      'about.subtitle': 'Get to Know Me',
      'about.title': 'About Me',
      'about.desc': 'I am passionate about translating complex business requirements into interactive, responsive, and user-friendly web applications. With a strong foundation in web engineering and analytical problem-solving, I continuously sharpen my skills to keep up with modern industry standards.',
      'about.statCerts': 'Certifications & Courses',
      'about.statProjects': 'Featured Projects',
      'about.tabTech': 'Technical Skills',
      'about.tabLang': 'Languages & Stack',
      'about.tabTools': 'Tools',
      'exp.subtitle': 'Track Record',
      'exp.title': 'Experience & Education',
      'exp.asah.date': 'Aug 2026 - Present',
      'exp.asah.b1': 'Selected as 1 of 2,000 nationwide scholarship cohorts in the AI Full-Stack Developer learning path (900+ hours of intensive training).',
      'exp.asah.b2': 'Developing end-to-end web applications covering front-end (React), back-end (Node.js & Express.js), and AI integration.',
      'exp.asah.b3': 'Serving as Capstone Project Team Lead, leading a 5-member cross-functional team to deliver a production-scale digital solution.',
      'exp.ftb.b1': 'Executed comprehensive visual documentation throughout the bootcamp for post-event digital publications.',
      'exp.ftb.b2': 'Designed 3+ custom graphic assets including Instagram recap layouts and Google Form visual branding.',
      'exp.pkm.date': 'Sep 2025 - Oct 2025',
      'exp.pkm.b1': 'Managed end-to-end procurement and distribution of operational equipment and catering for 3 major event phases.',
      'exp.pkm.b2': 'Served as the primary Technical Operator for 3 large-scale virtual meetings, ensuring seamless streaming for 250+ participants.',
      'exp.upn.date': 'Aug 2024 - Present',
      'exp.upn.body': 'GPA 3.83/4.0 | 5th Semester | Concentration: Web Development. Studying business process modeling, programming algorithms, relational databases, and modern web application architecture.',
      'exp.sma.body': 'IT Club (Programming & Design) | GPA: 89.7/100. Active in science, mathematics, programming, and design as a foundation for analytical problem-solving.',
      'projects.subtitle': 'Selected Work',
      'projects.title': 'Portfolio Projects',
      'projects.filterAll': 'All',
      'projects.filterWeb': 'Web & Backend',
      'projects.filterMobile': 'Mobile',
      'projects.filterUiux': 'UI/UX Design',
      'projects.github': 'GitHub',
      'projects.demo': 'Live Demo',
      'proj.lintang': 'AI-powered customer review analytics & branch expansion platform for UMKM Lintang Bakso (Asah Dicoding × GoTo Capstone). Features ABSA sentiment analysis, competitor benchmarking, Google Maps expansion evaluation, and RAG + Gemini AI chatbot.',
      'proj.keebflow': 'Adaptive Typing & Productivity Web App featuring 6 typing modes, developer code snippets, an adaptive weak-key drill algorithm, real-time WPM analytics, session replay, and command palette.',
      'proj.notes': 'Modular RESTful API for a collaborative note-taking app with JWT/bcrypt auth, Joi validation, PostgreSQL migrations, Redis caching, RabbitMQ messaging, and AWS S3 storage.',
      'proj.skyglass': 'Glassmorphism weather monitoring dashboard with real-time weather integration, Air Quality Index (AQI) tracking, 24-hour forecast, and persistent search history using SQLite.',
      'proj.poketools': 'Competitive Pokemon analytics platform with battle simulation, team builder, type calculator, Plotly visualizations, and Google Gemini AI-powered PokéChat assistant.',
      'proj.kerjainWeb': 'Education and internship management platform bridging students, mentors, and industry partners with task management, portfolios, mentor evaluation, and digital certification.',
      'proj.kerjainMobile': 'Companion Android app for the KerjaIn platform built with MVVM architecture, real-time sync, Firebase Authentication, Cloud Firestore, and Firebase Storage.',
      'proj.linkdesa': 'Collaborative UI/UX redesign project for the LinkDesa platform focusing on smooth user flows, responsive consistency, and modern interface aesthetics.',
      'proj.linkaja': 'Mobile e-wallet interface redesign for LinkAja integrating intuitive, fast, and accessible modern payment UX patterns.',
      'certs.subtitle': 'Credentials',
      'certs.title': 'Certifications & Courses',
      'certs.dicoding': 'View Dicoding Profile',
      'cert.1': '90-hour AWS-validated training covering Hapi plugins, Joi validation, PostgreSQL (Amazon RDS), RabbitMQ (Amazon MQ), AWS S3 object storage, and Redis (Amazon ElastiCache).',
      'cert.2': '45-hour training aligned with AWS standards covering HTTP protocols, Node.js core modules, Hapi, and deploying a CRUD Bookshelf RESTful API to Amazon EC2 via SSH.',
      'cert.3': '18+ hours mastering PropTypes, React Router, Component Lifecycles, React Context, and Hooks. Built a multi-page SPA consuming asynchronous RESTful APIs.',
      'cert.4': 'Participated as a national technical designer under the theme "Designing Intuitive Experiences for a Sustainable Digital Future," crafting interactive prototypes and user empathy visuals.',
      'contact.subtitle': 'Get In Touch',
      'contact.title': 'Send a Message',
      'contact.emailLabel': 'Email (Click to copy)',
      'contact.phoneLabel': 'Phone / WA (Click to copy)',
      'contact.locationLabel': 'Location',
      'contact.formName': 'Full Name',
      'contact.formNamePlaceholder': 'Enter your name',
      'contact.formEmail': 'Email Address',
      'contact.formEmailPlaceholder': 'Enter your email',
      'contact.formMessage': 'Your Message',
      'contact.formMessagePlaceholder': 'Write your message here...',
      'contact.formSubmit': 'Send Message',
      'footer.copy': '© 2026 Ferdian. All rights reserved.',
      'toast.copied': 'Copied to clipboard!'
    }
  };

  let currentLang = localStorage.getItem('lang') || 'id';

  const rolesByLang = {
    id: [
      'Full-stack Web Developer',
      'Mahasiswa Sistem Informasi',
      'UI/UX Designer',
      'AI & Web Enthusiast'
    ],
    en: [
      'Full-stack Web Developer',
      'Information Systems Student',
      'UI/UX Designer',
      'AI & Web Enthusiast'
    ]
  };

  let roles = rolesByLang[currentLang] || rolesByLang.id;

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'id';
    document.documentElement.lang = currentLang;
    localStorage.setItem('lang', currentLang);
    roles = rolesByLang[currentLang];

    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    if (langToggle) {
      langToggle.textContent = currentLang === 'id' ? 'EN' : 'ID';
    }
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'id' ? 'en' : 'id');
    });
  }


  // ==========================================
  // 5. Dynamic Typing Effect (Hero)
  // ==========================================
  const typedTextSpan = document.querySelector('.typed-text');
  const typingSpeed = 90;
  const erasingSpeed = 45;
  const newRoleDelay = 2000;
  let roleIndex = 0;
  let charIndex = 0;

  function type() {
    if (!typedTextSpan) return;
    if (charIndex < roles[roleIndex].length) {
      if (!typedTextSpan.textContent) typedTextSpan.textContent = '';
      typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newRoleDelay);
    }
  }

  function erase() {
    if (!typedTextSpan) return;
    if (charIndex > 0) {
      typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      roleIndex++;
      if (roleIndex >= roles.length) roleIndex = 0;
      setTimeout(type, typingSpeed + 500);
    }
  }

  if (typedTextSpan) {
    setTimeout(type, 800);
  }


  // ==========================================
  // 6. Hero Showcase Switcher & Terminal CLI Engine
  // ==========================================
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcasePanels = document.querySelectorAll('.showcase-panel');

  showcaseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      showcaseTabs.forEach(t => t.classList.remove('active'));
      showcasePanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPanelId = `panel-${tab.getAttribute('data-showcase')}`;
      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // Terminal Execution Logic
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');
  const terminalBody = document.getElementById('terminal-body');
  const termChips = document.querySelectorAll('.term-chip');

  const terminalCommands = {
    help: 'Perintah tersedia: <span class="term-key">bio</span>, <span class="term-key">skills</span>, <span class="term-key">projects</span>, <span class="term-key">contact</span>, <span class="term-key">clear</span>',
    bio: '👋 <strong>Ferdian</strong> — Mahasiswa Sistem Informasi semester 5 UPN Veteran Jatim & AI Full-Stack Developer Cohort di Asah (Dicoding & GoTo). Berfokus pada web modern, backend architecture, dan integrasi AI.',
    skills: '⚡ <strong>Tech Stack:</strong> JavaScript (ES6+), React, Vite, Node.js, Express, Hapi, Laravel, PHP, Python, Streamlit, Kotlin, PostgreSQL, MySQL, SQLite, Redis, RabbitMQ, AWS (EC2/RDS/S3), Firebase, Figma, Gemini API.',
    projects: '🚀 <strong>Proyek Unggulan:</strong> Lintang Bakso Dashboard Analytics (Capstone AI & Full-Stack), Keebflow (PWA Typing App), Notes App Back-End (REST API), SkyGlass (Weather Dashboard), Poketools (AI Pokemon Analytics), KerjaIn (Web & Android).',
    contact: '📬 <strong>Kontak:</strong> Email: <a href="mailto:frdians26@gmail.com" style="color:#67e8f9;text-decoration:underline;">frdians26@gmail.com</a> | WA: +62 851 7989 2776 | Lokasi: Surabaya, ID.'
  };

  function executeTerminalCommand(rawCmd) {
    if (!terminalBody) return;
    const cmd = rawCmd.trim().toLowerCase();

    // Print command line
    const cmdRow = document.createElement('div');
    cmdRow.className = 'terminal-line';
    cmdRow.innerHTML = `<span class="term-prompt">ferdian@portfolio:~$</span> <span class="term-cmd">${rawCmd}</span>`;
    terminalBody.appendChild(cmdRow);

    if (cmd === 'clear') {
      terminalBody.innerHTML = '';
    } else if (terminalCommands[cmd]) {
      const output = document.createElement('div');
      output.className = 'terminal-output';
      output.innerHTML = terminalCommands[cmd];
      terminalBody.appendChild(output);

      if (cmd === 'contact') {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          setTimeout(() => contactSection.scrollIntoView({ behavior: 'smooth' }), 500);
        }
      }
    } else if (cmd === '') {
      // Do nothing for empty enter
    } else {
      const errorOutput = document.createElement('div');
      errorOutput.className = 'terminal-output';
      errorOutput.innerHTML = `Perintah '<span style="color:#ef4444;">${rawCmd}</span>' tidak dikenali. Ketik <span class="term-key">help</span> untuk melihat daftar perintah.`;
      terminalBody.appendChild(errorOutput);
    }

    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = terminalInput.value;
      if (val) {
        executeTerminalCommand(val);
        terminalInput.value = '';
      }
    });
  }

  termChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        executeTerminalCommand(cmd);
      }
    });
  });


  // ==========================================
  // 7. Interactive Tabs (About Section)
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetTab = btn.getAttribute('data-tab');
      const targetPane = document.getElementById(targetTab);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });


  // ==========================================
  // 8. 3D Tilt Effect on Project Cards
  // ==========================================
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });


  // ==========================================
  // 9. Portfolio Projects Filter
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // ==========================================
  // 10. Project Card Direct Repository Links
  // ==========================================
  document.querySelectorAll('.project-card[data-href]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const url = card.getAttribute('data-href');
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });


  // ==========================================
  // 11. Certifications Carousel Slider
  // ==========================================
  const slider = document.getElementById('certs-slider');
  const slides = document.querySelectorAll('.cert-slide');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const dotsContainer = document.getElementById('slider-dots');
  
  let currentSlide = 0;
  const slideCount = slides.length;

  if (slider && slideCount > 0 && dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < slideCount; i++) {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll('.slider-dot');

    function updateSlider() {
      slider.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, index) => {
        if (index === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function goToSlide(index) {
      currentSlide = index;
      updateSlider();
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slideCount;
      updateSlider();
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + slideCount) % slideCount;
      updateSlider();
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    let autoSlideInterval = setInterval(nextSlide, 8000);
    const resetInterval = () => {
      clearInterval(autoSlideInterval);
      autoSlideInterval = setInterval(nextSlide, 8000);
    };

    if (nextBtn) nextBtn.addEventListener('click', resetInterval);
    if (prevBtn) prevBtn.addEventListener('click', resetInterval);
    dots.forEach(dot => dot.addEventListener('click', resetInterval));
  }


  // ==========================================
  // 12. Copy to Clipboard & Toast System
  // ==========================================
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  const copyableItems = document.querySelectorAll('.contact-item.copyable');
  copyableItems.forEach(item => {
    item.addEventListener('click', () => {
      const textToCopy = item.getAttribute('data-copy');
      if (textToCopy) {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(textToCopy).then(() => {
            showToast(`Tersalin: ${textToCopy}`);
          }).catch(() => {
            showToast(`Berhasil disalin!`);
          });
        } else {
          // Fallback
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showToast(`Tersalin: ${textToCopy}`);
        }
      }
    });
  });


  // ==========================================
  // 13. Contact Form Submission Handling
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = currentLang === 'en'
          ? 'Please fill in all fields.'
          : 'Harap lengkapi seluruh kolom formulir.';
        formStatus.className = 'form-status error';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const bodyText = `Halo Ferdian,\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
      const body = encodeURIComponent(bodyText);
      const mailtoUrl = `mailto:frdians26@gmail.com?subject=${subject}&body=${body}`;
      const waUrl = `https://wa.me/6285179892776?text=${body}`;

      window.location.href = mailtoUrl;

      formStatus.innerHTML = currentLang === 'en'
        ? `Opening your email client to send to <strong>frdians26@gmail.com</strong>. Or send via <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline;font-weight:700;">WhatsApp</a>.`
        : `Membuka aplikasi email untuk mengirim ke <strong>frdians26@gmail.com</strong>. Atau kirim langsung lewat <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline;font-weight:700;">WhatsApp</a>.`;
      formStatus.className = 'form-status success';

      contactForm.reset();
    });
  }


  // ==========================================
  // 14. Scroll Active Link Indicator (Intersection Observer)
  // ==========================================
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

});
