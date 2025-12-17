// ========================================
// Elderly Healthcare Website - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
            mobileMenuBtn.innerHTML = isExpanded ? '✕' : '☰';
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
                navMenu.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    mobileMenuBtn.innerHTML = '☰';
                }
            }
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close mobile menu if open
                    if (navMenu) navMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Form validation and submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const name = this.querySelector('[name="name"]');
            const phone = this.querySelector('[name="phone"]');
            const message = this.querySelector('[name="message"]');
            
            let isValid = true;
            
            // Clear previous errors
            this.querySelectorAll('.error-message').forEach(el => el.remove());
            this.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
            
            if (name && !name.value.trim()) {
                showError(name, getErrorMessage('name'));
                isValid = false;
            }
            
            if (phone && !phone.value.trim()) {
                showError(phone, getErrorMessage('phone'));
                isValid = false;
            }
            
            if (message && !message.value.trim()) {
                showError(message, getErrorMessage('message'));
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.style.cssText = 'background: #7CB69D; color: white; padding: 20px; border-radius: 10px; margin-top: 20px; text-align: center;';
                successMsg.textContent = document.body.classList.contains('rtl') 
                    ? 'شكراً لتواصلك معنا! سنرد عليك قريباً.'
                    : 'Thank you for contacting us! We will get back to you soon.';
                
                this.appendChild(successMsg);
                this.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => successMsg.remove(), 5000);
            }
        });
    }
    
    function showError(input, message) {
        input.classList.add('error');
        input.style.borderColor = '#e74c3c';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 14px; margin-top: 5px;';
        errorDiv.textContent = message;
        input.parentNode.appendChild(errorDiv);
    }
    
    function getErrorMessage(field) {
        const isRTL = document.body.classList.contains('rtl');
        const messages = {
            name: isRTL ? 'يرجى إدخال الاسم' : 'Please enter your name',
            phone: isRTL ? 'يرجى إدخال رقم الهاتف' : 'Please enter your phone number',
            message: isRTL ? 'يرجى إدخال رسالتك' : 'Please enter your message'
        };
        return messages[field] || (isRTL ? 'هذا الحقل مطلوب' : 'This field is required');
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate elements on scroll
    document.querySelectorAll('.service-card, .testimonial-card, .team-card, .pricing-card, .value-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Active navigation link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Phone number click tracking (for analytics)
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone call initiated:', this.href);
            // Add analytics tracking here if needed
        });
    });
    
    // Accessibility: Handle keyboard navigation
    document.querySelectorAll('.service-card, .pricing-card, .team-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const link = this.querySelector('a');
                if (link) link.click();
            }
        });
    });
    
    // Language preference storage
    const langLinks = document.querySelectorAll('.lang-switch a');
    langLinks.forEach(link => {
        link.addEventListener('click', function() {
            const lang = this.textContent.includes('العربية') || this.textContent.includes('AR') ? 'ar' : 'en';
            localStorage.setItem('preferredLanguage', lang);
        });
    });
});

// Utility function to format phone numbers
function formatPhoneNumber(phone) {
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
}

// Print-friendly function
function printPage() {
    window.print();
}
