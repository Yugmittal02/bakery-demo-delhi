// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 2200);
});

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

// ===== MOBILE NAV =====
function toggleMenu() {
    document.getElementById('nav-links').classList.toggle('open');
    document.getElementById('hamburger').classList.toggle('active');
}
document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('nav-links').classList.remove('open');
        document.getElementById('hamburger').classList.remove('active');
    });
});

// ===== HERO PARTICLES =====
(function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const colors = ['#E91E63', '#6A1B9A', '#FFD54F', '#F48FB1', '#CE93D8'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = 3 + Math.random() * 6;
        const color = colors[Math.floor(Math.random() * colors.length)];
        p.style.cssText = `
            width:${size}px;height:${size}px;
            background:${color};
            left:${Math.random()*100}%;
            animation-duration:${8+Math.random()*12}s;
            animation-delay:${Math.random()*10}s;
            box-shadow:0 0 ${size*2}px ${color};
        `;
        container.appendChild(p);
    }
})();

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Counter animation
            entry.target.querySelectorAll('[data-count]').forEach(el => {
                if (el.dataset.animated) return;
                el.dataset.animated = '1';
                const target = parseInt(el.dataset.count);
                const duration = 2000;
                const start = performance.now();
                function update(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(eased * target) + '+';
                    if (progress < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== 3D TILT ON CAKE CARDS =====
document.querySelectorAll('.cake-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-12px) perspective(800px) rotateX(${y*-8}deg) rotateY(${x*8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'all .5s cubic-bezier(.4,0,.2,1)';
    });
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'box-shadow .3s, border-color .3s';
    });
});

// ===== 3D TILT ON STORY IMAGE =====
const storyImg = document.querySelector('.story-img-wrap');
if (storyImg) {
    storyImg.addEventListener('mousemove', e => {
        const rect = storyImg.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        storyImg.querySelector('img').style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${y*-6}deg) scale(1.02)`;
    });
    storyImg.addEventListener('mouseleave', () => {
        storyImg.querySelector('img').style.transform = '';
    });
}

// ===== WHATSAPP ORDER =====
function orderCake(name, price) {
    const msg = `Hi Edition Cake! 🎂 I'd like to order:\n\n• ${name} — ₹${price}\n\nPlease confirm availability. Thank you!`;
    window.open('https://wa.me/919971975118?text=' + encodeURIComponent(msg), '_blank');
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ===== PARALLAX HERO (desktop) =====
if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        const img = document.querySelector('.hero-img img');
        if (img) img.style.transform = `scale(1.1) translateY(${window.scrollY * 0.25}px)`;
    });
}
