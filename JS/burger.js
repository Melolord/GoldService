 // === BURGER MENU ===
document.addEventListener('DOMContentLoaded', () => {
  // Находим элементы
  const burgerBtn = document.querySelector('.burger-btn');
  const navMenu = document.querySelector('.nav-menu');

  // Проверяем, чтобы оба элемента существовали
  if (burgerBtn && navMenu) {

    // Клик по кнопке — открытие/закрытие
    burgerBtn.addEventListener('click', () => {
      burgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });

    // Клик по пункту меню — закрытие
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    });

    // Клик вне меню — закрытие (дополнительно, для удобства)
    document.addEventListener('click', (e) => {
      const target = e.target;
      const isMenu = target.closest('.nav-menu');
      const isButton = target.closest('.burger-btn');
      if (!isMenu && !isButton && navMenu.classList.contains('active')) {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    });
  }
});



// === ВАЛИДАЦИЯ И ОТПРАВКА ФОРМЫ ===
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const statusText = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Очистка предыдущих ошибок
      contactForm.querySelectorAll('.error').forEach(el => el.textContent = '');
      statusText.textContent = '';

      let valid = true;

      // Имя
      const nameInput = contactForm.querySelector('#name');
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Введите ваше имя');
        valid = false;
      }

      // Телефон
      const phoneInput = contactForm.querySelector('#phone');
      const phoneRegex = /^\+?[0-9\s\-()]{6,20}$/;
      if (!phoneRegex.test(phoneInput.value.trim())) {
        showError(phoneInput, 'Введите корректный номер телефона');
        valid = false;
      }

      // Сообщение
      const messageInput = contactForm.querySelector('#message');
      if (messageInput.value.trim().length < 5) {
        showError(messageInput, 'Введите сообщение не короче 5 символов');
        valid = false;
      }

      if (!valid) return;

      // Отправка формы
      const formData = new FormData(contactForm);
      statusText.textContent = '⏳ Отправка...';
      statusText.style.color = '#555';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          statusText.textContent = '✅ Спасибо! Ваша заявка успешно отправлена.';
          statusText.style.color = '#2ecc71';
          contactForm.reset();
        } else {
          statusText.textContent = '❌ Ошибка при отправке. Попробуйте позже.';
          statusText.style.color = '#e74c3c';
        }
      } catch (error) {
        statusText.textContent = '⚠️ Сетевая ошибка. Проверьте подключение.';
        statusText.style.color = '#e74c3c';
      }
    });
  }

  function showError(input, message) {
    const errorSpan = input.parentElement.querySelector('.error');
    errorSpan.textContent = message;
    errorSpan.classList.add('show');
  }
});