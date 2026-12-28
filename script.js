// Находим нужные элементы на странице
var burger = document.getElementById('burger');
var nav = document.getElementById('nav');
var filterButtons = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');
var orderForm = document.getElementById('orderForm');
var formError = document.getElementById('formError');
var successMessage = document.getElementById('successMessage');
var successText = document.getElementById('successText');
var successClose = document.getElementById('successClose');

// Открытие и закрытие мобильного меню
burger.addEventListener('click', function () {
  nav.classList.toggle('open');
});

// Закрываем мобильное меню при клике на ссылку
var navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    nav.classList.remove('open');
  });
});

// Переключение категорий меню
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    // Получаем выбранную категорию
    var selectedCategory = button.getAttribute('data-category');

    // Делаем активной только нажатую кнопку
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Показываем или скрываем карточки
    cards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category');

      if (selectedCategory === 'all' || cardCategory === selectedCategory) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Проверка формы предзаказа и показ сообщения об успехе
orderForm.addEventListener('submit', function (event) {
  // Отменяем перезагрузку страницы
  event.preventDefault();

  // Берём значения полей
  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var drink = document.getElementById('drink').value;
  var time = document.getElementById('time').value;

  // Проверяем, что все поля заполнены
  if (name === '' || phone === '' || drink === '' || time === '') {
    formError.textContent = 'Пожалуйста, заполните все поля.';
    return;
  }

  // Простая проверка телефона (минимум 6 символов)
  if (phone.length < 6) {
    formError.textContent = 'Введите корректный номер телефона.';
    return;
  }

  // Убираем текст ошибки
  formError.textContent = '';

  // Показываем сообщение об успешной отправке
  successText.textContent = name + ', ваш предзаказ «' + drink + '» на ' + time + ' принят!';
  successMessage.classList.add('show');

  // Очищаем форму
  orderForm.reset();
});

// Закрытие окна успешной отправки по кнопке
successClose.addEventListener('click', function () {
  successMessage.classList.remove('show');
});

// Закрытие окна при клике по тёмному фону
successMessage.addEventListener('click', function (event) {
  if (event.target === successMessage) {
    successMessage.classList.remove('show');
  }
});
