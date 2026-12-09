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
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        } else {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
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

