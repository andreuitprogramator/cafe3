// ============================================
// Cafenea cu Poezie - Main JavaScript
// ============================================

(function() {
    'use strict';

    // ============================================
    // Reveal on Scroll (IntersectionObserver)
    // ============================================
    function initReveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        if (!reveals.length) return;
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        reveals.forEach(el => observer.observe(el));
    }

    // ============================================
    // Carousel pentru Recomandări
    // ============================================
    const recomandari = [
        {
            name: 'Espresso',
            image: 'assets/img/espresso.jpg',
            price: '12 RON',
            description: 'Cafea concentrată, servită într-o ceașcă mică. Aromă intensă și cremă bogată.',
            ingredients: 'Cafea arabica 100%, apă'
        },
        {
            name: 'Cappuccino',
            image: 'assets/img/cappuccino.jpg',
            price: '16 RON',
            description: 'Espresso cu lapte spumat și cremă de lapte. Echilibrul perfect între cafea și lapte.',
            ingredients: 'Espresso, lapte integral, spumă de lapte'
        },
        {
            name: 'Flat White',
            image: 'assets/img/flat-white.jpg',
            price: '18 RON',
            description: 'Espresso dublu cu lapte micro-spumat pentru o textură cremoasă și arome intense.',
            ingredients: 'Espresso dublu, lapte micro-spumat'
        },
        {
            name: 'Cold Brew',
            image: 'assets/img/cold-brew.jpg',
            price: '18 RON',
            description: 'Cafea preparată la rece, macerată timp de 12-24 de ore. Aromă netedă și fără aciditate.',
            ingredients: 'Cafea arabica, apă rece, macerat 24h'
        },
        {
            name: 'V60 Pour Over',
            image: 'assets/img/v60.jpg',
            price: '20 RON',
            description: 'Cafea preparată manual prin metoda pour over, evidențiind aromele subtile ale boabelor.',
            ingredients: 'Cafea de specialitate, apă filtrată, preparare manuală'
        },
        {
            name: 'Croissant',
            image: 'assets/img/croissant.jpg',
            price: '8 RON',
            description: 'Croissant proaspăt, cu unt, servit cald. Disponibil și cu ciocolată.',
            ingredients: 'Făină, unt, ouă, drojdie'
        },
        {
            name: 'Prăjitură de casă',
            image: 'assets/img/prajitura.jpg',
            price: '12 RON',
            description: 'Prăjituri proaspăt preparate zilnic, cu ingrediente de calitate.',
            ingredients: 'Ingrediente naturale, fără conservanți'
        },
        {
            name: 'Iced Latte',
            image: 'assets/img/iced-latte.jpg',
            price: '20 RON',
            description: 'Espresso cu lapte rece și gheață. Perfect pentru zilele calde.',
            ingredients: 'Espresso, lapte rece, gheață'
        }
    ];

    function initCarousel() {
        const carousel = document.getElementById('carousel');
        if (!carousel) return;

        // Create carousel items
        recomandari.forEach((item, index) => {
            const carouselItem = document.createElement('div');
            carouselItem.className = 'carousel-item';
            carouselItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" loading="lazy" width="400" height="200">
                <div class="carousel-item-content">
                    <h3>${item.name}</h3>
                    <div class="price">${item.price}</div>
                    <button class="btn-detalii" data-index="${index}">Detalii</button>
                </div>
            `;
            carousel.appendChild(carouselItem);
        });

        // Carousel navigation
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        const itemWidth = carousel.querySelector('.carousel-item').offsetWidth + 32; // gap included

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                carousel.scrollBy({ left: -itemWidth, behavior: 'smooth' });
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                carousel.scrollBy({ left: itemWidth, behavior: 'smooth' });
            });
        }

        // Update button states
        const updateButtons = () => {
            if (prevBtn) prevBtn.disabled = carousel.scrollLeft <= 0;
            if (nextBtn) nextBtn.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10;
        };

        carousel.addEventListener('scroll', updateButtons);
        updateButtons();

        // Detail buttons
        carousel.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-detalii')) {
                const index = parseInt(e.target.dataset.index);
                openProductModal(recomandari[index]);
            }
        });
    }

    // ============================================
    // Modal pentru detalii produs
    // ============================================
    function openProductModal(product) {
        const modal = document.getElementById('productModal');
        const modalBody = document.getElementById('modalBody');
        
        if (!modal || !modalBody) return;

        modalBody.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy" width="600" height="300">
            <h3 id="modalTitle">${product.name}</h3>
            <div class="price">${product.price}</div>
            <p>${product.description}</p>
            ${product.ingredients ? `<p><strong>Ingrediente:</strong> ${product.ingredients}</p>` : ''}
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus trap
        trapFocus(modal);
        
        // Focus on close button
        const closeBtn = document.getElementById('modalClose');
        if (closeBtn) closeBtn.focus();
    }

    function closeProductModal() {
        const modal = document.getElementById('productModal');
        if (!modal) return;
        
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Focus trap for modal
    function trapFocus(container) {
        const focusableElements = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        container.addEventListener('keydown', function(e) {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        });
    }

    // Modal event listeners
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closeProductModal);
    }

    const productModal = document.getElementById('productModal');
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && productModal.classList.contains('active')) {
                closeProductModal();
            }
        });
    }

    // ============================================
    // Poezia zilei
    // ============================================
    const poezii = [
        {
            text: 'În ceașca de cafea\nSe reflectă dimineața\nȘi fiecare gură\nE o întâlnire cu timpul\nCare trece încet\nPrin aroma caldă\nA momentului prezent.',
            author: 'Anonim'
        },
        {
            text: 'Cafeaua fierbe\nÎn ceainicul de aramă\nȘi eu aștept\nSă se umple ceașca\nCu liniștea zilei\nCare abia începe.',
            author: 'Anonim'
        },
        {
            text: 'În colțul cafenelei\nLumina joacă pe pereți\nȘi eu citesc versuri\nÎn timp ce cafeaua\nÎmi încălzește mâinile\nȘi gândurile zboară.',
            author: 'Anonim'
        },
        {
            text: 'Fiecare boabă\nPăstrează o poveste\nDe soare și ploaie\nDe pământ și rădăcini\nȘi când se transformă\nÎn băutură caldă\nNe aduce aminte\nDe frumusețea simplă.',
            author: 'Anonim'
        },
        {
            text: 'În ceașca mea\nSe reflectă cerul\nȘi norii trec\nPrin spuma de lapte\nÎn timp ce eu\nÎmi găsesc pacea\nÎn acest moment\nDe liniște perfectă.',
            author: 'Anonim'
        },
        {
            text: 'Cafeaua e gata\nȘi eu o savurez\nÎncet, cu respect\nPentru fiecare picătură\nCare a călătorit\nAtât de departe\nPentru a ajunge\nÎn ceașca mea.',
            author: 'Anonim'
        },
        {
            text: 'În cafenea\nLumea se oprește\nPentru un moment\nȘi toți ne bucurăm\nDe simpla plăcere\nA unei cafele bune\nȘi a unei conversații\nFără grabă.',
            author: 'Anonim'
        },
        {
            text: 'Aroma de cafea\nUmple aerul\nCu promisiuni\nDe zile bune\nȘi momente frumoase\nCare așteaptă\nSă fie trăite.',
            author: 'Anonim'
        },
        {
            text: 'În fiecare ceașcă\nSe ascunde o poveste\nDe pasiune și muncă\nDe dragoste pentru\nArta cafelei\nCare transformă\nFiecare dimineață\nÎntr-o sărbătoare.',
            author: 'Anonim'
        },
        {
            text: 'Cafeaua se răcește\nDar momentul rămâne\nCald în amintire\nCa o poezie\nScrisă pe pereții\nCafenelei\nUnde timpul\nSe oprește să zboare.',
            author: 'Anonim'
        },
        {
            text: 'În colțul meu\nCu o carte și cafea\nGăsesc liniștea\nCare mă înconjoară\nCa o pătură caldă\nÎn dimineața de iarnă\nCând totul e perfect\nÎn simplitatea lui.',
            author: 'Anonim'
        },
        {
            text: 'Fiecare sorbitură\nE o călătorie\nPrin arome și sentimente\nCare mă duc\nÎntr-un loc\nUnde timpul\nNu mai contează\nȘi doar momentul\nExistă.',
            author: 'Anonim'
        },
        {
            text: 'Cafeaua e gata\nȘi eu o aștept\nSă se răcească puțin\nCa să pot\nSă o savurez\nÎncet, cu respect\nPentru fiecare\nBoabă transformată\nÎn artă lichidă.',
            author: 'Anonim'
        },
        {
            text: 'În ceașca mea\nSe reflectă viața\nSimplă și frumoasă\nA momentului prezent\nCând totul e perfect\nÎn simplitatea\nUnei cafele bune\nȘi a unei dimineți\nLiniștite.',
            author: 'Anonim'
        },
        {
            text: 'Cafeaua fierbe\nȘi eu aștept\nSă se umple ceașca\nCu promisiuni\nDe zile bune\nȘi momente frumoase\nCare așteaptă\nSă fie trăite\nCu pasiune și dragoste.',
            author: 'Anonim'
        }
    ];

    function getPoemOfTheDay() {
        const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd
        const stored = localStorage.getItem('poezia-zilei');
        
        if (stored) {
            const data = JSON.parse(stored);
            if (data.date === today) {
                return data.poemIndex;
            }
        }
        
        // Seed based on date
        const seed = today.split('-').join('');
        const index = parseInt(seed) % poezii.length;
        
        localStorage.setItem('poezia-zilei', JSON.stringify({
            date: today,
            poemIndex: index
        }));
        
        return index;
    }

    function initPoeziaZilei() {
        const textEl = document.getElementById('poeziaText');
        const authorEl = document.getElementById('poeziaAuthor');
        const btn = document.getElementById('poeziaBtn');
        
        if (!textEl || !authorEl) return;

        let currentIndex = getPoemOfTheDay();
        
        function displayPoem(index) {
            const poem = poezii[index];
            textEl.textContent = poem.text;
            authorEl.textContent = `— ${poem.author}`;
        }

        displayPoem(currentIndex);

        if (btn) {
            btn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % poezii.length;
                displayPoem(currentIndex);
            });
        }
    }

    // ============================================
    // Galerie Lightbox
    // ============================================
    const galerieImages = [
        { src: 'assets/img/galerie-1.jpg', alt: 'Interior cafenea' },
        { src: 'assets/img/galerie-2.jpg', alt: 'Cafea de specialitate' },
        { src: 'assets/img/galerie-3.jpg', alt: 'Eveniment cultural' },
        { src: 'assets/img/galerie-4.jpg', alt: 'Atmosferă liniștită' },
        { src: 'assets/img/galerie-5.jpg', alt: 'Preparare cafea' },
        { src: 'assets/img/galerie-6.jpg', alt: 'Spațiu de lectură' },
        { src: 'assets/img/galerie-7.jpg', alt: 'Patiserie' },
        { src: 'assets/img/galerie-8.jpg', alt: 'Eveniment poezie' },
        { src: 'assets/img/galerie-9.jpg', alt: 'Cafenea seara' }
    ];

    function initGalerie() {
        const galerieGrid = document.getElementById('galerieGrid');
        if (!galerieGrid) return;

        galerieImages.forEach((img, index) => {
            const item = document.createElement('div');
            item.className = 'galerie-item';
            item.innerHTML = `<img src="${img.src}" alt="${img.alt}" loading="lazy" width="400" height="400">`;
            item.addEventListener('click', () => openLightbox(index));
            galerieGrid.appendChild(item);
        });
    }

    function openLightbox(index) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        
        if (!lightbox || !lightboxImage) return;

        lightbox.dataset.currentIndex = index;
        lightboxImage.src = galerieImages[index].src;
        lightboxImage.alt = galerieImages[index].alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        const closeBtn = document.getElementById('lightboxClose');
        if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        if (!lightbox) return;
        
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        const lightbox = document.getElementById('lightbox');
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        let currentIndex = parseInt(lightbox.dataset.currentIndex || 0);
        
        if (direction === 'next') {
            currentIndex = (currentIndex + 1) % galerieImages.length;
        } else {
            currentIndex = (currentIndex - 1 + galerieImages.length) % galerieImages.length;
        }
        
        openLightbox(currentIndex);
    }

    // Lightbox event listeners
    const lightboxClose = document.getElementById('lightboxClose');
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    const lightboxPrev = document.getElementById('lightboxPrev');
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    }

    const lightboxNext = document.getElementById('lightboxNext');
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    }

    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox('prev');
            } else if (e.key === 'ArrowRight') {
                navigateLightbox('next');
            }
        });
    }

    // ============================================
    // Smooth scroll pentru anchor links
    // ============================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ============================================
    // Initialize everything
    // ============================================
    function init() {
        initReveal();
        initCarousel();
        initPoeziaZilei();
        initGalerie();
        initSmoothScroll();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
