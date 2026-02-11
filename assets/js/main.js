/**
 * Handles mobile navigation functionality including
 * menu toggling, overlay interaction, and accessibility.
 * @class
 */
class MobileNav {
    /**
     * Initialize mobile navigation elements.
     * Searches for toggles and the menu container.
     */
    constructor() {
        this.menuToggles = document.querySelectorAll('[data-mobile-menu-toggle]');
        this.mobileMenu = document.querySelector('[data-mobile-menu]');

        // Find overlay (first child) and panel (last child)
        if (this.mobileMenu) {
            this.overlay = this.mobileMenu.querySelector('[data-mobile-overlay]');
            // Find the panel: Try specific class first, then fallback to last child
            this.mobilePanel = this.mobileMenu.querySelector('.bg-white') || this.mobileMenu.lastElementChild;
        }

        if (this.menuToggles.length > 0 && this.mobileMenu) {
            this.init();
        }
    }

    /**
     * Set up event listeners for toggles, overlay, and keyboard.
     */
    init() {
        this.menuToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggle();
            });
        });

        if (this.overlay) {
            this.overlay.addEventListener('click', () => {
                this.close();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    /**
     * Toggle the menu's open/closed state.
     */
    toggle() {
        // Check if explicitly open via style or class
        const isOpen = this.mobileMenu.classList.contains('active') ||
            this.mobileMenu.style.visibility === 'visible';
        isOpen ? this.close() : this.open();
    }

    /**
     * Open the mobile menu.
     * Applies visibility, z-index, and animation classes.
     */
    open() {
        this.mobileMenu.classList.add('active');

        // Force visibility immediately
        this.mobileMenu.style.visibility = 'visible';
        this.mobileMenu.style.opacity = '1';
        this.mobileMenu.style.pointerEvents = 'auto';

        if (this.overlay) {
            this.overlay.classList.add('active');
            this.overlay.style.opacity = '1';
        }

        // Slide in the panel (Force transform)
        if (this.mobilePanel) {
            this.mobilePanel.style.transform = 'translateX(0)';
            // Ensure background color is set in case CSS fails
            this.mobilePanel.style.backgroundColor = getComputedStyle(document.body).getPropertyValue('--bg-primary') || '#ffffff';
        }

        document.body.style.overflow = 'hidden';
    }

    /**
     * Close the mobile menu.
     * Hides elements and restores body scroll.
     */
    close() {
        this.mobileMenu.classList.remove('active');

        // Fade out
        this.mobileMenu.style.opacity = '0';
        this.mobileMenu.style.pointerEvents = 'none';

        if (this.overlay) {
            this.overlay.classList.remove('active');
            this.overlay.style.opacity = '0';
        }

        // Slide out the panel
        if (this.mobilePanel) {
            this.mobilePanel.style.transform = 'translateX(100%)';
        }

        // Wait for transition to finish before hiding layout
        setTimeout(() => {
            if (!this.mobileMenu.classList.contains('active')) {
                this.mobileMenu.style.visibility = 'hidden';
            }
        }, 300);

        document.body.style.overflow = '';
    }
}

// ============================================
// Shopping Cart
// ============================================
/**
 * Manages the shopping cart functionality.
 * Handles adding/removing items, updating local storage, and UI synchronization.
 * @class
 */
class ShoppingCart {
    /**
     * Initialize the shopping cart.
     * Loads data from localStorage and sets up listeners.
     */
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.setupEventListeners();
    }

    /**
     * Attach click listeners for "Add to Cart" and "Remove" buttons.
     * Uses event delegation on the document.
     */
    setupEventListeners() {
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-add-to-cart]')) {
                const btn = e.target.closest('[data-add-to-cart]');
                const productId = btn.dataset.productId;
                const productName = btn.dataset.productName;
                const productPrice = parseFloat(btn.dataset.productPrice);
                const productImage = btn.dataset.productImage;

                this.addToCart({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                });
            }

            // Remove from cart
            if (e.target.closest('[data-remove-from-cart]')) {
                const btn = e.target.closest('[data-remove-from-cart]');
                const productId = btn.dataset.productId;
                this.removeFromCart(productId);
            }
        });
    }

    /**
     * Add a product to the cart.
     * Updates quantity if item exists, otherwise adds new item.
     * @param {Object} product - The product object to add.
     */
    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push(product);
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification('Added to cart!', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.showNotification('Removed from cart', 'info');
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const badges = document.querySelectorAll('[data-cart-count]');
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    getCart() {
        return this.cart;
    }

    getTotalPrice() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    showNotification(message, type = 'info') {
        // Simple notification (can be enhanced with a toast library)
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 ${type === 'success' ? 'bg-green-500' : 'bg-blue-500'
            } text-white animate-fade-in`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ============================================
// Wishlist
// ============================================
/**
 * Manages the wishlist functionality.
 * toggle items, check status, and sync with localStorage.
 * @class
 */
class Wishlist {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.updateWishlistCount();
        this.setupEventListeners();
    }

    /**
     * Attach click listeners for "Toggle Wishlist" buttons.
     */
    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-toggle-wishlist]')) {
                const btn = e.target.closest('[data-toggle-wishlist]');
                const productId = btn.dataset.productId;
                const productName = btn.dataset.productName;
                const productPrice = btn.dataset.productPrice;
                const productImage = btn.dataset.productImage;

                this.toggleWishlist({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    image: productImage
                }, btn);
            }
        });
    }

    /**
     * Toggle a product in/out of the wishlist.
     * Updates button state and shows notification.
     * @param {Object} product - Product to toggle.
     * @param {HTMLElement} btn - The button that triggered the toggle.
     */
    toggleWishlist(product, btn) {
        const index = this.wishlist.findIndex(item => item.id === product.id);

        if (index > -1) {
            this.wishlist.splice(index, 1);
            btn.classList.remove('active');
            this.showNotification('Removed from wishlist', 'info');
        } else {
            this.wishlist.push(product);
            btn.classList.add('active');
            this.showNotification('Added to wishlist!', 'success');
        }

        this.saveWishlist();
        this.updateWishlistCount();
    }

    saveWishlist() {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    }

    updateWishlistCount() {
        const count = this.wishlist.length;
        const badges = document.querySelectorAll('[data-wishlist-count]');
        badges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    isInWishlist(productId) {
        return this.wishlist.some(item => item.id === productId);
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 ${type === 'success' ? 'bg-green-500' : 'bg-blue-500'
            } text-white animate-fade-in`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// ============================================
// Product Comparison
// ============================================
/**
 * Manages product comparison functionality.
 * Allows comparing up to 4 products.
 * @class
 */
class ProductComparison {
    constructor() {
        this.compareList = JSON.parse(localStorage.getItem('compareList')) || [];
        this.maxCompare = 4;
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('[data-toggle-compare]')) {
                const btn = e.target.closest('[data-toggle-compare]');
                const productId = btn.dataset.productId;
                this.toggleCompare(productId, btn);
            }
        });
    }

    toggleCompare(productId, btn) {
        const index = this.compareList.indexOf(productId);

        if (index > -1) {
            this.compareList.splice(index, 1);
            btn.classList.remove('active');
        } else {
            if (this.compareList.length >= this.maxCompare) {
                alert(`You can compare up to ${this.maxCompare} products at a time.`);
                return;
            }
            this.compareList.push(productId);
            btn.classList.add('active');
        }

        localStorage.setItem('compareList', JSON.stringify(this.compareList));
    }
}

