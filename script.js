// 3D Portfolio JavaScript

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initCursorFollower();
    initFloatingElements();
    initContactForm();
    initThemeToggle();
    initParallaxEffects();
    initSkillsAnimation();
    
    // Remove loading screen after 2 seconds
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    }, 2000);
});

// Loading Screen Animation
function initLoadingScreen() {
    const loader = document.getElementById('loader');
    if (loader) {
        // Add some dynamic text changes during loading
        const texts = ['Building Portfolio', 'Loading 3D Effects', 'Initializing Animations', 'Preparing Showcase'];
        let currentIndex = 0;
        
        const interval = setInterval(() => {
            const h2 = loader.querySelector('h2');
            if (h2) {
                h2.textContent = texts[currentIndex];
                currentIndex = (currentIndex + 1) % texts.length;
            }
        }, 500);
        
        // Stop interval when loading is complete
        setTimeout(() => {
            clearInterval(interval);
        }, 2000);
    }
}

// Navigation and Smooth Scrolling
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const navbar = document.querySelector('.navbar');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get target section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Scroll to section with offset for navbar
                const navbarHeight = navbar.offsetHeight;
                const sectionTop = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: sectionTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation based on scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        // Update active navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // Navbar background change on scroll
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        }
    });
    
    // Mobile hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Scroll-based Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger specific animations for different sections
                if (entry.target.id === 'skills') {
                    animateSkills();
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// Skills Animation
function initSkillsAnimation() {
    // Animate skill bars when skills section is in view
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(skillsSection);
    }
}

function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Custom Cursor Follower
function initCursorFollower() {
    const cursor = document.getElementById('cursor-follower');
    const links = document.querySelectorAll('a, button, .nav-link, .project-card, .cert-card, .stat-card');
    
    if (cursor) {
        // Move cursor with mouse
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Cursor effects for interactive elements
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
                cursor.style.borderColor = '#ff00ff';
                cursor.style.background = 'rgba(255, 0, 255, 0.3)';
            });
            
            link.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = '#00f0ff';
                cursor.style.background = 'transparent';
            });
        });
        
        // Cursor click effect
        document.addEventListener('mousedown', () => {
            cursor.style.transform = 'scale(0.5)';
        });
        
        document.addEventListener('mouseup', () => {
            cursor.style.transform = 'scale(1)';
        });
    }
}

// Floating 3D Elements Animation
function initFloatingElements() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add 3D rotation based on mouse movement
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            // Apply different rotation to each card
            const rotationX = yAxis * (index + 1) * 0.1;
            const rotationY = xAxis * (index + 1) * 0.1;
            
            card.style.transform = `translateY(${Math.sin(Date.now() / 1000 + index) * 10}px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = `translateZ(50px) scale(1.1)`;
            card.style.boxShadow = '0 20px 40px rgba(0, 240, 255, 0.5)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `translateY(${Math.sin(Date.now() / 1000 + index) * 10}px) rotateX(0deg) rotateY(0deg)`;
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        });
    });
}

// Contact Form Handling
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                showMessage('Please fill in all fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showMessage('Message sent successfully! 🎉', 'success');
            form.reset();
            
            // Add animation to form
            const formContainer = form.closest('.contact-form');
            formContainer.style.transform = 'translateZ(40px) scale(1.02)';
            setTimeout(() => {
                formContainer.style.transform = 'translateZ(20px)';
            }, 300);
        });
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.padding = '15px 25px';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.fontWeight = '600';
    messageDiv.style.animation = 'fadeIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards';
    
    if (type === 'success') {
        messageDiv.style.background = 'linear-gradient(45deg, #00f0ff, #00ff88)';
        messageDiv.style.color = '#000';
    } else {
        messageDiv.style.background = 'linear-gradient(45deg, #ff00ff, #ff4500)';
        messageDiv.style.color = '#fff';
    }
    
    // Add to DOM
    document.body.appendChild(messageDiv);
    
    // Remove after animation
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Theme Toggle
function initThemeToggle() {
    // Create theme toggle button
    const themeToggle = document.createElement('div');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.setAttribute('title', 'Toggle Theme');
    
    document.body.appendChild(themeToggle);
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Update icon
        const icon = themeToggle.querySelector('i');
        if (newTheme === 'light') {
            icon.className = 'fas fa-sun';
            icon.style.color = '#ffd700';
        } else {
            icon.className = 'fas fa-moon';
            icon.style.color = '#00f0ff';
        }
        
        // Add transition effect
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 500);
    });
}

// Parallax Effects
function initParallaxEffects() {
    // 3D parallax for hero section
    const heroVisual = document.querySelector('.hero-visual');
    const profileAvatar = document.querySelector('.profile-avatar');
    
    if (heroVisual && profileAvatar) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 20;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 20;
            
            heroVisual.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
            profileAvatar.style.transform = `translate(${xAxis * 0.5}px, ${yAxis * 0.5}px) rotateX(${yAxis * 0.5}deg) rotateY(${xAxis * 0.5}deg)`;
        });
    }
    
    // Scroll parallax for sections
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const sections = document.querySelectorAll('.section');
        
        sections.forEach((section, index) => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            section.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Scroll to Section Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navbar = document.querySelector('.navbar');
    
    if (section && navbar) {
        const navbarHeight = navbar.offsetHeight;
        const sectionTop = section.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
    
    .message {
        animation: fadeIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    }
    
    /* Enhanced hover effects for 3D cards */
    .project-card:hover,
    .cert-card:hover,
    .stat-card:hover {
        animation: cardLift 0.3s ease forwards;
    }
    
    @keyframes cardLift {
        0% { transform: translateZ(0) translateY(0); }
        100% { transform: translateZ(30px) translateY(-10px); }
    }
    
    /* Loading text animation */
    @keyframes loadingText {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    #loader h2 {
        animation: loadingText 1s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

// Performance optimization: Debounce scroll events
function debounce(func, wait = 10, immediate = false) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Optimize scroll event listeners
window.addEventListener('scroll', debounce(() => {
    // Navigation active state
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll('.section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}));

// Accessibility improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add ARIA labels
    document.querySelectorAll('a, button').forEach(element => {
        if (!element.getAttribute('aria-label')) {
            element.setAttribute('aria-label', element.textContent || element.value);
        }
    });
    
    // Keyboard navigation for theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.setAttribute('tabindex', '0');
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                themeToggle.click();
            }
        });
    }
});

// Add some Easter eggs for fun
let easterEggCount = 0;
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'p') {
        easterEggCount++;
        if (easterEggCount >= 3) {
            // Activate party mode
            document.body.style.background = 'radial-gradient(circle at center, #ff00ff, #00f0ff)';
            document.querySelectorAll('.floating-card').forEach(card => {
                card.style.animation = 'float 2s ease-in-out infinite';
            });
            
            // Reset counter
            easterEggCount = 0;
            
            // Reset after 5 seconds
            setTimeout(() => {
                document.body.style.background = '';
                document.querySelectorAll('.floating-card').forEach(card => {
                    card.style.animation = 'float 6s ease-in-out infinite';
                });
            }, 5000);
        }
    } else {
        easterEggCount = 0;
    }
});

console.log('🚀 3D Portfolio loaded successfully!');
console.log('💡 Tip: Press "P" three times quickly for a surprise!');