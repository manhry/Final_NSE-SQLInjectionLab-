// Phone Shop Security Lab — Theme Management
function setTheme(theme) {
    if (theme === 'light') {
        document.documentElement.classList.add('light-mode');
        document.getElementById('themeToggle').textContent = '☀️';
    } else {
        document.documentElement.classList.remove('light-mode');
        document.getElementById('themeToggle').textContent = '🌙';
    }
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const isLight = document.documentElement.classList.contains('light-mode');
    setTheme(isLight ? 'dark' : 'light');
}

// Initialize theme on load
(function() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    // We apply the class immediately to prevent flickering
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light-mode');
    }
    
    // Set matching icon once DOM is ready
    window.addEventListener('DOMContentLoaded', () => {
        const toggleBtn = document.getElementById('themeToggle');
        if (toggleBtn) {
            toggleBtn.textContent = (savedTheme === 'light') ? '☀️' : '🌙';
        }
    });
})();
