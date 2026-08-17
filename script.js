// Navigation menu toggle for mobile
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        const icon = menuToggle.querySelector('.material-symbols-outlined');
        if (navMenu.classList.contains('show')) {
            icon.textContent = 'close';
        } else {
            icon.textContent = 'menu';
        }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
            const icon = menuToggle.querySelector('.material-symbols-outlined');
            icon.textContent = 'menu';
        });
    });
}

// Navbar scroll shadow
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link:not(.contact-btn)');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Adjust offset for sticky header height (approx 80px)
        if (window.scrollY >= (sectionTop - 120)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Skills Animation: reset width to 0 and fill when section is in viewport
const progressBars = document.querySelectorAll('.progress-bar');
const originalWidths = [];

// Store original widths and reset to 0
progressBars.forEach((bar, index) => {
    originalWidths[index] = bar.style.width;
    bar.style.width = '0%';
});

// Intersection Observer for Skills Section
const skillsSection = document.getElementById('habilidades');
if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate bars to original widths
                progressBars.forEach((bar, index) => {
                    bar.style.width = originalWidths[index];
                });
                // Stop observing after animation triggers
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    observer.observe(skillsSection);
}

// Reveal Reference Phone number safely
function revealPhone(elementId, phoneNumber, button) {
    const phoneElement = document.getElementById(elementId);
    if (phoneElement) {
        phoneElement.textContent = phoneNumber;
        phoneElement.classList.remove('ref-phone-blur');
        
        // Transform button into a direct call button
        button.textContent = 'Llamar';
        button.setAttribute('onclick', `window.location.href='tel:${phoneNumber.replace(/\s+/g, '')}'`);
        button.style.backgroundColor = 'var(--g-green-light)';
        button.style.color = 'var(--g-green-dark)';
    }
}

// Contact Form Handler
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const statusDiv = document.getElementById('formStatus');
    
    // Simulate sending progress
    const submitBtn = form.querySelector('.submit-btn');
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Success feedback
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
        
        statusDiv.textContent = '¡Gracias! Tu mensaje ha sido enviado con éxito.';
        statusDiv.className = 'form-status success';
        
        // Reset form fields
        form.reset();
        
        // Clear success message after 5 seconds
        setTimeout(() => {
            statusDiv.textContent = '';
            statusDiv.className = 'form-status';
        }, 5000);
        
    }, 1500);
}
