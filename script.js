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
}

// Update theme toggle icon
function updateThemeToggleIcon() {
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = themeToggle.querySelector('.fa-moon');
    const sunIcon = themeToggle.querySelector('.fa-sun');
    
    if (currentTheme === 'light') {
        moonIcon.style.opacity = '0';
        sunIcon.style.opacity = '1';
    } else {
        moonIcon.style.opacity = '1';
        sunIcon.style.opacity = '0';
    }
}

// URL opening function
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
        }, 800);
    }
    
    // Open URL in new tab
    window.open(url, '_blank');
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initializeTheme();
    
    // Setup theme toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', function(e) {
        e.preventDefault();
        toggleTheme();
    });
    
    // Add keyboard navigation
    setupKeyboardNavigation();
});

// Keyboard navigation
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
                openUrl(url);
            }
        }
        
        // T key to toggle theme
        if (e.key === 't' || e.key === 'T') {
            e.preventDefault();
            toggleTheme();
        }
    });
} 