// ============================================
// Accordion Component
// ============================================
class Accordion {
    constructor(element) {
        this.accordion = element;
        this.items = this.accordion.querySelectorAll('[data-accordion-item]');
        this.init();
    }

    init() {
        this.items.forEach((item, index) => {
            const trigger = item.querySelector('[data-accordion-trigger]');
            const content = item.querySelector('[data-accordion-content]');

            trigger.addEventListener('click', () => {
                this.toggle(item, content);
            });
        });
    }

    toggle(item, content) {
        const isActive = item.classList.contains('active');

        // Close all items (for single-open mode)
        this.items.forEach(i => {
            i.classList.remove('active');
            const c = i.querySelector('[data-accordion-content]');
            c.style.maxHeight = null;
        });

        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    }
}

// ============================================
// Tabs Component
// ============================================
class Tabs {
    constructor(element) {
        this.tabsContainer = element;
        this.triggers = this.tabsContainer.querySelectorAll('[data-tab-trigger]');
        // Look for panels globally since they are not children of the tab list
        this.panels = document.querySelectorAll('[data-tab-panel]');
        this.init();
    }

    init() {
        this.triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const targetId = trigger.dataset.tabTrigger;
                this.showTab(targetId);
            });
        });
    }

    showTab(targetId) {
        // Hide all panels
        this.panels.forEach(panel => {
            panel.classList.add('hidden');
        });

        // Remove active from all triggers in this container
        this.triggers.forEach(trigger => {
            trigger.classList.remove('active', 'border-primary-500', 'text-primary-600');
            trigger.classList.add('border-transparent', 'text-gray-500');
        });

        // Show target panel
        const targetPanel = document.querySelector(`[data-tab-panel="${targetId}"]`);
        if (targetPanel) {
            targetPanel.classList.remove('hidden');
        }

        // Activate clicked trigger
        const activeTrigger = this.tabsContainer.querySelector(`[data-tab-trigger="${targetId}"]`);
        if (activeTrigger) {
            activeTrigger.classList.add('active', 'border-primary-500', 'text-primary-600');
            activeTrigger.classList.remove('border-transparent', 'text-gray-500');
        }
    }
}

