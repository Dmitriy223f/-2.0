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
// === 3D АНИМАЦИИ ДЛЯ HERO СЕКЦИИ ===
function init3DHero() {
  const cube3D = document.querySelector(".cube-3d");
  const card3D = document.querySelector(".card-3d");

  let mouseX = 0;
  let mouseY = 0;
  let autoRotationX = 0;
  let autoRotationY = 0;
  let isInteracting = false;

  // Автоматическое вращение
  function autoRotate() {
    if (!isInteracting) {
      autoRotationX += 0.2;
      autoRotationY += 0.1;
    }

    // Плавное смешивание автоматического и ручного вращения
    const targetX = isInteracting ? mouseX * 30 : autoRotationX;
    const targetY = isInteracting ? mouseY * 30 : autoRotationY;

    cube3D.style.transform = `translate(-50%, -50%) rotateX(${targetY}deg) rotateY(${targetX}deg)`;

    requestAnimationFrame(autoRotate);
  }

  // Интерактивное вращение 3D куба
  if (cube3D) {
    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
      mouseY = e.clientY / window.innerHeight - 0.5;
      isInteracting = true;

      // Сбрасываем таймер при взаимодействии
      clearTimeout(interactionTimeout);
      interactionTimeout = setTimeout(() => {
        isInteracting = false;
      }, 1000);
    });

    let interactionTimeout;

    // Запускаем автоматическое вращение
    autoRotate();
  }

  // 3D эффект для карточки
  if (card3D) {
    card3D.addEventListener("mousemove", (e) => {
      const rect = card3D.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = (x - centerX) / 25;
      const rotateX = (centerY - y) / 25;

      card3D.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(20px)`;
    });

    card3D.addEventListener("mouseleave", () => {
      card3D.style.transform = "rotateY(0) rotateX(0) translateZ(0)";
    });
  }
}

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
  init3DHero();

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
