// Находим основные элементы на странице
var burger = document.getElementById('burger');
var nav = document.getElementById('nav');
var filterButtons = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');
var orderForm = document.getElementById('orderForm');
var formError = document.getElementById('formError');
var successModal = document.getElementById('successModal');
var modalText = document.getElementById('modalText');
var modalClose = document.getElementById('modalClose');

// Открытие и закрытие мобильного меню
burger.addEventListener('click', function () {
  var isOpen = nav.classList.toggle('is-open');
  burger.classList.toggle('is-open', isOpen);
  burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Закрываем мобильное меню после нажатия на ссылку
var navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Переключение категорий меню
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var selectedCategory = button.getAttribute('data-category');

    // Подсвечиваем активную кнопку
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Показываем только карточки выбранной категории
    cards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category');
      var shouldShow = selectedCategory === 'all' || cardCategory === selectedCategory;

      if (shouldShow) {
        card.classList.remove('is-hidden');
        card.classList.add('is-appearing');
      } else {
        card.classList.add('is-hidden');
        card.classList.remove('is-appearing');
      }
    });
  });
});

// Убираем класс анимации после её завершения
cards.forEach(function (card) {
  card.addEventListener('animationend', function () {
    card.classList.remove('is-appearing');
  });
});

// Проверка формы и оформление предзаказа
orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Получаем значения полей
  var name = document.getElementById('name');
  var phone = document.getElementById('phone');
  var drink = document.getElementById('drink');
  var time = document.getElementById('time');

  var nameValue = name.value.trim();
  var phoneValue = phone.value.trim();
  var drinkValue = drink.value;
  var timeValue = time.value;

  // Убираем старые отметки об ошибке
  name.classList.remove('input-error');
  phone.classList.remove('input-error');
  drink.classList.remove('input-error');
  time.classList.remove('input-error');
  formError.textContent = '';

  // Проверяем, что все поля заполнены
  if (nameValue === '') {
    formError.textContent = 'Пожалуйста, укажите ваше имя.';
    name.classList.add('input-error');
    name.focus();
    return;
  }

  if (phoneValue === '') {
    formError.textContent = 'Пожалуйста, укажите номер телефона.';
    phone.classList.add('input-error');
    phone.focus();
    return;
  }

  // Простая проверка телефона
  var phoneDigits = phoneValue.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    formError.textContent = 'Пожалуйста, введите корректный номер телефона.';
    phone.classList.add('input-error');
    phone.focus();
    return;
  }

  if (drinkValue === '') {
    formError.textContent = 'Пожалуйста, выберите позицию из меню.';
    drink.classList.add('input-error');
    drink.focus();
    return;
  }

  if (timeValue === '') {
    formError.textContent = 'Пожалуйста, укажите удобное время.';
    time.classList.add('input-error');
    time.focus();
    return;
  }

  // Показываем подтверждение заказа
  modalText.textContent = nameValue + ', спасибо! Ваш заказ «' + drinkValue + '» будет готов к ' + timeValue + '. Мы свяжемся с вами для подтверждения.';
  successModal.classList.add('is-open');
  successModal.setAttribute('aria-hidden', 'false');

  // Очищаем форму после успешной отправки
  orderForm.reset();
});

// Закрытие окна подтверждения по кнопке
modalClose.addEventListener('click', function () {
  closeModal();
});

// Закрытие окна при клике по фону
successModal.addEventListener('click', function (event) {
  if (event.target === successModal) {
    closeModal();
  }
});

// Закрытие окна клавишей Escape
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && successModal.classList.contains('is-open')) {
    closeModal();
  }
});

// Функция закрытия модального окна
function closeModal() {
  successModal.classList.remove('is-open');
  successModal.setAttribute('aria-hidden', 'true');
}
