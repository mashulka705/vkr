// HEADER SCROLL
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// MOBILE MENU
const burger = document.getElementById('burger');
const headerRight = document.getElementById('headerRight');
if (burger && headerRight) {
  burger.addEventListener('click', () => {
    headerRight.classList.toggle('open');
    const spans = burger.querySelectorAll('span');
    if (headerRight.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
  headerRight.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      headerRight.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

// FADE-IN ON SCROLL
const fadeEls = document.querySelectorAll('.fade-in');
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => fadeObs.observe(el));

// CALCULATOR
const PRICE_PER_M3 = {
  brus_strg: 14500,
  brus_clay: 38000,
  doska_obr: 12800,
  doska_terr: 28000,
  vagon: 24000
};

const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
  calcBtn.addEventListener('click', () => {
    const length = parseFloat(document.getElementById('calcLength').value);
    const width = parseFloat(document.getElementById('calcWidth').value);
    const thick = parseFloat(document.getElementById('calcThick').value);
    const count = parseInt(document.getElementById('calcCount').value);
    const type = document.getElementById('calcType').value;

    if (!type || !length || !width || !thick || !count) {
      alert('Заполните все поля для расчёта.');
      return;
    }

    const oneVol = length * (width / 1000) * (thick / 1000);
    const totalVol = oneVol * count;
    const perCubic = oneVol > 0 ? Math.floor(1 / oneVol) : 0;
    const price = totalVol * (PRICE_PER_M3[type] || 0);

    document.getElementById('resCubic').textContent = totalVol.toFixed(3);
    document.getElementById('resOneCubic').textContent = oneVol.toFixed(4);
    document.getElementById('resPerCubic').textContent = perCubic;
    document.getElementById('resPrice').textContent = Math.round(price).toLocaleString('ru-RU');

    document.getElementById('calcResult').classList.add('visible');
    document.getElementById('calcCta').classList.add('visible');
  });
}

// PRODUCTS FILTER
const filterBtns = document.querySelectorAll('.filter-btn');
const catalogGrid = document.getElementById('catalogGrid');
if (filterBtns.length && catalogGrid) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      catalogGrid.querySelectorAll('.product-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp .4s ease both';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}


const formPhone = document.getElementById('formPhone');
if (formPhone) {
  formPhone.addEventListener('input', function () {
    let digits = this.value.replace(/\D/g, '');

    if (digits.length > 11) {
      digits = digits.slice(0, 11);
    }


    if (digits.length === 0) {
      this.value = '';
    } else if (digits.length === 1) {
      this.value = '+7' + (digits[0] !== '7' ? digits[0] : '');
    } else if (digits.length === 2) {
      this.value = '+7 (' + digits.slice(1);
    } else if (digits.length <= 5) {
      this.value = '+7 (' + digits.slice(1, 4) + ') ' + digits.slice(4);
    } else if (digits.length <= 7) {
      this.value = '+7 (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7);
    } else if (digits.length <= 9) {
      this.value = '+7 (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7, 9) + '-' + digits.slice(9);
    } else {
      this.value = '+7 (' + digits.slice(1, 4) + ') ' + digits.slice(4, 7) + '-' + digits.slice(7, 9) + '-' + digits.slice(9, 11);
    }

    if (this.value === '') {
      this.placeholder = '+7 (___) ___-__-__';
    }
  });

  formPhone.addEventListener('focus', function () {
    if (this.value === '') {
      this.placeholder = '+7 (___) ___-__-__';
    }
  });
  formPhone.addEventListener('blur', function () {
    if (this.value !== '') {
      this.placeholder = '';
    }
  });
}

// CONTACT FORM
const formBtn = document.getElementById('formBtn');
if (formBtn) {
  formBtn.addEventListener('click', () => {
    const name = document.getElementById('formName').value.trim();
    const phone = document.getElementById('formPhone').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    // Проверка: имя и телефон не пустые
    if (!name || !phone) {
      alert('Укажите имя и телефон, пожалуйста.');
      return;
    }

    // Новая проверка: на сообщение
    if (!message) {
      alert('Укажите, что именно хотите заказать, пожалуйста.');
      return;
    }

    // Проверка: телефон состоит из 11 цифр
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length !== 11) {
      alert('Телефон должен состоять из 11 цифр.');
      return;
    }

    formBtn.disabled = true;
    formBtn.textContent = 'Отправлено';
    formBtn.style.background = 'var(--ember-light)';
    document.getElementById('formSuccess').style.display = 'block';
  });
}