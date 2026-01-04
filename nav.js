// js/nav.js
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav a');
    let lastScrollTop = 0;
    const scrollThreshold = 100;
    const scrollDelta = 5;
    
    // Initialize navbar
    header.classList.add('nav-visible');
    
    // Scroll event
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for shadow effect
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Smart hide/show logic
        if (scrollTop > scrollThreshold) {
            if (scrollTop > lastScrollTop + scrollDelta) {
                // Scroll DOWN - hide navbar
                header.classList.remove('nav-visible');
                header.classList.add('nav-hidden');
            } else if (scrollTop < lastScrollTop - scrollDelta) {
                // Scroll UP - show navbar
                header.classList.remove('nav-hidden');
                header.classList.add('nav-visible');
            }
        } else {
            // Near top - always show
            header.classList.remove('nav-hidden');
            header.classList.add('nav-visible');
        }
        
        lastScrollTop = scrollTop;
        updateActiveNavLink();
    });
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Show navbar when clicking menu
                    header.classList.remove('nav-hidden');
                    header.classList.add('nav-visible');
                    
                    // Smooth scroll
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Update active nav link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        navLinks.forEach(link => link.classList.remove('active'));
        
        for (const section of sections) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                const link = document.querySelector(`nav a[href="#${section.id}"]`);
                if (link) link.classList.add('active');
                break;
            }
        }
    }
    
    // Initialize
    updateActiveNavLink();
});