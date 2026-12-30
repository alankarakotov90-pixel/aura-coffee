// Находим кнопки категорий и карточки меню
var filterButtons = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');

// Переключение категорий меню по нажатию на кнопку
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var selectedCategory = button.getAttribute('data-category');

    // Переключаем активный класс у кнопок
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Показываем только карточки выбранной категории
    cards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category');
      var showCard = selectedCategory === 'all' || cardCategory === selectedCategory;
      card.classList.toggle('hidden', !showCard);
    });
  });
});

// Находим форму и блок для сообщения
var orderForm = document.getElementById('orderForm');
var formMessage = document.getElementById('formMessage');

// Проверка формы при отправке заказа
orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Получаем поля формы
  var name = document.getElementById('name');
  var phone = document.getElementById('phone');
  var item = document.getElementById('item');
  var time = document.getElementById('time');

  // Убираем прошлые ошибки
  name.classList.remove('input-error');
  phone.classList.remove('input-error');
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  // Если имя или телефон пустые — показываем ошибку и подсвечиваем поле
  if (name.value.trim() === '' || phone.value.trim() === '') {
    if (name.value.trim() === '') {
      name.classList.add('input-error');
    }
    if (phone.value.trim() === '') {
      phone.classList.add('input-error');
    }
    formMessage.textContent = 'Пожалуйста, заполните имя и телефон.';
    formMessage.classList.add('error');
    return;
  }

  // Если всё заполнено — показываем сообщение об успешном заказе
  if (item.value !== '' && time.value !== '') {
    formMessage.textContent = 'Спасибо, ' + name.value.trim() + '! Ваш заказ принят. Мы приготовим его к ' + time.value + '.';
    formMessage.classList.add('success');
    orderForm.reset();
  } else {
    formMessage.textContent = 'Пожалуйста, выберите позицию и укажите время.';
    formMessage.classList.add('error');
  }
});
