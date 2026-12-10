// Меню телеф
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
    menuButton.addEventListener('click', function () {
        const menuIsOpen = navigation.classList.toggle('open');
        menuButton.classList.toggle('active', menuIsOpen);
        menuButton.setAttribute('aria-expanded', menuIsOpen);
    });

    navigation.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navigation.classList.remove('open');
            menuButton.classList.remove('active');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

// Показываем блоки при появ. на экр.
const pageBlocks = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const appearance = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    pageBlocks.forEach(function (block) {
        appearance.observe(block);
    });
} else {
    // Для старых браузеров.
    pageBlocks.forEach(function (block) {
        block.classList.add('visible');
    });
}

// Счётчики цифр.
const numbers = document.querySelectorAll('[data-count]');

function animateNumber(element) {
    const finalNumber = Number(element.dataset.count);
    const animationTime = 1200;
    const startedAt = performance.now();

    function changeNumber(currentTime) {
        const passed = Math.min((currentTime - startedAt) / animationTime, 1);
        const progress = 1 - (1 - passed) * (1 - passed);
        element.textContent = Math.round(finalNumber * progress) + '+';

        if (passed < 1) {
            requestAnimationFrame(changeNumber);
        }
    }

    requestAnimationFrame(changeNumber);
}

if ('IntersectionObserver' in window) {
    const numberObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    numbers.forEach(function (number) {
        numberObserver.observe(number);
    });
} else {
    numbers.forEach(function (number) {
        number.textContent = number.dataset.count + '+';
    });
}

// демонстр. без сервера.
const contactForm = document.querySelector('#contactForm');
const formMessage = document.querySelector('#formMessage');

if (contactForm && formMessage) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const visitorName = contactForm.elements.name.value.trim();
        formMessage.textContent = 'Спасибо, ' + visitorName + '! Ваша заявка заполнена.';
        contactForm.reset();
    });
}
