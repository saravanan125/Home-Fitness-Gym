/**
 * Dashboard Functionality
 * Handles tab navigation and simple interactions for User and Admin dashboards.
 */

document.addEventListener('DOMContentLoaded', () => {
    initDashboardTabs();
    initNotificationDismissal();
});

/**
 * Initialize Tab Navigation
 * Looks for [data-tab-target] and toggles corresponding [data-tab-content]
 */
function initDashboardTabs() {
    const tabLinks = document.querySelectorAll('[data-tab-target]');
    const tabContents = document.querySelectorAll('[data-tab-content]');

    if (tabLinks.length === 0) return;

    tabLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all links
            tabLinks.forEach(l => {
                l.classList.remove('bg-primary-50', 'dark:bg-primary-900/20', 'text-primary-600', 'dark:text-primary-400', 'font-medium');
                l.classList.add('text-gray-600', 'dark:text-gray-400');
            });

            // Add active class to clicked link
            link.classList.remove('text-gray-600', 'dark:text-gray-400');
            link.classList.add('bg-primary-50', 'dark:bg-primary-900/20', 'text-primary-600', 'dark:text-primary-400', 'font-medium');

            // Hide all tab contents
            tabContents.forEach(content => {
                content.classList.add('hidden');
            });

            // Show target content
            const targetId = link.getAttribute('data-tab-target');
            const targetContent = document.querySelector(targetId);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }
        });
    });

    // Activate first tab by default if none active
    // const activeLink = document.querySelector('[data-tab-target].bg-primary-50');
    // if (!activeLink && tabLinks.length > 0) {
    //     tabLinks[0].click();
    // }
}

/**
 * Handle Notification Dismissal
 */
function initNotificationDismissal() {
    const dismissButtons = document.querySelectorAll('[data-dismiss]');
    dismissButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.closest('.notification-item');
            if (target) {
                target.style.opacity = '0';
                setTimeout(() => target.remove(), 300);
            }
        });
    });
}
