/* ========================================
   NEXUS Gaming Club — JavaScript
   ======================================== */

(function () {
  'use strict';

  // ===== DATA =====

  const pricingData = {
    pc: [
      {
        name: '1 час',
        price: '150 ₽',
        period: 'за 1 час',
        badge: null,
        features: [
          'Стандартное место',
          'RTX 4070 + i5-14600K',
          'Монитор 165Hz',
          'Гарнитура HyperX',
          'Доступ ко всем играм',
        ],
        featured: false,
      },
      {
        name: 'Ночной пакет',
        price: '690 ₽',
        period: '23:00 — 08:00',
        badge: 'Экономия 40%',
        features: [
          '9 часов игры',
          'RTX 4070 + i5-14600K',
          'Монитор 165Hz',
          'Гарнитура HyperX',
          'Бесплатный энергетик',
          'Экономия 40% от почасовой',
        ],
        featured: true,
      },
      {
        name: 'Дневной пакет',
        price: '500 ₽',
        period: '10:00 — 18:00',
        badge: null,
        features: [
          '8 часов игры',
          'RTX 4070 + i5-14600K',
          'Монитор 165Hz',
          'Гарнитура HyperX',
          'Скидка 20% на еду и напитки',
        ],
        featured: false,
      },
    ],
    ps: [
      {
        name: '1 час',
        price: '200 ₽',
        period: 'за 1 час',
        badge: null,
        features: [
          'PS5 + 65" экран',
          '2 геймпада DualSense',
          'Диван на 4 человека',
          'Библиотека 100+ игр',
        ],
        featured: false,
      },
      {
        name: 'Пакет 4 часа',
        price: '600 ₽',
        period: 'за 4 часа',
        badge: 'Хит',
        features: [
          'PS5 + 65" экран',
          '2 геймпада DualSense',
          'Диван на 4 человека',
          'Библиотека 100+ игр',
          'Скидка 25% от почасовой',
        ],
        featured: true,
      },
      {
        name: 'Ночной пакет',
        price: '790 ₽',
        period: '23:00 — 08:00',
        badge: null,
        features: [
          'PS5 + 65" экран',
          '2 геймпада DualSense',
          'Диван на 4 человека',
          'Библиотека 100+ игр',
          'Пицца + напитки',
        ],
        featured: false,
      },
    ],
    vip: [
      {
        name: '1 час',
        price: '350 ₽',
        period: 'за 1 час',
        badge: null,
        features: [
          'Приватная комната',
          'RTX 4090 + i9-14900K',
          'Монитор 240Hz 27"',
          'Периферия топ-уровня',
          'Персональный сервис',
        ],
        featured: false,
      },
      {
        name: 'Ночной VIP',
        price: '1490 ₽',
        period: '23:00 — 08:00',
        badge: 'Премиум',
        features: [
          'Приватная комната на 5 чел.',
          'RTX 4090 + i9-14900K',
          'Монитор 240Hz 27"',
          'Периферия топ-уровня',
          'Еда и напитки включены',
          'Отдельная звукоизоляция',
        ],
        featured: true,
      },
      {
        name: 'Турнирный пакет',
        price: '2500 ₽',
        period: 'за команду (5 чел.)',
        badge: null,
        features: [
          '5 приватных мест',
          'RTX 4090 + i9-14900K',
          'Монитор 240Hz 27"',
          'Тренерская комната',
          'Разбор матчей на экране',
          'Еда и напитки включены',
        ],
        featured: false,
      },
    ],
  };

  const gamesData = [
    {
      name: 'CS2',
      genre: 'shooter',
      genreLabel: 'Шутер',
      desc: 'Тактический шутер №1 в мире',
      color: '#f59e0b',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg',
    },
    {
      name: 'Dota 2',
      genre: 'moba',
      genreLabel: 'MOBA',
      desc: 'Легендарная MOBA с глубоким геймплеем',
      color: '#ef4444',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg',
    },
    {
      name: 'Valorant',
      genre: 'shooter',
      genreLabel: 'Шутер',
      desc: 'Тактический шутер от Riot Games',
      color: '#ff2d78',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg',
    },
    {
      name: 'Fortnite',
      genre: 'battle-royale',
      genreLabel: 'Battle Royale',
      desc: 'Королевская битва с строительством',
      color: '#3b82f6',
      imageUrl: 'https://cdn1.epicgames.com/offer/fn/Blade_2560x1440_2560x1440-95718a8046a942675a0bc4d27560e2bb',
    },
    {
      name: 'EA FC 25',
      genre: 'sports',
      genreLabel: 'Спорт',
      desc: 'Лучший футбольный симулятор',
      color: '#22c55e',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg',
    },
    {
      name: 'Mortal Kombat 1',
      genre: 'fighting',
      genreLabel: 'Файтинг',
      desc: 'Брутальный файтинг с добиваниями',
      color: '#a855f7',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971870/header.jpg',
    },
    {
      name: 'Apex Legends',
      genre: 'battle-royale',
      genreLabel: 'Battle Royale',
      desc: 'Динамичная королевская битва',
      color: '#dc2626',
      imageUrl: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/header.jpg',
    },
    {
      name: 'League of Legends',
      genre: 'moba',
      genreLabel: 'MOBA',
      desc: 'Самая популярная MOBA в мире',
      color: '#1d4ed8',
      imageUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aatrox_0.jpg',
    },
  ];

  const tournamentsData = [
    {
      name: 'NEXUS CS2 Cup #12',
      date: '2026-04-18',
      time: '19:00',
      game: 'CS2',
      format: '5v5',
      status: 'open',
    },
    {
      name: 'Dota 2 Battle Night',
      date: '2026-04-25',
      time: '18:00',
      game: 'Dota 2',
      format: '5v5',
      status: 'open',
    },
    {
      name: 'Valorant Showdown',
      date: '2026-05-02',
      time: '17:00',
      game: 'Valorant',
      format: '5v5',
      status: 'open',
    },
    {
      name: 'MK1 1v1 Championship',
      date: '2026-05-09',
      time: '16:00',
      game: 'Mortal Kombat 1',
      format: '1v1',
      status: 'open',
    },
    {
      name: 'EA FC 25 Mini-Turnir',
      date: '2026-04-12',
      time: '15:00',
      game: 'EA FC 25',
      format: '1v1',
      status: 'full',
    },
  ];

  // ===== DOM ELEMENTS =====

  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const themeToggle = document.getElementById('themeToggle');
  const pricingGrid = document.getElementById('pricingGrid');
  const gamesGrid = document.getElementById('gamesGrid');
  const tournamentsList = document.getElementById('tournamentsList');
  const bookingModal = document.getElementById('bookingModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingTariff = document.getElementById('bookingTariff');
  const openBookingBtns = document.querySelectorAll('#openBooking, #openBookingHero');

  // ===== BURGER MENU =====

  burger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('active');
    burger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav on link click
  nav.querySelectorAll('.nav__link, .nav .btn').forEach(function (el) {
    el.addEventListener('click', function () {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  // ===== THEME TOGGLE =====

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nexus-theme', theme);
  }

  // Load saved theme
  var savedTheme = localStorage.getItem('nexus-theme') || 'dark';
  setTheme(savedTheme);

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ===== HEADER SCROLL =====

  var lastScroll = 0;
  window.addEventListener('scroll', function () {
    var currentScroll = window.pageYOffset;

    // Add scrolled class after 50px
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // Trigger on load in case page is already scrolled
  if (window.pageYOffset > 50) {
    header.classList.add('scrolled');
  }

  // ===== ACTIVE NAV LINK ON SCROLL =====

  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav__link');

  function setActiveNav() {
    var scrollPos = window.pageYOffset + 150;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);

  // ===== PRICING TABS =====

  var pricingTabs = document.querySelectorAll('.pricing__tab');
  var activeTab = 'pc';

  function renderPricing(tab) {
    var data = pricingData[tab];
    pricingGrid.innerHTML = '';
    data.forEach(function (item, i) {
      var card = document.createElement('div');
      card.className = 'pricing__card' + (item.featured ? ' featured' : '');
      card.style.animationDelay = (i * 0.1) + 's';

      var badgeHTML = item.badge
        ? '<div class="pricing__card-badge">' + item.badge + '</div>'
        : '';

      var featuresHTML = item.features
        .map(function (f) {
          return '<div class="pricing__card-feature">' + f + '</div>';
        })
        .join('');

      card.innerHTML =
        badgeHTML +
        '<h3 class="pricing__card-name">' + item.name + '</h3>' +
        '<div class="pricing__card-price">' + item.price + '</div>' +
        '<p class="pricing__card-period">' + item.period + '</p>' +
        '<div class="pricing__card-features">' + featuresHTML + '</div>' +
        '<button class="btn btn--primary btn--card js-select-tariff" data-tariff="' + item.name + '">Выбрать</button>';

      pricingGrid.appendChild(card);
    });

    // Attach event listeners to new "Выбрать" buttons
    pricingGrid.querySelectorAll('.js-select-tariff').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openBookingModal(btn.getAttribute('data-tariff'));
      });
    });
  }

  pricingTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      pricingTabs.forEach(function (t) {
        t.classList.remove('pricing__tab--active');
      });
      tab.classList.add('pricing__tab--active');
      activeTab = tab.getAttribute('data-tab');
      renderPricing(activeTab);
    });
  });

  // Initial render
  renderPricing('pc');

  // ===== GAMES FILTER =====

  var filterBtns = document.querySelectorAll('.games__filter');

  function renderGames(filter) {
    gamesGrid.innerHTML = '';
    var filtered =
      filter === 'all'
        ? gamesData
        : gamesData.filter(function (g) {
            return g.genre === filter;
          });

    filtered.forEach(function (game, i) {
      var card = document.createElement('div');
      card.className = 'games__card';
      card.setAttribute('data-genre', game.genre);
      card.style.animationDelay = (i * 0.08) + 's';

      // Use real image URL with gradient overlay
      var imgHTML = game.imageUrl
        ? '<div class="games__card-bg" style="background-image: url(' + game.imageUrl + '); background-size: cover; background-position: center top;"></div>'
        : '<div class="games__card-bg" style="background: linear-gradient(135deg, ' +
            game.color +
            ' 0%, ' +
            adjustColor(game.color, -40) +
            ' 100%);"></div>';

      // Add error handler to fallback to gradient
      var cardHTML = imgHTML +
        '<div class="games__card-overlay">' +
        '<span class="games__card-genre">' +
        game.genreLabel +
        '</span>' +
        '<h3 class="games__card-name">' +
        game.name +
        '</h3>' +
        '<p class="games__card-desc">' +
        game.desc +
        '</p>' +
        '</div>';

      card.innerHTML = cardHTML;

      // If image fails to load, fallback to gradient
      if (game.imageUrl) {
        var bgEl = card.querySelector('.games__card-bg');
        var testImg = new Image();
        testImg.onload = function() {
          // Image loaded fine
        };
        testImg.onerror = function() {
          bgEl.style.backgroundImage = 'none';
          bgEl.style.background = 'linear-gradient(135deg, ' + game.color + ' 0%, ' + adjustColor(game.color, -40) + ' 100%)';
        };
        testImg.src = game.imageUrl;
      }

      gamesGrid.appendChild(card);
    });
  }

  // Helper to darken colors for gradient
  function adjustColor(hex, amount) {
    hex = hex.replace('#', '');
    var r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
    var g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
    var b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('games__filter--active');
      });
      btn.classList.add('games__filter--active');
      renderGames(btn.getAttribute('data-filter'));
    });
  });

  // Initial render
  renderGames('all');

  // ===== TOURNAMENTS =====

  function renderTournaments() {
    tournamentsList.innerHTML = '';

    // Sort by date
    var sorted = tournamentsData.slice().sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    });

    var months = [
      'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
      'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек',
    ];

    sorted.forEach(function (t) {
      var date = new Date(t.date);
      var day = date.getDate();
      var month = months[date.getMonth()];
      var statusClass = t.status === 'open' ? 'tournament__status--open' : 'tournament__status--full';
      var statusText = t.status === 'open' ? 'Регистрация открыта' : 'Мест нет';

      var item = document.createElement('div');
      item.className = 'tournament__item';
      item.innerHTML =
        '<div class="tournament__date">' +
        '<span class="tournament__date-day">' +
        day +
        '</span>' +
        '<span class="tournament__date-month">' +
        month +
        '</span>' +
        '</div>' +
        '<div class="tournament__info">' +
        '<h3 class="tournament__name">' +
        t.name +
        '</h3>' +
        '<div class="tournament__details">' +
        '<span>🎮 ' +
        t.game +
        '</span>' +
        '<span>🕐 ' +
        t.time +
        '</span>' +
        '</div>' +
        '</div>' +
        '<span class="tournament__format">' +
        t.format +
        '</span>' +
        '<span class="tournament__status ' +
        statusClass +
        '">' +
        statusText +
        '</span>';

      tournamentsList.appendChild(item);
    });
  }

  renderTournaments();

  // ===== COUNTDOWN TIMER =====

  function updateCountdown() {
    var sorted = tournamentsData
      .filter(function (t) {
        return t.status === 'open';
      })
      .sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
      });

    if (sorted.length === 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      return;
    }

    var target = new Date(sorted[0].date + 'T' + sorted[0].time + ':00');
    var now = new Date();
    var diff = target - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ===== BOOKING MODAL =====

  function openBookingModal(tariffName) {
    bookingModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    bookingForm.style.display = 'block';
    bookingSuccess.classList.remove('show');

    // Populate tariff select
    var allTariffs = [];
    Object.keys(pricingData).forEach(function (key) {
      pricingData[key].forEach(function (item) {
        if (allTariffs.indexOf(item.name) === -1) {
          allTariffs.push(item.name);
        }
      });
    });

    bookingTariff.innerHTML = '<option value="">Выбери тариф</option>';
    allTariffs.forEach(function (name) {
      var opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      if (tariffName && name === tariffName) {
        opt.selected = true;
      }
      bookingTariff.appendChild(opt);
    });

    // Focus first input
    setTimeout(function () {
      document.getElementById('bookingName').focus();
    }, 300);
  }

  function closeBookingModal() {
    bookingModal.classList.remove('open');
    document.body.style.overflow = '';
    bookingForm.reset();
    clearFormErrors();
  }

  function clearFormErrors() {
    bookingForm.querySelectorAll('.form-input').forEach(function (input) {
      input.classList.remove('error');
    });
    bookingForm.querySelectorAll('.form-error').forEach(function (err) {
      err.textContent = '';
    });
  }

  openBookingBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBookingModal(null);
    });
  });

  modalOverlay.addEventListener('click', closeBookingModal);
  modalClose.addEventListener('click', closeBookingModal);

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bookingModal.classList.contains('open')) {
      closeBookingModal();
    }
  });

  // Form validation
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearFormErrors();

    var name = document.getElementById('bookingName').value.trim();
    var phone = document.getElementById('bookingPhone').value.trim();
    var tariff = bookingTariff.value;
    var valid = true;

    if (!name) {
      showFieldError('bookingName', 'nameError', 'Введи своё имя');
      valid = false;
    }

    if (!phone) {
      showFieldError('bookingPhone', 'phoneError', 'Введи номер телефона');
      valid = false;
    } else if (!/^[+]?[\d\s()-]{7,}$/.test(phone)) {
      showFieldError('bookingPhone', 'phoneError', 'Некорректный номер телефона');
      valid = false;
    }

    if (!tariff) {
      showFieldError('bookingTariff', 'tariffError', 'Выбери тариф');
      valid = false;
    }

    if (valid) {
      // Simulate submission
      bookingForm.style.display = 'none';
      bookingSuccess.classList.add('show');
      setTimeout(closeBookingModal, 3000);
    }
  });

  function showFieldError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    input.classList.add('error');
    error.textContent = message;
  }

  // ===== PHONE INPUT MASK =====

  var phoneInput = document.getElementById('bookingPhone');
  phoneInput.addEventListener('input', function (e) {
    var value = e.target.value.replace(/\D/g, '');
    if (value.length === 0) {
      e.target.value = '';
      return;
    }

    // Auto-prepend +7 if starts with 7 or 8
    if (value[0] === '8') {
      value = '7' + value.substring(1);
    }
    if (value[0] !== '7') {
      value = '7' + value;
    }

    var formatted = '+7';
    if (value.length > 1) {
      formatted += ' (' + value.substring(1, 4);
    }
    if (value.length > 4) {
      formatted += ') ' + value.substring(4, 7);
    }
    if (value.length > 7) {
      formatted += '-' + value.substring(7, 9);
    }
    if (value.length > 9) {
      formatted += '-' + value.substring(9, 11);
    }

    e.target.value = formatted;
  });

  // ===== SCROLL REVEAL ANIMATION =====

  function revealOnScroll() {
    var reveals = document.querySelectorAll(
      '.about__grid, .pricing__grid, .games__grid, .tournaments__list, .contacts__grid'
    );

    reveals.forEach(function (el) {
      el.classList.add('reveal-stagger');
    });

    var allRevealElements = document.querySelectorAll('.reveal, .reveal-stagger');

    allRevealElements.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var windowHeight = window.innerHeight;
      if (rect.top < windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run on load

})();
