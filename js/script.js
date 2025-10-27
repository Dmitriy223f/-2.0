// ===== КИБЕРПАНК СКРИПТЫ =====

// Функция для выделения активной страницы в навигации
function setActiveNavLink() {
  // Получаем текущий URL страницы
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // Находим все ссылки в навигации
  const navLinks = document.querySelectorAll("nav a");

  // Убираем класс active со всех ссылок
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  // Добавляем класс active к текущей странице
  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === currentPage) {
      link.classList.add("active");
    }
  });

  // Для главной страницы (index.html)
  if (
    currentPage === "" ||
    currentPage === "index.html" ||
    currentPage === "/"
  ) {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === "index.html") {
        link.classList.add("active");
      }
    });
  }
}

// Функция для добавления эффекта мерцания неоновым элементам
function addFlickerEffect() {
  const neonElements = document.querySelectorAll("h1, h2, h3, nav a.active");

  setInterval(() => {
    neonElements.forEach((element) => {
      // Случайное мерцание с вероятностью 10%
      if (Math.random() < 0.1) {
        element.style.opacity = "0.7";
        setTimeout(() => {
          element.style.opacity = "1";
        }, 100);
      }
    });
  }, 500);
}

// Функция для добавления эффекта печатной машинки к заголовкам
function typewriterEffect(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Функция для добавления эффекта загрузки данных
function simulateDataLoad() {
  const sections = document.querySelectorAll("section");

  sections.forEach((section, index) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";

    setTimeout(() => {
      section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }, index * 200);
  });
}

// Функция для добавления эффекта наведения на изображения
function enhanceImageHover() {
  const images = document.querySelectorAll("img");

  images.forEach((img) => {
    img.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });

    img.addEventListener("mouseleave", function () {
      this.style.transition = "all 0.5s ease";
    });
  });
}

// ===== ЗВУКОВЫЕ ЭФФЕКТЫ =====

function addSoundEffects() {
  console.log("🔊 Инициализация легких звуковых эффектов...");

  // Простая функция для быстрых звуков
  function playSimpleSound(frequency, duration, type = "sine") {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime); // Тихая громкость
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
      );

      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
    
    }
  }

  // Только основные звуки
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      playSimpleSound(300, 0.1, "square"); // Короткий клик
    });
  });

  // Только для кнопок
  const buttons = document.querySelectorAll(
    '.cyber-btn, button[type="submit"]'
  );
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      playSimpleSound(400, 0.15, "square"); // Чуть выше для кнопок
    });
  });

  // Легкий звук при открытии FAQ
  const faqQuestions = document.querySelectorAll(".cyber-faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      if (!this.classList.contains("active")) {
        playSimpleSound(500, 0.2, "sine"); // Мягкий звук открытия
      }
    });
  });

  console.log("✅ Легкие звуковые эффекты активированы");
}

// Функция для проверки и валидации форм
function initFormValidation() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = this.querySelectorAll("input, textarea");
      let isValid = true;

      inputs.forEach((input) => {
        if (input.hasAttribute("required") && !input.value.trim()) {
          isValid = false;
          input.style.borderColor = "red";
          input.style.boxShadow = "0 0 10px red";
        } else {
          input.style.borderColor = "";
          input.style.boxShadow = "";
        }
      });

      if (isValid) {
        // Эффект успешной отправки формы
        this.style.borderColor = "var(--neon-blue)";
        this.style.boxShadow = "0 0 20px var(--neon-blue)";

        setTimeout(() => {
          alert("Сообщение отправлено!");
          this.reset();
          this.style.borderColor = "";
          this.style.boxShadow = "";
        }, 500);
      } else {
        // Эффект ошибки
        this.style.borderColor = "red";
        this.style.boxShadow = "0 0 20px red";

        setTimeout(() => {
          this.style.borderColor = "";
          this.style.boxShadow = "";
        }, 2000);
      }
    });
  });
}

