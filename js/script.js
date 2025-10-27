// ===== КИБЕРПАНК СКРИПТЫ =====

// === НАВИГАЦИЯ ===
// Подсвечивает активную страницу в меню навигации
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("nav a");

  // Сбрасываем все активные состояния
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  // Находим и подсвечиваем текущую страницу
  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === currentPage) {
      link.classList.add("active");
    }
  });

  // Особый случай для главной страницы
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

// === ВИЗУАЛЬНЫЕ ЭФФЕКТЫ ===
// Создает эффект мерцания для неоновых элементов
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

// Эффект печатной машинки для заголовков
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

// Анимация плавного появления секций при загрузке
function simulateDataLoad() {
  const sections = document.querySelectorAll("section");

  sections.forEach((section, index) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";

    // Поочередная загрузка с задержкой
    setTimeout(() => {
      section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }, index * 200);
  });
}

// Улучшает hover-эффекты для изображений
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

// === ЗВУКОВЫЕ ЭФФЕКТЫ ===
// Добавляет легкие звуки при взаимодействии
function addSoundEffects() {
  // Генератор простых звуков через Web Audio API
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

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
      );

      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      // Игнорируем ошибки если звуки не поддерживаются
    }
  }

  // Звук при клике по навигации
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      playSimpleSound(300, 0.1, "square");
    });
  });

  // Звук при клике по кнопкам
  const buttons = document.querySelectorAll(
    '.cyber-btn, button[type="submit"]'
  );
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      playSimpleSound(400, 0.15, "square");
    });
  });

  // Звук при открытии FAQ
  const faqQuestions = document.querySelectorAll(".cyber-faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      if (!this.classList.contains("active")) {
        playSimpleSound(500, 0.2, "sine");
      }
    });
  });
}

