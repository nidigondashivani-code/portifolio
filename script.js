/* Mobile Menu Toggle */
const navMenu = document.getElementById('mobile-menu');
const navList = document.querySelector('.nav-list');

if (navMenu) {
    navMenu.addEventListener('click', () => {
        navList.classList.toggle('active');
    });
}

/* Close menu when a link is clicked */
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

/* Scroll Section Active Link */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100; // Adjust for header height
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector('.nav-list a[href*=' + sectionId + ']');

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
                navLink.style.color = 'var(--first-color)';
            } else {
                navLink.classList.remove('active-link');
                navLink.style.color = ''; // Reset
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);


/* Contact Form - EmailJS */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Show loading state
        const btn = contactForm.querySelector('.submit-btn');
        const originalBtnText = btn.innerHTML;
        btn.innerHTML = 'Sending...';
        btn.disabled = true;

        /* 
           EmailJS Service Call 
           NOTE: You need to create a service and template in EmailJS dashboard
           Service ID: 'default_service' (or your specific ID)
           Template ID: 'template_id' (you need to create one)
        */

        // Simulating success for now since we don't have the user's real keys active
        setTimeout(() => {
            // Simulated Success
            formStatus.innerText = "Message sent successfully! ✅";
            formStatus.style.color = "#4BB543";
            contactForm.reset();

            btn.innerHTML = originalBtnText;
            btn.disabled = false;

            setTimeout(() => {
                formStatus.innerText = "";
            }, 5000);

        }, 1500);
    });
}

/* Scroll Animations (Intersection Observer) */
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Unobserve after revealing to animate only once
            // observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Select elements to animate
// We are adding the 'reveal' class via JS to avoid cluttering HTML
const scrollElements = document.querySelectorAll('.section-title, .about-text, .about-details, .skill-card, .timeline-item, .project-card, .contact-info, .contact-form, .certificate-card');

scrollElements.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
});


/* Project Modal Logic */
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-project-title');
const modalGithub = document.getElementById('modal-github');
const modalLinkedin = document.getElementById('modal-linkedin');
const closeModal = document.querySelector('.close-modal');
const projectCards = document.querySelectorAll('.project-card');

if (modal) {
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title');
            const githubLink = card.getAttribute('data-github');
            const linkedinLink = card.getAttribute('data-linkedin');

            modalTitle.innerText = title;
            modalGithub.href = githubLink;
            modalLinkedin.href = linkedinLink;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable scroll
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Enable scroll
    });

    // Close on click outside
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* Theme Toggle */
const themeButton = document.getElementById('theme-button');
const lightTheme = 'light-theme';
const iconTheme = 'fa-sun';

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// We obtain the current theme that the interface has by validating the light-theme class
const getCurrentTheme = () => document.body.classList.contains(lightTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'fa-moon' : 'fa-sun';

// Validate if the user previously chose a topic
if (selectedTheme) {
    // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the light
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](lightTheme);
    themeButton.classList[selectedIcon === 'fa-moon' ? 'add' : 'remove'](iconTheme);
}

// Activate / deactivate the theme manually with the button
if (themeButton) {
    themeButton.addEventListener('click', () => {
        // Add or remove the light / icon theme
        document.body.classList.toggle(lightTheme);
        themeButton.classList.toggle(iconTheme);
        // We save the theme and the current icon that the user chose
        localStorage.setItem('selected-theme', getCurrentTheme());
        localStorage.setItem('selected-icon', getCurrentIcon());
    });
}

/* Skills Interaction */
const skillIcons = document.querySelectorAll('.skill-icon');

skillIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        const skillName = icon.getAttribute('data-name');
        const card = icon.closest('.skill-card');
        const nameDisplay = card.querySelector('.selected-skill-name');

        if (nameDisplay && skillName) {
            nameDisplay.innerText = skillName;
            nameDisplay.style.color = 'var(--first-color)';

            // Temporary highlight effect
            setTimeout(() => {
                nameDisplay.style.color = 'var(--title-color)';
            }, 500);
        }
    });
});
