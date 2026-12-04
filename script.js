// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// Scroll Fade-In Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Read More / Sembunyikan pada Work Card
function toggleReadMore(btn) {
    const info = btn.closest('.work-info');
    if (!info) return;

    const dots = info.querySelector('.dots');
    const moreText = info.querySelector('.more-text');
    if (!moreText) return;

    const isHidden = moreText.style.display === 'none' || getComputedStyle(moreText).display === 'none';

    if (isHidden) {
        moreText.style.display = 'inline';
        if (dots) dots.style.display = 'none';
        btn.textContent = 'Sembunyikan';
    } else {
        moreText.style.display = 'none';
        if (dots) dots.style.display = 'inline';
        btn.textContent = 'Read more';
    }
}

// Fallback Gambar Portofolio bila File di assets/ Belum Ada atau Salah Nama
document.querySelectorAll('.work-img-container img').forEach(img => {
    img.addEventListener('error', function () {
        if (this.dataset.fallbackApplied) return;
        this.dataset.fallbackApplied = 'true';

        const label = encodeURIComponent(this.alt || 'GEKITEMA');
        this.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
                <rect width="600" height="360" fill="#111827"/>
                <rect x="20" y="20" width="560" height="320" rx="16" fill="none" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2"/>
                <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="20" font-weight="600">GEKITEMA</text>
                <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="14">${decodeURIComponent(label)}</text>
            </svg>
        `)}`;
    });
});

// Pengiriman Form Kontak ke Web3Forms di Latar Belakang
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : 'Kirim Pesan';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Mengirim...';
        }
        if (formStatus) {
            formStatus.textContent = '';
        }

        try {
            const formData = new FormData(this);
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.success) {
                this.reset();
                if (formStatus) {
                    formStatus.textContent = 'Pesan berhasil terkirim. Tim GEKITEMA akan segera menghubungi Anda.';
                }
            } else {
                if (formStatus) {
                    formStatus.textContent = result.message || 'Pengiriman gagal. Silakan coba beberapa saat lagi.';
                }
            }
        } catch (error) {
            if (formStatus) {
                formStatus.textContent = 'Terjadi gangguan jaringan saat mengirim pesan.';
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        }
    });
}