// Анимации для киберпанк-подвала
function initCyberFooter() {
  const copyright = document.querySelector(".cyber-copyright");
  if (!copyright) return;

  // Эффект случайного мерцания
  setInterval(() => {
    if (Math.random() < 0.05) {
      copyright.style.opacity = "0.7";
      setTimeout(() => {
        copyright.style.opacity = "1";
      }, 50);
    }
  }, 500);

  // Эффект глитча при наведении
  copyright.addEventListener("mouseenter", function () {
    let glitchCount = 0;
    const glitchInterval = setInterval(() => {
      if (glitchCount < 3) {
        this.style.transform = `translateX(${Math.random() * 4 - 2}px)`;
        setTimeout(() => {
          this.style.transform = "translateX(0)";
        }, 50);
        glitchCount++;
      } else {
        clearInterval(glitchInterval);
      }
    }, 100);
  });
}

// Функция для FAQ аккордеона
function initCyberFAQ() {
  const faqQuestions = document.querySelectorAll(".cyber-faq-question");
  console.log("🔍 Найдено вопросов FAQ:", faqQuestions.length);

  if (faqQuestions.length === 0) {
    console.error("❌ Вопросы FAQ не найдены! Проверьте HTML структуру");
    return;
  }

  faqQuestions.forEach((question, index) => {
    console.log(`📝 Обрабатываем вопрос ${index + 1}:`, question.textContent);

    const answer = question.nextElementSibling;
    console.log(`📄 Ответ для вопроса ${index + 1}:`, answer);

    if (!answer || !answer.classList.contains("cyber-faq-answer")) {
      console.error(`❌ Не найден ответ для вопроса ${index + 1}`);
      return;
    }

    // Инициализация
    answer.style.maxHeight = "0";
    answer.style.overflow = "hidden";
    answer.style.transition = "max-height 0.3s ease";

    question.addEventListener("click", function () {
      console.log(`🎯 Клик по вопросу ${index + 1}`);

      const isActive = this.classList.contains("active");

      // Закрываем все
      document.querySelectorAll(".cyber-faq-question").forEach((q) => {
        q.classList.remove("active");
      });
      document.querySelectorAll(".cyber-faq-answer").forEach((a) => {
        a.style.maxHeight = "0";
      });

      // Открываем текущий
      if (!isActive) {
        this.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
        console.log(
          `✅ Открыт ответ ${index + 1}, высота: ${answer.scrollHeight}px`
        );
      } else {
        console.log(`❌ Закрыт ответ ${index + 1}`);
      }
    });
  });

  console.log("✅ FAQ система инициализирована");
}

// Функция для анимации прогресс-баров в карточках хобби
function initHobbyCards() {
  const hobbyCards = document.querySelectorAll(".cyber-hobby-card");

  hobbyCards.forEach((card) => {
    const progressFill = card.querySelector(".hobby-progress-fill");
    if (progressFill) {
      // Запуск анимации прогресса с небольшой задержкой
      setTimeout(() => {
        const progress = progressFill.getAttribute("data-progress");
        progressFill.style.width = progress + "%";
      }, 300);
    }
  });

  // Эффект при наведении на карточку
  hobbyCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.zIndex = "10";
    });

    card.addEventListener("mouseleave", function () {
      this.style.zIndex = "1";
    });
  });
}

// ===== ИНИЦИАЛИЗАЦИЯ ВСЕХ ФУНКЦИЙ =====
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Киберпанк система активирована!");

  setActiveNavLink();
  initCyberFooter();
  addFlickerEffect();
  simulateDataLoad();
  enhanceImageHover();
  addSoundEffects();
  initFormValidation();
  initCyberFAQ();
  initHobbyCards();
  addSoundEffects();

  // Применяем эффект печатной машинки к главному заголовку
  const mainTitle = document.querySelector("h1");
  if (mainTitle) {
    const originalText = mainTitle.textContent;
    typewriterEffect(mainTitle, originalText, 150);
  }
});