// ============================================
// Modal Component
// ============================================
class Modal {
    constructor(modalId) {
        this.modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (!this.modal) return;

        this.closeButtons = this.modal.querySelectorAll('[data-modal-close]');
        this.init();
    }

    init() {
        this.closeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.close());
        });

        // Close on overlay click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) this.close();
        });
    }

    open() {
        this.modal.classList.remove('hidden');
        this.modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.add('hidden');
        this.modal.classList.remove('flex');
        document.body.style.overflow = '';
    }

    isOpen() {
        return !this.modal.classList.contains('hidden');
    }
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Form Validation
// ============================================
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');

            // Add error message
            let error = input.parentElement.querySelector('.error-message');
            if (!error) {
                error = document.createElement('span');
                error.className = 'error-message text-red-500 text-sm mt-1';
                error.textContent = 'This field is required';
                input.parentElement.appendChild(error);
            }
        } else {
            input.classList.remove('border-red-500');
            const error = input.parentElement.querySelector('.error-message');
            if (error) error.remove();
        }
    });

    return isValid;
}

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize components
    new MobileNav();
    window.cart = new ShoppingCart();
    window.wishlist = new Wishlist();
    window.comparison = new ProductComparison();

    // Initialize accordions
    document.querySelectorAll('[data-accordion]').forEach(accordion => {
        new Accordion(accordion);
    });

    // Initialize tabs
    document.querySelectorAll('[data-tabs]').forEach(tabs => {
        new Tabs(tabs);
    });

    // Initialize modals
    document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.dataset.modalTrigger;
            const modal = new Modal(modalId);
            modal.open();
        });
    });

    // Initialize smooth scroll
    initSmoothScroll();

    // Form validation on submit
    document.querySelectorAll('form[data-validate]').forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    const navbar = document.querySelector('[data-navbar]');

    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }
});

// ============================================
// Flash Sale Countdown Timer
// ============================================
function initCountdown() {
    const hoursEl = document.getElementById('countdown-hours');
    const minutesEl = document.getElementById('countdown-minutes');
    const secondsEl = document.getElementById('countdown-seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    // Set countdown to 24 hours from now
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endTime - now;

        if (distance < 0) {
            // Countdown finished - reset to 24 hours
            const newEndTime = new Date().getTime() + (24 * 60 * 60 * 1000);
            initCountdown();
            return;
        }

        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Update immediately
    updateCountdown();

    // Update every second
    setInterval(updateCountdown, 1000);
}

// Initialize countdown when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCountdown);
} else {
    initCountdown();
}

