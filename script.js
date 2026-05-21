/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
});

/* ===== MOBILE NAV ===== */
function toggleMenu() {
    document.getElementById('mobileNav').classList.toggle('open');
}

function closeMenu() {
    document.getElementById('mobileNav').classList.remove('open');
}

/* ===== TOAST ===== */
function showToast(message) {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toastMsg');
    msg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

/* ===== SCROLL TOP ===== */
document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== REVEAL ===== */
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: .12 });
revealElements.forEach(el => observer.observe(el));

/* ===== EMAIL VALIDATION ===== */
function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ===== ALPHABET ONLY VALIDATION (Live + Submit) ===== */
function restrictAlphabets(e) {
    const input = e.target;
    input.value = input.value.replace(/[^A-Za-z\s]/g, '');
}
document.querySelectorAll('.alpha-only').forEach(input => {
    input.addEventListener('input', restrictAlphabets);
});

/* ===== CONTACT FORM (with alphabet validation) ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value.trim();
        const message = document.getElementById('message').value.trim();

        document.querySelectorAll('.error').forEach(error => { error.style.display = 'none'; });

        const nameRegex = /^[A-Za-z\s]+$/;
        if (firstName === '' || !nameRegex.test(firstName)) { 
            document.getElementById('firstNameError').style.display = 'block';
            valid = false; 
        }
        if (lastName === '' || !nameRegex.test(lastName)) { 
            document.getElementById('lastNameError').style.display = 'block';
            valid = false; 
        }
        if (!validEmail(email)) { 
            document.getElementById('emailError').style.display = 'block';
            valid = false; 
        }
        if (service === '') { 
            document.getElementById('serviceError').style.display = 'block';
            valid = false; 
        }
        if (message.length < 10) { 
            document.getElementById('messageError').style.display = 'block';
            valid = false; 
        }
        if (valid) {
            showToast("Message sent successfully!");
            contactForm.reset();
        }
    });
}

/* ===== NEWSLETTER ===== */
function subscribeNews() {
    const email = document.getElementById('newsletterEmail').value.trim();
    const error = document.getElementById('newsletterError');
    if (!validEmail(email)) {
        error.style.display = 'block';
        return;
    }
    error.style.display = 'none';
    document.getElementById('newsletterEmail').value = '';
    showToast("Subscribed successfully!");
}

/* ===== 404 OVERLAY LOGIC ===== */
const overlay = document.getElementById('errorOverlay');
function show404() {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function hide404() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}
// All "Apply Now" buttons show 404
document.querySelectorAll('.show-404').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        show404();
    });
});
// Privacy & Terms links show 404
document.querySelectorAll('.show-404-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        show404();
    });
});
// Close 404 when clicking the button or overlay background
const closeBtn = document.getElementById('close404Btn');
if (closeBtn) {
    closeBtn.addEventListener('click', hide404);
}
if (overlay) {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) hide404();
    });
}