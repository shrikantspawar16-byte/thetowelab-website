/* ==================== NAVIGATION MENU ==================== */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Show menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Remove menu on link click (mobile)
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

/* ==================== ACTIVE LINK ON SCROLL ==================== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const link = document.querySelector('.nav__link[href*=' + sectionId + ']');

        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

/* ==================== DYNAMIC BREADCRUMB UPDATE ==================== */
function updateBreadcrumbs() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 150;

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            const breadcrumbInSection = current.querySelector('.breadcrumb__current');
            if (breadcrumbInSection) {
                // Highlight current breadcrumb when in view
                breadcrumbInSection.style.fontWeight = 'var(--font-weight-semibold)';
            }
        }
    });
}

window.addEventListener('scroll', updateBreadcrumbs);

/* ==================== HEADER SHADOW ON SCROLL ==================== */
function scrollHeader() {
    const header = document.getElementById('header');
    if (this.scrollY >= 80) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader);

/* ==================== SMOOTH SCROLL (Fallback for older browsers) ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            e.preventDefault();

            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ==================== CONTACT FORM HANDLER ==================== */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Here you would typically send the data to a server
        // For now, we'll just log it and show a success message
        console.log('Form submitted:', formData);

        // Show success message
        alert('Thank you for your message! We will get back to you soon.');

        // Reset form
        contactForm.reset();

        // In a real implementation, you would do something like:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(formData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     alert('Thank you for your message!');
        //     contactForm.reset();
        // })
        // .catch(error => {
        //     alert('There was an error sending your message. Please try again.');
        // });
    });
}

/* ==================== SCROLL REVEAL ANIMATION ==================== */
// Simple scroll reveal effect
function reveal() {
    const reveals = document.querySelectorAll('.research__card, .publication__card, .team__card, .funding__card');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for reveal elements
window.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.research__card, .publication__card, .team__card, .funding__card');
    reveals.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease-out';
    });
});

window.addEventListener('scroll', reveal);
reveal(); // Call once on load

/* ==================== DYNAMIC CONTENT LOADING ==================== */
// This section can be used to dynamically load publications, team members, etc.
// Example structure for future implementation:

/*
const publications = [
    {
        title: "Publication Title Here",
        authors: "Author 1, Author 2, Author 3",
        journal: "Journal Name, Year",
        link: "#"
    },
    // Add more publications...
];

function loadPublications() {
    const publicationsList = document.getElementById('publications-list');

    if (publicationsList && publications.length > 0) {
        publicationsList.innerHTML = '';

        publications.forEach(pub => {
            const card = document.createElement('div');
            card.className = 'publication__card';
            card.innerHTML = `
                <h4 class="publication__title">${pub.title}</h4>
                <p class="publication__authors">${pub.authors}</p>
                <p class="publication__journal">${pub.journal}</p>
                ${pub.link ? `<a href="${pub.link}" target="_blank">Read More →</a>` : ''}
            `;
            publicationsList.appendChild(card);
        });
    }
}

// Call on page load
document.addEventListener('DOMContentLoaded', loadPublications);
*/

/* ==================== UTILITIES ==================== */
// Add any utility functions here

// Example: Format dates
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Example: Truncate text
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

/* ==================== BIO EXPAND/COLLAPSE ==================== */
// Team member bios
document.querySelectorAll('.team__bio-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
        const expanded = this.getAttribute('aria-expanded') === 'true';
        const bioPanel = this.nextElementSibling;
        const shortBio = this.closest('.team__member-info').querySelector('.team__member-description');

        if (expanded) {
            this.setAttribute('aria-expanded', 'false');
            bioPanel.classList.remove('is-open');
            setTimeout(() => { bioPanel.hidden = true; }, 400);
            if (shortBio) shortBio.style.display = '';
        } else {
            if (shortBio) shortBio.style.display = 'none';
            bioPanel.hidden = false;
            requestAnimationFrame(() => {
                bioPanel.classList.add('is-open');
            });
            this.setAttribute('aria-expanded', 'true');
        }
    });
});

// Alumni bios
document.querySelectorAll('.alumni__bio-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
        const expanded = this.getAttribute('aria-expanded') === 'true';
        const bioPanel = this.nextElementSibling;
        const card = this.closest('.alumni__card');
        const shortBio = this.closest('.alumni__info').querySelector('.alumni__short-bio');

        if (expanded) {
            this.setAttribute('aria-expanded', 'false');
            this.textContent = 'Read Full Bio';
            bioPanel.classList.remove('is-open');
            if (shortBio) shortBio.style.display = '';
            setTimeout(() => {
                bioPanel.hidden = true;
                card.classList.remove('bio-open');
            }, 450);
        } else {
            card.classList.add('bio-open');
            if (shortBio) shortBio.style.display = 'none';
            bioPanel.hidden = false;
            requestAnimationFrame(() => requestAnimationFrame(() => {
                bioPanel.classList.add('is-open');
            }));
            this.setAttribute('aria-expanded', 'true');
            this.textContent = 'Show Less';
        }
    });
});

/* ==================== KEYBOARD NAVIGATION ==================== */
// Improve accessibility with keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
    }
});

/* ==================== PERFORMANCE OPTIMIZATIONS ==================== */
// Debounce scroll events for better performance
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debouncing to scroll handlers
window.addEventListener('scroll', debounce(scrollActive));
window.addEventListener('scroll', debounce(scrollHeader));
window.addEventListener('scroll', debounce(reveal));

console.log('Towe Lab website loaded successfully!');