// === ФОРМЫ ===
// Валидация и обработка форм
function initFormValidation() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = this.querySelectorAll("input, textarea");
      let isValid = true;

      // Проверяем обязательные поля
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

      // Визуальный фидбек при успешной/неуспешной отправке
      if (isValid) {
        this.style.borderColor = "var(--neon-blue)";
        this.style.boxShadow = "0 0 20px var(--neon-blue)";

        setTimeout(() => {
          alert("Сообщение отправлено!");
          this.reset();
          this.style.borderColor = "";
          this.style.boxShadow = "";
        }, 500);
      } else {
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

// === КОМПОНЕНТЫ ===
// Анимации для киберпанк-подвала
function initCyberFooter() {
  const copyright = document.querySelector(".cyber-copyright");
  if (!copyright) return;

  // Случайное мерцание текста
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

// Аккордеон для FAQ разделов
function initCyberFAQ() {
  const faqQuestions = document.querySelectorAll(".cyber-faq-question");

  faqQuestions.forEach((question) => {
    const answer = question.nextElementSibling;

    // Инициализация скрытого состояния
    if (answer && answer.classList.contains("cyber-faq-answer")) {
      answer.style.maxHeight = "0";
      answer.style.overflow = "hidden";
    }

    // Обработчик клика для открытия/закрытия
    question.addEventListener("click", function () {
      const isActive = this.classList.contains("active");

      // Закрываем все открытые вопросы
      document.querySelectorAll(".cyber-faq-question").forEach((q) => {
        q.classList.remove("active");
      });
      document.querySelectorAll(".cyber-faq-answer").forEach((a) => {
        a.style.maxHeight = "0";
      });

      // Открываем текущий вопрос если он был закрыт
      if (!isActive && answer) {
        this.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

// Анимация прогресс-баров в карточках хобби
function initHobbyCards() {
  const hobbyCards = document.querySelectorAll(".cyber-hobby-card");

  // Анимируем прогресс-бары
  hobbyCards.forEach((card) => {
    const progressFill = card.querySelector(".hobby-progress-fill");
    if (progressFill) {
      setTimeout(() => {
        const progress = progressFill.getAttribute("data-progress");
        progressFill.style.width = progress + "%";
      }, 300);
    }
  });

  // Эффекты при наведении на карточки
  hobbyCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.zIndex = "10";
    });

    card.addEventListener("mouseleave", function () {
      this.style.zIndex = "1";
    });
  });
}

// Анимация появления цитат
function initCyberQuotes() {
  const quotes = document.querySelectorAll(".cyber-quote");

  // Поочередное появление цитат с задержкой
  quotes.forEach((quote, index) => {
    quote.style.opacity = "0";
    quote.style.transform = "translateX(-20px)";

    setTimeout(() => {
      quote.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      quote.style.opacity = "1";
      quote.style.transform = "translateX(0)";
    }, index * 100);
  });
}
// === КИБЕРПАНК АНИМАЦИИ ДЛЯ HERO СЕКЦИИ ===

// Главная функция инициализации всех анимаций
function initCyberAnimation() {
  // Находим контейнеры для анимаций
  const dataStream = document.getElementById("dataStream");
  const matrixRain = document.getElementById("matrixRain");

  // Проверяем, что элементы существуют
  if (!dataStream || !matrixRain) return;

  // Очищаем контейнеры перед созданием новых элементов
  dataStream.innerHTML = "";
  matrixRain.innerHTML = "";

  // Создаем падающие бинарные данные
  function createDataStream() {
    const binaryStrings = ["0101", "1010", "1110", "0001", "1100", "0011"];

    // Создаем 25 элементов с бинарными числами
    for (let i = 0; i < 25; i++) {
      const dataBit = document.createElement("div");
      dataBit.className = "data-bit";
      dataBit.textContent =
        binaryStrings[Math.floor(Math.random() * binaryStrings.length)];
      dataBit.style.left = Math.random() * 100 + "%";
      dataBit.style.animationDelay = Math.random() * 15 + "s";
      dataBit.style.animationDuration = 8 + Math.random() * 12 + "s";
      dataBit.style.fontSize = 10 + Math.random() * 8 + "px";
      dataBit.style.opacity = "0.7";

      dataStream.appendChild(dataBit);
    }
  }

  // Создаем матричный дождь из символов
  function createMatrixRain() {
    const matrixChars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@!%^&*()";

    // Создаем 40 падающих символов
    for (let i = 0; i < 40; i++) {
      const codeChar = document.createElement("div");
      codeChar.className = "code-char";
      codeChar.textContent = matrixChars.charAt(
        Math.floor(Math.random() * matrixChars.length)
      );
      codeChar.style.left = Math.random() * 100 + "%";
      codeChar.style.animationDelay = Math.random() * 5 + "s";
      codeChar.style.animationDuration = 1.5 + Math.random() * 3 + "s";
      codeChar.style.fontSize = 14 + Math.random() * 10 + "px";

      // Случайный цвет для символа
      codeChar.style.color =
        Math.random() > 0.7
          ? "var(--neon-pink)"
          : Math.random() > 0.5
          ? "var(--neon-purple)"
          : "var(--neon-blue)";

      matrixRain.appendChild(codeChar);
    }
  }

  // Добавляем анимацию при наведении на карточку
  const card3D = document.querySelector(".card-3d");
  if (card3D) {
    card3D.addEventListener("mouseenter", () => {
      card3D.style.transform = "translateY(-10px) scale(1.02)";
      card3D.style.boxShadow = "0 20px 50px rgba(255, 0, 255, 0.4)";
      card3D.style.borderColor = "var(--neon-pink)";
    });

    card3D.addEventListener("mouseleave", () => {
      card3D.style.transform = "translateY(0) scale(1)";
      card3D.style.boxShadow = "0 10px 30px rgba(10, 255, 252, 0.2)";
      card3D.style.borderColor = "var(--neon-blue)";
    });
  }

  // Добавляем анимацию при наведении на элементы статистики
  const statItems = document.querySelectorAll(".stat-3d");
  statItems.forEach((stat) => {
    stat.addEventListener("mouseenter", () => {
      stat.style.transform = "translateY(-5px) scale(1.05)";
      stat.style.borderColor = "var(--neon-pink)";
      stat.style.boxShadow = "0 10px 25px rgba(255, 0, 255, 0.3)";
    });

    stat.addEventListener("mouseleave", () => {
      stat.style.transform = "translateY(0) scale(1)";
      stat.style.borderColor = "rgba(10, 255, 252, 0.2)";
      stat.style.boxShadow = "none";
    });
  });

  // Запускаем создание анимаций
  createDataStream();
  createMatrixRain();

  // Обновляем символы в матричном дожде каждые 200ms для живого эффекта
  setInterval(() => {
    const chars = matrixRain.querySelectorAll(".code-char");
    const matrixChars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@!%^&*()";

    chars.forEach((char) => {
      // С вероятностью 40% меняем символ
      if (Math.random() > 0.6) {
        char.textContent = matrixChars.charAt(
          Math.floor(Math.random() * matrixChars.length)
        );
        char.style.color =
          Math.random() > 0.7
            ? "var(--neon-pink)"
            : Math.random() > 0.5
            ? "var(--neon-purple)"
            : "var(--neon-blue)";
      }
    });
  }, 200);
}

// Запускаем анимации когда страница полностью загружена
document.addEventListener("DOMContentLoaded", initCyberAnimation);

// Резервный запуск через 1 секунду на случай если DOMContentLoaded уже прошел
setTimeout(initCyberAnimation, 1000);

// ===== ГЛАВНАЯ ФУНКЦИЯ ИНИЦИАЛИЗАЦИИ =====
// Запускает все скрипты после полной загрузки DOM
document.addEventListener("DOMContentLoaded", function () {
  // Инициализация навигации
  setActiveNavLink();

  // Инициализация компонентов
  initCyberFooter();
  initCyberFAQ();
  initHobbyCards();
  initCyberQuotes();

  // Включение визуальных эффектов
  addFlickerEffect();
  simulateDataLoad();
  enhanceImageHover();
  initCyberAnimation();

  // Включение звуков и форм
  addSoundEffects();
  initFormValidation();

  // Эффект печатной машинки для главного заголовка
  const mainTitle = document.querySelector("h1");
  if (mainTitle) {
    const originalText = mainTitle.textContent;
    typewriterEffect(mainTitle, originalText, 150);
  }
});
