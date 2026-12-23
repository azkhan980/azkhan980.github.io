// Clickjacking protection: if this page is loaded inside another site's frame, break out of it.
if (window.top !== window.self) {
    try {
        window.top.location = window.self.location;
    } catch (e) {
        document.documentElement.style.display = 'none';
    }
}

document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (menuBtn && mobileMenu && menuIcon) {
    const setMenu = (open) => {
        mobileMenu.classList.toggle('hidden', !open);
        menuIcon.classList.toggle('fa-xmark', open);
        menuIcon.classList.toggle('fa-bars', !open);
        menuBtn.setAttribute('aria-expanded', String(open));
    };

    menuBtn.addEventListener('click', () => {
        setMenu(mobileMenu.classList.contains('hidden'));
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            setMenu(false);
            menuBtn.focus();
        }
    });
}

// Certificates on a turning 3D ring. Pauses on hover; drag or use the arrows.
// Without JavaScript, or with reduced motion switched on, they stay a plain grid.
const certRing = document.getElementById('cert-ring');
if (certRing && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    certRing.classList.add('is-ring');
    const track = certRing.firstElementChild;
    const cards = Array.from(track.children);
    const step = 360 / cards.length;
    let angle = 0, target = 0, drag = null, hover = false, holdUntil = 0, visible = false, running = false;
    const isPhone = () => window.innerWidth <= 700;

    const place = () => {
        const radius = 860;
        cards.forEach((card, i) => {
            const deg = i * step + angle;
            const front = Math.cos(deg * Math.PI / 180);
            card.style.transform = `translateZ(${-radius}px) rotateY(${deg}deg) translateZ(${radius}px)`;
            card.style.opacity = Math.max(0, Math.min(1, (front - 0.62) / 0.2));
            card.style.visibility = front < 0.62 ? 'hidden' : 'visible';
        });
    };
    const clear = () => cards.forEach(card => { card.style.transform = card.style.opacity = card.style.visibility = ''; });

    const frame = (now) => {
        if (!visible || isPhone()) { running = false; if (isPhone()) clear(); return; }
        if (!drag && !hover && now > holdUntil) target -= 0.06;
        angle += (target - angle) * 0.09;
        place();
        requestAnimationFrame(frame);
    };
    const start = () => { if (!running && visible && !isPhone()) { running = true; requestAnimationFrame(frame); } };
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; start(); }).observe(certRing);
    window.addEventListener('resize', start);

    const move = (dir) => {
        if (isPhone()) { track.scrollBy({ left: -dir * (cards[0].offsetWidth + 14), behavior: 'smooth' }); return; }
        holdUntil = performance.now() + 5000;
        target = (Math.round(target / step) + dir) * step;
    };
    document.getElementById('cert-prev').addEventListener('click', () => move(1));
    document.getElementById('cert-next').addEventListener('click', () => move(-1));

    certRing.addEventListener('pointerenter', () => { hover = true; });
    certRing.addEventListener('pointerleave', () => { hover = false; });
    certRing.addEventListener('pointerdown', (e) => {
        if (isPhone()) return;
        drag = { x: e.clientX, from: target };
        certRing.classList.add('dragging');
        certRing.setPointerCapture(e.pointerId);
    });
    certRing.addEventListener('pointermove', (e) => { if (drag) target = drag.from + (e.clientX - drag.x) * 0.08; });
    const drop = () => { if (drag) { drag = null; certRing.classList.remove('dragging'); target = Math.round(target / step) * step; } };
    certRing.addEventListener('pointerup', drop);
    certRing.addEventListener('pointercancel', drop);
}
