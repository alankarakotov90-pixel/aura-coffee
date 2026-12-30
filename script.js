// Находим элементы для фильтра меню
var filterButtons = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');

// Переключение категорий меню
filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    var selectedCategory = button.getAttribute('data-category');

    // Делаем активной только нажатую кнопку
    filterButtons.forEach(function (btn) {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Показываем карточки только выбранной категории
    cards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category');
      var showCard = selectedCategory === 'all' || cardCategory === selectedCategory;
      card.classList.toggle('hidden', !showCard);
    });
  });
});

// Находим элементы формы и блока «Ваш выбор»
var orderForm = document.getElementById('orderForm');
var nameInput = document.getElementById('name');
var phoneInput = document.getElementById('phone');
var itemSelect = document.getElementById('item');
var timeInput = document.getElementById('time');
var choiceName = document.getElementById('choiceName');
var choicePrice = document.getElementById('choicePrice');
var formSuccess = document.getElementById('formSuccess');

// Показываем выбранную позицию и цену в блоке «Ваш выбор»
itemSelect.addEventListener('change', function () {
  var selectedOption = itemSelect.options[itemSelect.selectedIndex];
  var price = selectedOption.getAttribute('data-price');

  if (itemSelect.value === '') {
    choiceName.textContent = 'Позиция не выбрана';
    choicePrice.textContent = '—';
  } else {
    choiceName.textContent = itemSelect.value;
    choicePrice.textContent = price;
  }
});

// Показываем ошибку для одного поля
function showError(input, errorId, message) {
  input.classList.add('input-error');
  document.getElementById(errorId).textContent = message;
}

// Убираем ошибку для одного поля
function clearError(input, errorId) {
  input.classList.remove('input-error');
  document.getElementById(errorId).textContent = '';
}

// Проверка формы при отправке заказа
orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Убираем прошлые сообщения
  clearError(nameInput, 'nameError');
  clearError(phoneInput, 'phoneError');
  clearError(itemSelect, 'itemError');
  clearError(timeInput, 'timeError');
  formSuccess.textContent = '';
  formSuccess.classList.remove('show');

  var isValid = true;

  // Проверяем имя (минимум 2 символа)
  if (nameInput.value.trim().length < 2) {
    showError(nameInput, 'nameError', 'Введите имя (минимум 2 символа).');
    isValid = false;
  }

  // Проверяем телефон (минимум 10 цифр)
  var phoneDigits = phoneInput.value.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    showError(phoneInput, 'phoneError', 'Введите корректный номер телефона.');
    isValid = false;
  }

  // Проверяем выбранную позицию
  if (itemSelect.value === '') {
    showError(itemSelect, 'itemError', 'Выберите позицию из меню.');
    isValid = false;
  }

  // Проверяем время
  if (timeInput.value === '') {
    showError(timeInput, 'timeError', 'Укажите время готовности.');
    isValid = false;
  }

  // Если есть ошибки — останавливаем отправку
  if (!isValid) {
    return;
  }

  // Показываем сообщение об успешном оформлении
  formSuccess.textContent = 'Спасибо, ' + nameInput.value.trim() + '! Заказ «' + itemSelect.value + '» принят. Будет готов к ' + timeInput.value + '.';
  formSuccess.classList.add('show');

  // Очищаем форму и блок «Ваш выбор»
  orderForm.reset();
  choiceName.textContent = 'Позиция не выбрана';
  choicePrice.textContent = '—';
});

// Убираем ошибку с поля, когда пользователь начинает ввод
function clearOnInput(input, errorId) {
  input.addEventListener('input', function () {
    clearError(input, errorId);
  });
  input.addEventListener('change', function () {
    clearError(input, errorId);
  });
}

clearOnInput(nameInput, 'nameError');
clearOnInput(phoneInput, 'phoneError');
clearOnInput(itemSelect, 'itemError');
clearOnInput(timeInput, 'timeError');
