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

const certTrack = document.getElementById('cert-track');
if (certTrack) {
    // duplicate the cards once so the loop is seamless
    Array.from(certTrack.children).forEach(card => {
        const copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        certTrack.appendChild(copy);
    });
}

