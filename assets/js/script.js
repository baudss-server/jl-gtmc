document.addEventListener("DOMContentLoaded", () => {
    // ===== ON-LOAD ANIMATION TRIGGER =====
    document.body.classList.add('loaded');

    // ===== HAMBURGER MENU LOGIC =====
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // ===== SCROLL ANIMATION LOGIC =====
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // ===== CAROUSEL DATA AND LOGIC =====
    const productImages = [
        { "url": "https://via.placeholder.com/200x200.png?text=Product+1", "alt": "Product 1" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+2", "alt": "Product 2" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+3", "alt": "Product 3" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+4", "alt": "Product 4" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+5", "alt": "Product 5" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+6", "alt": "Product 6" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+7", "alt": "Product 7" },
        { "url": "https://via.placeholder.com/200x200.png?text=Product+8", "alt": "Product 8" }
    ];

    const partnershipLogos = [
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+1", "alt": "Partner 1" },
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+2", "alt": "Partner 2" },
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+3", "alt": "Partner 3" },
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+4", "alt": "Partner 4" },
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+5", "alt": "Partner 5" },
        { "url": "https://via.placeholder.com/150x80.png?text=Partner+6", "alt": "Partner 6" }
    ];

    function populateCarousel(carouselElement, data) {
        if (!carouselElement) return;
        
        // Populate and duplicate for infinite scroll effect
        data.forEach(item => {
            const div = document.createElement('div');
            div.className = 'carousel-item';
            div.innerHTML = `<img src="${item.url}" alt="${item.alt}">`;
            carouselElement.appendChild(div);
        });

        data.forEach(item => {
            const div = document.createElement('div');
            div.className = 'carousel-item';
            div.innerHTML = `<img src="${item.url}" alt="${item.alt}">`;
            carouselElement.appendChild(div);
        });
    }

    // Call the functions to populate the sections
    const productCarousel = document.getElementById('product-carousel');
    populateCarousel(productCarousel, productImages);

    const partnershipsCarousel = document.getElementById('partnerships-carousel');
    populateCarousel(partnershipsCarousel, partnershipLogos);

    // ===== FAQs ACCORDION LOGIC =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ===== FOOTER ANIMATION LOGIC =====
    const footer = document.querySelector('footer');
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                footer.classList.add('anim-slide-up');
                footerObserver.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.1
    });

    if (footer) {
        footerObserver.observe(footer);
    }
});