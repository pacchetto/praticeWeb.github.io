document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burgerMenu');
    const headerNav = document.getElementById('headerNav');
    const openIcon = document.getElementById('openIcon');
    const closeIcon = document.getElementById('closeIcon');
    const btnX = document.getElementById('btnX');
    const accordions = document.querySelectorAll('.footer-accordion .accordion-toggle');
    
    burgerMenu.addEventListener('click', function() {
        headerNav.classList.toggle('header-nav_open');
        openIcon.classList.toggle('d-none');
        closeIcon.classList.toggle('d-none');
    });
    
    btnX.addEventListener('click', function() {
        const discountPropose = document.getElementById('discountPropose');
        if (discountPropose) {
            discountPropose.style.display = 'none';
            document.querySelector('.hero-section').style.height = 'calc(100vh - 60px)';
        }
    });

        if (document.querySelector('.countdown-timer')) {
        var timer = new easytimer.Timer();

        // Функція, що оновлює цифри на екрані
        function updateTimerDisplay() {
            let time = timer.getTimeValues();
            // Функція padStart(2, '0') додає "0" на початку, якщо число < 10 (напр., 9 -> 09)
            document.getElementById('days').textContent = String(time.days).padStart(2, '0');
            document.getElementById('hours').textContent = String(time.hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(time.minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(time.seconds).padStart(2, '0');
        }

        // Ця подія спрацьовує кожну секунду
        timer.addEventListener('secondsUpdated', updateTimerDisplay);

        // Ця подія спрацьовує, коли таймер доходить до нуля
        timer.addEventListener('targetAchieved', function () {
            // Можна щось зробити, коли час вийшов, наприклад, сховати таймер
            console.log("Timer finished!");
        });

        // Запускаємо таймер зі зворотним відліком
        timer.start({
            countdown: true,
            // Вкажіть тут потрібний час для відліку
            startValues: {
                days: 2,
                hours: 12,
                minutes: 45
            }
        });
        
        // Одразу оновлюємо вигляд таймера, не чекаючи першої секунди
        updateTimerDisplay();
    }

    accordions.forEach(accordion => {
        accordion.addEventListener('click', () => {
            const parent = accordion.parentElement;
            const content = parent.querySelector('.accordion-content');

            parent.classList.toggle('active');

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});