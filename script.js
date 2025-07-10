// Mercury Tools Dashboard JavaScript

// Theme management
let currentTheme = localStorage.getItem('theme') || 'dark';

// Initialize theme
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeToggleIcon();
}

// Toggle theme function
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeToggleIcon();
    
    // Add transition effect
    document.body.style.transition = 'all 0.3s ease';
    
    // Update particle system colors for light mode
    if (window.particleSystem) {
        window.particleSystem.updateTheme(currentTheme);
    }
}

// Update theme toggle icon
function updateThemeToggleIcon() {
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = themeToggle.querySelector('.fa-moon');
    const sunIcon = themeToggle.querySelector('.fa-sun');
    
    if (currentTheme === 'light') {
        moonIcon.style.opacity = '0';
        moonIcon.style.transform = 'rotate(-90deg) scale(0.5)';
        sunIcon.style.opacity = '1';
        sunIcon.style.transform = 'rotate(0deg) scale(1)';
    } else {
        moonIcon.style.opacity = '1';
        moonIcon.style.transform = 'rotate(0deg) scale(1)';
        sunIcon.style.opacity = '0';
        sunIcon.style.transform = 'rotate(90deg) scale(0.5)';
    }
}

// URL opening function with enhanced feedback
function openUrl(url) {
    const button = event.target.closest('.tool-button');
    if (button) {
        // Add loading state
        button.classList.add('loading');
        button.style.pointerEvents = 'none';
        
        // Create success feedback
        const originalText = button.querySelector('span').textContent;
        button.querySelector('span').textContent = 'Opening...';
        
        // Reset button after animation
        setTimeout(() => {
            button.classList.remove('loading');
            button.style.pointerEvents = 'auto';
            button.querySelector('span').textContent = originalText;
        }, 1500);
    }
    
    // Open URL in new tab
    window.open(url, '_blank');
}

// Enhanced audio feedback with modern Web Audio API
function playClickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Modern click sound
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        // Fallback for browsers that don't support Web Audio API
        console.log('Audio feedback not supported');
    }
}

// Enhanced button click with sound and visual feedback
function enhancedOpenUrl(url) {
    playClickSound();
    openUrl(url);
}

// Particle system for background effects
function createParticleSystem() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        opacity: 0.3;
    `;
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        
        draw(theme) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            
            // Adjust particle color based on theme
            const color = theme === 'light' 
                ? `rgba(99, 102, 241, ${this.opacity * 0.3})` 
                : `rgba(99, 102, 241, ${this.opacity})`;
            
            ctx.fillStyle = color;
            ctx.fill();
        }
    }
    
    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw(currentTheme);
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    // Store reference for theme updates
    window.particleSystem = {
        updateTheme: (theme) => {
            // Theme update handled in draw method
        }
    };
}

// Enhanced ripple effect with better performance
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add CSS for enhanced ripple effect
const enhancedStyle = document.createElement('style');
enhancedStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .tool-button {
        position: relative;
        overflow: hidden;
    }
    
    .card {
        position: relative;
        overflow: hidden;
    }
    
    .card::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
        transition: left 0.6s ease;
    }
    
    .card:hover::after {
        left: 100%;
    }
    
    .stat-card {
        position: relative;
        overflow: hidden;
    }
    
    .stat-card::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.03), transparent);
        transition: left 0.6s ease;
    }
    
    .stat-card:hover::after {
        left: 100%;
    }
    
    /* Light theme adjustments for hover effects */
    [data-theme="light"] .card::after {
        background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.03), transparent);
    }
    
    [data-theme="light"] .stat-card::after {
        background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.02), transparent);
    }
`;
document.head.appendChild(enhancedStyle);

// Initialize dashboard with enhanced features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initializeTheme();
    
    // Setup theme toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        playClickSound();
        toggleTheme();
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Create particle system
    createParticleSystem();
    
    // Enhanced button interactions
    const buttons = document.querySelectorAll('.tool-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
            playClickSound();
        });
        
        // Enhanced hover effects
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Enhanced card interactions
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Enhanced stat card interactions
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animate stats with enhanced number counting
    const stats = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const finalValue = stat.textContent;
                const numericValue = parseFloat(finalValue);
                
                if (!isNaN(numericValue)) {
                    animateNumber(stat, 0, numericValue, 1500);
                }
                observer.unobserve(stat);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
    
    // Add smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add keyboard navigation
    setupKeyboardNavigation();
    
    // Add tooltip system
    setupTooltips();
    
    // Add system status monitoring
    setupSystemStatus();
});

