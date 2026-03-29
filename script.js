// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 2000);
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
    updateActiveNav();
});

// Mobile nav overlay
const navOverlay = document.createElement('div');
navOverlay.className = 'nav-overlay';
navOverlay.onclick = () => toggleMenu();
document.body.appendChild(navOverlay);
const navStyle = document.createElement('style');
navStyle.textContent = '.nav-overlay{position:fixed;inset:0;background:rgba(45,27,14,0.5);z-index:998;opacity:0;visibility:hidden;transition:.3s ease;backdrop-filter:blur(4px)}.nav-overlay.open{opacity:1;visibility:visible}';
document.head.appendChild(navStyle);

function toggleMenu() {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navOverlay.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navOverlay.classList.remove('open');
        document.body.style.overflow = '';
    });
});

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === current);
    });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.querySelector('.stat-number')) {
                entry.target.querySelectorAll('.stat-number').forEach(animateCounter);
            }
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = 'true';
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    
    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = target >= 1000 ? (current / 1000).toFixed(current < target ? 0 : 0) + (target >= 1000 ? 'K' : '') : current;
        if (target >= 1000) {
            el.textContent = Math.floor(eased * target / 1000) + 'K';
        } else {
            el.textContent = current;
        }
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ===== HERO PARTICLES =====
function createParticles() {
    const container = document.getElementById('hero-particles');
    if (!container) return;
    const emojis = ['✨', '🍰', '🧁', '🍪', '🥐', '✨', '⭐'];
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.cssText = `
            position: absolute;
            font-size: ${12 + Math.random() * 16}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${0.15 + Math.random() * 0.25};
            animation: floatParticle ${6 + Math.random() * 8}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(particle);
    }
    const style = document.createElement('style');
    style.textContent = `@keyframes floatParticle { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-30px) rotate(10deg)} }`;
    document.head.appendChild(style);
}
createParticles();

// ===== MENU FILTER =====
function filterMenu(category, btn) {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    
    const cards = document.querySelectorAll('.menu-card');
    cards.forEach((card, i) => {
        const show = category === 'all' || card.dataset.category === category;
        card.style.transition = 'opacity 0.3s, transform 0.3s';
        
        if (show) {
            card.classList.remove('hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, i * 50);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => card.classList.add('hidden'), 300);
        }
    });
}

// ===== CART =====
let cart = [];

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
    document.getElementById('cart-overlay').classList.toggle('open');
    document.body.style.overflow = document.getElementById('cart-sidebar').classList.contains('open') ? 'hidden' : '';
}

function addToCart(name, price, img) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, img, qty: 1 });
    }
    updateCart();
    showToast(name);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const itemsEl = document.getElementById('cart-items');
    const footerEl = document.getElementById('cart-footer');
    const totalEl = document.getElementById('cart-total-price');
    const countEls = [document.getElementById('cart-count'), document.getElementById('nav-cart-count')];
    
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countEls.forEach(el => el.textContent = totalItems);
    
    if (cart.length === 0) {
        itemsEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-basket"></i><p>Your bag is empty</p><span>Add something delicious!</span></div>`;
        footerEl.style.display = 'none';
        return;
    }
    
    footerEl.style.display = 'block';
    let total = 0;
    itemsEl.innerHTML = cart.map((item, i) => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"></div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn" onclick="updateQty(${i}, -1)"><i class="fas fa-minus"></i></button>
                    <span class="cart-qty">${item.qty}</span>
                    <button class="cart-qty-btn" onclick="updateQty(${i}, 1)"><i class="fas fa-plus"></i></button>
                    <button class="cart-item-remove" onclick="removeFromCart(${i})"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        `;
    }).join('');
    
    totalEl.textContent = '₹' + total.toLocaleString();
}

function checkout() {
    if (cart.length === 0) return;
    let msg = 'Hi Bakewell! 🍰 I would like to order:\n\n';
    let total = 0;
    cart.forEach(item => {
        msg += `• ${item.name} x${item.qty} — ₹${(item.price * item.qty).toLocaleString()}\n`;
        total += item.price * item.qty;
    });
    msg += `\n*Total: ₹${total.toLocaleString()}*\n\nPlease confirm availability. Thank you!`;
    window.open('https://wa.me/919521176400?text=' + encodeURIComponent(msg), '_blank');
}

function showToast(name) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = name;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== GALLERY LIGHTBOX =====
let lightboxImages = [];
let lightboxIndex = 0;

function openLightbox(el) {
    const allItems = document.querySelectorAll('.gallery-item');
    lightboxImages = Array.from(allItems).map(item => ({
        src: item.querySelector('img').src,
        alt: item.querySelector('span')?.textContent || ''
    }));
    lightboxIndex = Array.from(allItems).indexOf(el);
    
    const lightbox = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = lightboxImages[lightboxIndex].src;
    document.getElementById('lightbox-caption').textContent = lightboxImages[lightboxIndex].alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

function lightboxNav(dir) {
    lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
    const img = document.getElementById('lightbox-img');
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = lightboxImages[lightboxIndex].src;
        document.getElementById('lightbox-caption').textContent = lightboxImages[lightboxIndex].alt;
        img.style.opacity = '1';
    }, 200);
}

document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
});

// ===== TESTIMONIALS SLIDER =====
let testimonialIndex = 0;
const track = document.getElementById('testimonials-track');
const dotsContainer = document.getElementById('testimonial-dots');
let totalSlides = 0;
let visibleSlides = 3;

function initTestimonials() {
    const cards = track.querySelectorAll('.testimonial-card');
    const w = window.innerWidth;
    visibleSlides = w <= 768 ? 1 : w <= 1024 ? 2 : 3;
    totalSlides = Math.max(0, cards.length - visibleSlides + 1);
    
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToTestimonial(i);
        dotsContainer.appendChild(dot);
    }
    testimonialIndex = 0;
    updateTestimonialPosition();
}

function slideTestimonials(dir) {
    testimonialIndex = Math.max(0, Math.min(testimonialIndex + dir, totalSlides - 1));
    updateTestimonialPosition();
}

function goToTestimonial(i) {
    testimonialIndex = i;
    updateTestimonialPosition();
}

function updateTestimonialPosition() {
    const card = track.querySelector('.testimonial-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 24;
    track.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
    
    dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === testimonialIndex);
    });
}

initTestimonials();
window.addEventListener('resize', initTestimonials);

// ===== SCROLL TO TOP =====
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== CONTACT FORM =====
function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const phone = document.getElementById('contact-phone').value;
    const subject = document.getElementById('contact-subject').value;
    const message = document.getElementById('contact-message').value;
    
    const whatsappMsg = `Hi Bakewell! 🍰\n\nName: ${name}\nPhone: ${phone}\nSubject: ${subject}\nMessage: ${message}`;
    window.open('https://wa.me/919521176400?text=' + encodeURIComponent(whatsappMsg), '_blank');
    
    e.target.reset();
    showToast('Message sent!');
}

// ===== SMOOTH SCROLL FOR ALL ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== PARALLAX HERO (desktop only) =====
const isMobile = window.matchMedia('(max-width: 768px)').matches;
if (!isMobile) {
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero-bg img');
        if (hero) {
            const scroll = window.scrollY;
            hero.style.transform = `scale(1.1) translateY(${scroll * 0.3}px)`;
        }
    });
}

// ===== TOUCH SWIPE FOR TESTIMONIALS =====
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) slideTestimonials(diff > 0 ? 1 : -1);
}, { passive: true });

// ===== TOUCH SWIPE FOR LIGHTBOX =====
const lightboxEl = document.getElementById('lightbox');
let lbTouchX = 0;
lightboxEl.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lightboxEl.addEventListener('touchend', e => {
    const diff = lbTouchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 60) lightboxNav(diff > 0 ? 1 : -1);
}, { passive: true });
