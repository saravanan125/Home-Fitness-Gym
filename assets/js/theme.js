/**
 * Theme Manager - Dark/Light Mode & RTL Support
 * Handles theme switching and persistence
 */

class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.direction = localStorage.getItem('direction') || 'ltr';
        this.init();
    }

    init() {
        // Apply saved theme
        this.applyTheme(this.theme);
        this.applyDirection(this.direction);

        // Set up event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Theme toggle buttons
        const themeToggles = document.querySelectorAll('[data-theme-toggle]');
        themeToggles.forEach(toggle => {
            toggle.addEventListener('click', () => this.toggleTheme());
        });

        // RTL toggle buttons
        const rtlToggles = document.querySelectorAll('[data-rtl-toggle]');
        rtlToggles.forEach(toggle => {
            toggle.addEventListener('click', () => this.toggleDirection());
        });
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.theme);
        localStorage.setItem('theme', this.theme);

        // Dispatch custom event for other components
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: this.theme } }));
    }

    applyTheme(theme) {
        // Use Tailwind's dark mode class
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        // Also set data-theme attribute for custom CSS
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcons(theme);
    }

    updateThemeIcons(theme) {
        const sunIcons = document.querySelectorAll('[data-theme-icon="sun"]');
        const moonIcons = document.querySelectorAll('[data-theme-icon="moon"]');

        if (theme === 'dark') {
            sunIcons.forEach(icon => icon.classList.remove('hidden'));
            moonIcons.forEach(icon => icon.classList.add('hidden'));
        } else {
            sunIcons.forEach(icon => icon.classList.add('hidden'));
            moonIcons.forEach(icon => icon.classList.remove('hidden'));
        }
    }

    toggleDirection() {
        this.direction = this.direction === 'ltr' ? 'rtl' : 'ltr';
        this.applyDirection(this.direction);
        localStorage.setItem('direction', this.direction);
    }

    applyDirection(direction) {
        document.documentElement.setAttribute('dir', direction);
        document.body.setAttribute('dir', direction);
    }

    getTheme() {
        return this.theme;
    }

    getDirection() {
        return this.direction;
    }
}

// Initialize theme manager when DOM is ready
let themeManager;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        themeManager = new ThemeManager();
    });
} else {
    themeManager = new ThemeManager();
}

// Export for use in other scripts
window.ThemeManager = ThemeManager;
window.themeManager = themeManager;