// Enhanced number animation with easing
function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;
    
    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Enhanced easing function
        const easeOutBack = 1 - Math.pow(1 - progress, 3) * (1 + 2 * progress);
        const current = start + (difference * easeOutBack);
        
        if (element.textContent.includes('%')) {
            element.textContent = current.toFixed(1) + '%';
        } else if (element.textContent.includes('s')) {
            element.textContent = current.toFixed(1) + 's';
        } else {
            element.textContent = Math.round(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

// Enhanced keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + 1-6 for quick access to tools
        if (e.ctrlKey || e.metaKey) {
            const buttons = document.querySelectorAll('.tool-button');
            const key = parseInt(e.key);
            
            if (key >= 1 && key <= buttons.length) {
                e.preventDefault();
                const button = buttons[key - 1];
                const url = button.getAttribute('onclick').match(/openUrl\('([^']+)'\)/)[1];
                
                // Add visual feedback
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
                
                openUrl(url);
            }
        }
        
        // T key to toggle theme
        if (e.key === 't' || e.key === 'T') {
            e.preventDefault();
            toggleTheme();
        }
        
        // Escape key to close any open modals/tooltips
        if (e.key === 'Escape') {
            const tooltips = document.querySelectorAll('.tooltip.show');
            tooltips.forEach(tooltip => tooltip.classList.remove('show'));
        }
    });
}

// Enhanced tooltip system
function setupTooltips() {
    const buttons = document.querySelectorAll('.tool-button');
    
    buttons.forEach(button => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = `Click to open ${button.querySelector('span').textContent}`;
        document.body.appendChild(tooltip);
        
        let timeout;
        
        button.addEventListener('mouseenter', function(e) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
                tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
                tooltip.classList.add('show');
            }, 500);
        });
        
        button.addEventListener('mouseleave', function() {
            clearTimeout(timeout);
            tooltip.classList.remove('show');
        });
    });
}

// Enhanced system status monitoring
function setupSystemStatus() {
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');
    
    // Simulate system status updates
    setInterval(() => {
        const statuses = [
            { text: 'All Systems Operational', color: '#10b981', class: 'operational' },
            { text: 'Minor Issues Detected', color: '#f59e0b', class: 'warning' },
            { text: 'System Maintenance', color: '#6366f1', class: 'maintenance' }
        ];
        
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Smooth transition
        statusDot.style.transition = 'all 0.3s ease';
        statusDot.style.background = randomStatus.color;
        statusText.textContent = randomStatus.text;
        
        // Add status class for styling
        const statusIndicator = document.querySelector('.status-indicator');
        statusIndicator.className = `status-indicator ${randomStatus.class}`;
    }, 30000); // Update every 30 seconds
}

// Add performance monitoring
function setupPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        // Add performance indicator to UI if needed
        if (loadTime > 3000) {
            console.warn('Page load time is slow');
        }
    });
}

// Initialize performance monitoring
setupPerformanceMonitoring();

// Add error handling for better UX
window.addEventListener('error', function(e) {
    console.error('Dashboard error:', e.error);
    // Could add user-friendly error notifications here
});

// Add offline/online status detection
window.addEventListener('online', function() {
    console.log('Connection restored');
    // Update status indicator
    const statusText = document.querySelector('.status-text');
    if (statusText) {
        statusText.textContent = 'Connection Restored';
        setTimeout(() => {
            statusText.textContent = 'All Systems Operational';
        }, 3000);
    }
});

window.addEventListener('offline', function() {
    console.log('Connection lost');
    // Update status indicator
    const statusText = document.querySelector('.status-text');
    if (statusText) {
        statusText.textContent = 'Connection Lost';
    }
}); 