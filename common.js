// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Mobile Menu Toggle
function initMobileMenu() {
    const nav = document.querySelector('nav');
    const navContainer = nav?.querySelector('.container > div');
    const navLinks = document.querySelector('nav .hidden.lg\\:flex');
    
    if (!nav || !navLinks || !navContainer) return;
    
    // Check if mobile menu button already exists
    if (document.querySelector('.mobile-menu-btn')) return;
    
    // Create mobile menu button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn lg:hidden p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/40 transition';
    mobileMenuBtn.setAttribute('aria-label', 'Toggle menu');
    mobileMenuBtn.innerHTML = `
        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
    `;
    
    // Insert button in the right side buttons container
    const rightButtons = navContainer.querySelector('.flex.items-center.gap-2');
    if (rightButtons) {
        rightButtons.appendChild(mobileMenuBtn);
    }
    
    // Create mobile menu overlay
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu fixed inset-0 bg-slate-900/98 backdrop-blur-lg z-40 hidden';
    mobileMenu.innerHTML = `
        <div class="flex flex-col items-center justify-center h-full space-y-4 px-6">
            <div class="w-full max-w-md space-y-2">
                ${navLinks.innerHTML}
            </div>
            <button class="mobile-menu-close mt-8 px-8 py-3 bg-red-500/30 hover:bg-red-500/50 rounded-lg font-medium transition flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                Tutup Menu
            </button>
        </div>
    `;
    document.body.appendChild(mobileMenu);
    
    // Make mobile menu links full width
    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
        link.classList.add('block', 'w-full', 'text-center', 'py-3', 'rounded-lg');
        link.classList.remove('px-3', 'text-sm', 'xl:text-base');
    });
    
    // Toggle menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        // Animate in
        setTimeout(() => {
            mobileMenu.style.opacity = '1';
        }, 10);
    });
    
    // Close menu
    const closeBtn = mobileMenu.querySelector('.mobile-menu-close');
    closeBtn.addEventListener('click', closeMobileMenu);
    
    // Close menu when clicking a link
    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            closeMobileMenu();
        }
    });
    
    function closeMobileMenu() {
        mobileMenu.style.opacity = '0';
        setTimeout(() => {
            mobileMenu.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Initialize mobile menu when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Theme Toggle - Optimized
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

if (themeToggle) {
    // Load saved theme immediately to prevent flash
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        isDark = false;
        document.body.classList.add('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        
        // Use requestAnimationFrame for smoother transition
        requestAnimationFrame(() => {
            document.body.classList.toggle('light-theme');
            
            // Save theme preference
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    });
}

// Navbar scroll effect - Throttled for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        return;
    }
    
    scrollTimeout = setTimeout(() => {
        const nav = document.querySelector('nav');
        if (nav) {
            if (window.scrollY > 100) {
                nav.style.background = 'rgba(15, 23, 42, 0.95)';
            } else {
                nav.style.background = 'rgba(15, 23, 42, 0.8)';
            }
        }
        scrollTimeout = null;
    }, 100);
}, { passive: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
