// Навигация и выпадающий список разделов меню
var navToggle = document.getElementById('navToggle');
var mainNav = document.getElementById('mainNav');
var navDropdown = document.getElementById('navDropdown');
var dropdownTrigger = navDropdown ? navDropdown.querySelector('.nav-dropdown__trigger') : null;
var siteHeader = document.getElementById('siteHeader');

function closeDropdown() {
  if (!navDropdown) return;
  navDropdown.classList.remove('open');
  if (dropdownTrigger) dropdownTrigger.setAttribute('aria-expanded', 'false');
}

function closeMobileNav() {
  if (!mainNav || !navToggle) return;
  mainNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  closeDropdown();
}

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) closeDropdown();
  });

  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.getAttribute('href') && link.getAttribute('href').charAt(0) === '#') {
        closeMobileNav();
      }
    });
  });
}

if (navDropdown && dropdownTrigger) {
  dropdownTrigger.addEventListener('click', function (event) {
    event.stopPropagation();
    var isOpen = navDropdown.classList.toggle('open');
    dropdownTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  navDropdown.addEventListener('mouseenter', function () {
    if (window.innerWidth > 768) {
      navDropdown.classList.add('open');
      dropdownTrigger.setAttribute('aria-expanded', 'true');
    }
  });

  navDropdown.addEventListener('mouseleave', function () {
    if (window.innerWidth > 768) closeDropdown();
  });

  document.addEventListener('click', function (event) {
    if (!navDropdown.contains(event.target)) closeDropdown();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDropdown();
      closeMobileNav();
    }
  });
}

if (siteHeader) {
  window.addEventListener('scroll', function () {
    siteHeader.classList.toggle('scrolled', window.scrollY > 8);
  });
}

// Фильтрация меню по категориям
var filterButtons = document.querySelectorAll('.filter-btn');
var menuGroups = document.querySelectorAll('.menu-group');
var cards = document.querySelectorAll('.card');

function applyFilter(selectedCategory) {
  filterButtons.forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-category') === selectedCategory);
  });

  menuGroups.forEach(function (group) {
    var showGroup = selectedCategory === 'all' || group.getAttribute('data-category') === selectedCategory;
    group.classList.toggle('hidden', !showGroup);
  });

  cards.forEach(function (card) {
    var showCard = selectedCategory === 'all' || card.getAttribute('data-category') === selectedCategory;
    card.classList.toggle('hidden', !showCard);
  });
}

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    applyFilter(button.getAttribute('data-category'));
  });
});

document.querySelectorAll('a[data-filter]').forEach(function (link) {
  link.addEventListener('click', function () {
    applyFilter(link.getAttribute('data-filter'));
    closeDropdown();
    closeMobileNav();
  });
});

// Избранное на карточках
var FAV_KEY = 'caffePalermo_favs';
var favs = {};
try {
  favs = JSON.parse(localStorage.getItem(FAV_KEY) || '{}') || {};
} catch (e) {
  favs = {};
}

document.querySelectorAll('.card__fav').forEach(function (button) {
  var name = button.getAttribute('data-fav');
  var isFav = Boolean(favs[name]);
  button.classList.toggle('is-fav', isFav);
  button.textContent = isFav ? '♥' : '♡';
  button.setAttribute('aria-label', isFav ? 'Убрать из избранного' : 'В избранное');

  button.addEventListener('click', function () {
    favs[name] = !favs[name];
    var active = Boolean(favs[name]);
    button.classList.toggle('is-fav', active);
    button.textContent = active ? '♥' : '♡';
    button.setAttribute('aria-label', active ? 'Убрать из избранного' : 'В избранное');
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    } catch (e) {
      // Если хранилище недоступно, избранное работает в памяти страницы
    }
  });
});

// Уведомления
var toast = document.getElementById('toast');
var toastTimer = null;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 1800);
}

// Корзина (модальная панель по образцу)
var CART_KEY = 'caffePalermoCart';
var cart = {};
var cartList = document.getElementById('cartList');
var cartTotalEl = document.getElementById('cartTotal');
var cartCounters = document.querySelectorAll('[data-cart-count]');
var cartModal = document.getElementById('cartModal');
var checkoutButton = document.getElementById('checkoutButton');

function parsePrice(text) {
  return parseInt(String(text).replace(/\D/g, ''), 10) || 0;
}

