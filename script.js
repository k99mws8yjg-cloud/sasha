// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Визуальные уведомления
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    if (container.children.length >= 3) {
        container.firstElementChild.remove();
    }

    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = "🔔 " + message;

    toast.addEventListener('click', () => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    });

    container.appendChild(toast);
    
    const srStatus = document.getElementById('sr-status');
    if (srStatus) srStatus.innerText = message;

    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Безопасное добавление событий (чтобы сайт не ломался, если кнопки нет)
function addSafeListener(id, event, callback) {
    const element = document.getElementById(id);
    if (element) {
        element.addEventListener(event, callback);
    }
}

// Кнопка "Связаться со мной"
addSafeListener('contact-btn', 'click', () => {
    showToast("Мои контакты: Email: aleksandrapun@gmail.com, Телефон: +7 (999) 123-45-67");
});

// Кнопка "Наверх"
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        backToTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- ДОСТУПНОСТЬ ---


// 1. Контрастность
addSafeListener('btn-contrast', 'click', () => {
    document.body.classList.toggle('high-contrast');
    if (document.body.classList.contains('high-contrast')) {
        showToast("Черно-белый режим включен");
    } else {
        showToast("Черно-белый режим выключен");
    }
});

// 2. Озвучка
let isSpeaking = false;
addSafeListener('btn-speech', 'click', () => {
    const speechBtn = document.getElementById('btn-speech');
    
    if (isSpeaking) {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        if(speechBtn) speechBtn.style.backgroundColor = ""; 
        showToast("Озвучка остановлена");
        return;
    }
    
    // Берем текст из блока "Обо мне". Если его нет, читаем заголовок.
    const aboutText = document.querySelector('#about .about-text');
    const textToRead = aboutText ? aboutText.innerText : "Добро пожаловать на сайт!";
    
    const utterance = new SpeechSynthesisUtterance("Привет! Вы на сайте-портфолио. Обо мне: " + textToRead);
    utterance.lang = 'ru-RU';
    
    utterance.onend = () => {
        isSpeaking = false;
        if(speechBtn) speechBtn.style.backgroundColor = "";
    };
    
    window.speechSynthesis.speak(utterance);
    isSpeaking = true;
    if(speechBtn) speechBtn.style.backgroundColor = "#ffd93d";
    showToast("Началось чтение текста...");
});
// Режим Лупы (Увеличение сайта)
document.getElementById('btn-zoom').addEventListener('click', () => {
    document.body.classList.toggle('zoom-active');
    
    // Показываем уведомление, чтобы было понятно, что произошло
    if (document.body.classList.contains('zoom-active')) {
        showToast("Лупа включена (сайт увеличен)");
    } else {
        showToast("Лупа выключена");
    }
}); 