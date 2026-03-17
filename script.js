// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form Submission Handler
function handleSubmit(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    const company = event.target.querySelector('input[type="text"]').value;
    
    // Simulate form submission
    console.log('Form submitted:', { email, company });
    
    // Show success message
    const button = event.target.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = '✓ Success! Check your email';
    button.style.background = 'linear-gradient(135deg, var(--success), var(--success))';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        event.target.reset();
    }, 3000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 102, 255, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card, .step').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Hero animation
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');
    
    if (heroTitle) heroTitle.style.animation = 'slideInDown 0.8s ease-out';
    if (heroSubtitle) heroSubtitle.style.animation = 'slideInDown 0.8s ease-out 0.2s both';
    if (heroButtons) heroButtons.style.animation = 'slideInDown 0.8s ease-out 0.4s both';
    if (heroStats) heroStats.style.animation = 'slideInDown 0.8s ease-out 0.6s both';
});

// Number counter animation
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counter animation when stats are visible
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                
                if (text.includes('%')) {
                    animateCounter(stat, 99);
                } else if (text.includes('K')) {
                    animateCounter(stat, 10);
                } else if (text.includes('ms')) {
                    animateCounter(stat, 45);
                }
            });
            
            entry.target.dataset.animated = 'true';
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statObserver.observe(heroStats);
}

// Watch Demo button functionality
document.querySelectorAll('.btn-outline').forEach(btn => {
    if (btn.textContent.includes('Watch Demo')) {
        btn.addEventListener('click', () => {
            alert('Demo video would play here. In a real application, this would open a modal with an embedded video.');
        });
    }
});

// Contact Sales button
document.querySelectorAll('.btn-outline').forEach(btn => {
    if (btn.textContent.includes('Contact Sales')) {
        btn.addEventListener('click', () => {
            scrollToSection('contact');
        });
    }
});

// Parallax effect on hero image
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        const scrollPosition = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});

console.log('ZVsecurity landing page loaded successfully!');