function loadCart() {
  try {
    var saved = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    if (saved && typeof saved === 'object') cart = saved;
  } catch (e) {
    cart = {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    // Если хранилище недоступно, корзина работает в памяти страницы
  }
}

function getCartTotals() {
  var qty = 0;
  var sum = 0;
  Object.keys(cart).forEach(function (name) {
    qty += cart[name].qty;
    sum += cart[name].price * cart[name].qty;
  });
  return { qty: qty, sum: sum };
}

function renderCart() {
  var totals = getCartTotals();
  cartList.innerHTML = '';

  if (totals.qty === 0) {
    var emptyLi = document.createElement('li');
    emptyLi.style.justifyContent = 'center';
    emptyLi.style.color = '#8A7F76';
    emptyLi.style.border = 'none';
    emptyLi.textContent = 'Корзина пуста';
    cartList.appendChild(emptyLi);
  } else {
    Object.keys(cart).forEach(function (name) {
      var entry = cart[name];
      if (!entry || entry.qty < 1) return;

      var li = document.createElement('li');
      li.setAttribute('data-item', name);

      var info = document.createElement('span');
      info.textContent = name;
      var unit = document.createElement('small');
      unit.textContent = entry.price + ' ₽';
      info.appendChild(document.createElement('br'));
      info.appendChild(unit);

      var qty = document.createElement('span');
      qty.className = 'qty';

      var minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('data-qty', name);
      minus.setAttribute('data-delta', '-1');
      minus.setAttribute('aria-label', 'Уменьшить');

      var count = document.createElement('span');
      count.textContent = entry.qty;

      var plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('data-qty', name);
      plus.setAttribute('data-delta', '1');
      plus.setAttribute('aria-label', 'Увеличить');

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'remove';
      remove.textContent = '×';
      remove.setAttribute('data-remove', name);
      remove.setAttribute('aria-label', 'Удалить');

      qty.appendChild(minus);
      qty.appendChild(count);
      qty.appendChild(plus);
      qty.appendChild(remove);

      li.appendChild(info);
      li.appendChild(qty);
      cartList.appendChild(li);
    });
  }

  cartTotalEl.textContent = totals.sum + ' ₽';
  cartCounters.forEach(function (counter) {
    counter.textContent = totals.qty;
  });
  renderCardSteppers();
}

// Синхронизация счётчиков на карточках с корзиной
var cardSteppers = document.querySelectorAll('.card__stepper');

function renderCardSteppers() {
  cardSteppers.forEach(function (stepper) {
    var name = stepper.getAttribute('data-item');
    var qty = cart[name] ? cart[name].qty : 0;
    stepper.querySelector('.card__stepper-count').textContent = qty;
    stepper.classList.toggle('empty', qty === 0);
    var card = stepper.closest('.card');
    if (card) card.classList.toggle('in-cart', qty > 0);
  });
}

function addToCart(name, price) {
  var raw = parsePrice(price);
  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { qty: 1, price: raw };
  }
  saveCart();
  renderCart();
  showToast('«' + name + '» добавлен в корзину');
}

function changeQty(name, delta) {
  if (!cart[name]) return;
  cart[name].qty += delta;
  if (cart[name].qty <= 0) delete cart[name];
  saveCart();
  renderCart();
}

cartList.addEventListener('click', function (event) {
  var qtyBtn = event.target.closest('[data-qty]');
  if (qtyBtn) {
    changeQty(qtyBtn.getAttribute('data-qty'), Number(qtyBtn.getAttribute('data-delta')));
    return;
  }
  var removeBtn = event.target.closest('[data-remove]');
  if (removeBtn) {
    delete cart[removeBtn.getAttribute('data-remove')];
    saveCart();
    renderCart();
  }
});

// Открытие и закрытие модальной панели корзины
function closeCartModal() {
  if (!cartModal) return;
  cartModal.classList.remove('open');
  cartModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('[data-cart-open]').forEach(function (button) {
  button.addEventListener('click', function () {
    if (!cartModal) return;
    cartModal.classList.add('open');
    cartModal.setAttribute('aria-hidden', 'false');
    closeMobileNav();
  });
});

document.querySelectorAll('[data-close-cart]').forEach(function (el) {
  el.addEventListener('click', closeCartModal);
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') closeCartModal();
});

checkoutButton.addEventListener('click', function () {
  var totals = getCartTotals();
  if (totals.qty === 0) {
    showToast('Корзина пуста');
    return;
  }
  showToast('Заказ на ' + totals.sum + ' ₽ принят');
  cart = {};
  saveCart();
  renderCart();
  closeCartModal();
});

// Кнопки + и − прямо на карточке меню
cardSteppers.forEach(function (stepper) {
  stepper.querySelectorAll('[data-step]').forEach(function (button) {
    button.addEventListener('click', function () {
      var name = stepper.getAttribute('data-item');
      var price = stepper.getAttribute('data-price');
      var step = Number(button.getAttribute('data-step'));

      if (step > 0) {
        addToCart(name, price);
      } else {
        changeQty(name, -1);
      }
    });
  });
});

// Тёмная тема
var THEME_KEY = 'caffePalermo_theme';
var themeToggle = document.getElementById('themeToggle');

function applyTheme(isDark) {
  document.documentElement.classList.toggle('theme-dark', isDark);
  if (themeToggle) {
    themeToggle.classList.toggle('is-active', isDark);
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
  }
}

var savedTheme = false;
try {
  savedTheme = localStorage.getItem(THEME_KEY) === 'dark';
} catch (e) {
  savedTheme = false;
}
applyTheme(savedTheme);

themeToggle.addEventListener('click', function () {
  var isDark = !document.documentElement.classList.contains('theme-dark');
  applyTheme(isDark);
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch (e) {
    // Если хранилище недоступно, тема переключается только на эту сессию
  }
});

// Кнопка «Наверх» при прокрутке
var scrollTop = document.getElementById('scrollTop');
var SHOW_AFTER = 300;

function updateScrollTop() {
  if (window.scrollY > SHOW_AFTER) {
    scrollTop.hidden = false;
    requestAnimationFrame(function () {
      scrollTop.classList.add('visible');
    });
  } else {
    scrollTop.classList.remove('visible');
    setTimeout(function () {
      if (window.scrollY <= SHOW_AFTER) scrollTop.hidden = true;
    }, 250);
  }
}

window.addEventListener('scroll', updateScrollTop, { passive: true });
updateScrollTop();

scrollTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

loadCart();
renderCart();
