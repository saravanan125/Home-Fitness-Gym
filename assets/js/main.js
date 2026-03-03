/**
 * Mobile Navigation Logic
 */
class MobileNav {
    constructor() {
        this.menuToggles = document.querySelectorAll('[data-mobile-menu-toggle]');
        this.mobileMenu = document.querySelector('[data-mobile-menu]');

        if (this.mobileMenu) {
            this.overlay = this.mobileMenu.querySelector('[data-mobile-overlay]');
            this.mobilePanel = this.mobileMenu.querySelector('.bg-white') || this.mobileMenu.lastElementChild;
        }

        if (this.menuToggles.length > 0 && this.mobileMenu) {
            this.init();
        }
    }

    init() {
        this.menuToggles.forEach(toggle => {
            toggle.addEventListener('click', (event) => {
                event.preventDefault();
                this.toggle();
            });
        });

        if (this.overlay) {
            this.overlay.addEventListener('click', () => {
                this.close();
            });
        }

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') this.close();
        });
    }

    toggle() {
        const isOpen = this.mobileMenu.classList.contains('active') ||
            this.mobileMenu.style.visibility === 'visible';
        isOpen ? this.close() : this.open();
    }

    open() {
        this.mobileMenu.classList.add('active');
        this.mobileMenu.style.visibility = 'visible';
        this.mobileMenu.style.opacity = '1';
        this.mobileMenu.style.pointerEvents = 'auto';

        if (this.overlay) {
            this.overlay.classList.add('active');
            this.overlay.style.opacity = '1';
        }

        if (this.mobilePanel) {
            this.mobilePanel.style.transform = 'translateX(0)';
            this.mobilePanel.style.backgroundColor = getComputedStyle(document.body).getPropertyValue('--bg-primary') || '#ffffff';
        }

        document.body.style.overflow = 'hidden';
    }

    close() {
        this.mobileMenu.classList.remove('active');
        this.mobileMenu.style.opacity = '0';
        this.mobileMenu.style.pointerEvents = 'none';

        if (this.overlay) {
            this.overlay.classList.remove('active');
            this.overlay.style.opacity = '0';
        }

        if (this.mobilePanel) {
            this.mobilePanel.style.transform = 'translateX(100%)';
        }

        setTimeout(() => {
            if (!this.mobileMenu.classList.contains('active')) {
                this.mobileMenu.style.visibility = 'hidden';
            }
        }, 300);

        document.body.style.overflow = '';
    }
}

/**
 * Shopping Cart Logic
 */
class ShoppingCart {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.updateCartCount();
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('click', (event) => {
            const addToCartBtn = event.target.closest('[data-add-to-cart]');
            if (addToCartBtn) {
                const product = {
                    id: addToCartBtn.dataset.productId,
                    name: addToCartBtn.dataset.productName,
                    price: parseFloat(addToCartBtn.dataset.productPrice),
                    image: addToCartBtn.dataset.productImage,
                    quantity: 1
                };
                this.addToCart(product);
            }

            const removeFromCartBtn = event.target.closest('[data-remove-from-cart]');
            if (removeFromCartBtn) {
                this.removeFromCart(removeFromCartBtn.dataset.productId);
            }
        });
    }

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

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-500' : 'bg-blue-500';
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 ${bgColor} text-white animate-fade-in`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

/**
 * Wishlist Logic
 */
class Wishlist {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.updateWishlistCount();
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('click', (event) => {
            const toggleBtn = event.target.closest('[data-toggle-wishlist]');
            if (toggleBtn) {
                const product = {
                    id: toggleBtn.dataset.productId,
                    name: toggleBtn.dataset.productName,
                    price: toggleBtn.dataset.productPrice,
                    image: toggleBtn.dataset.productImage
                };
                this.toggleWishlist(product, toggleBtn);
            }
        });
    }

    toggleWishlist(product, button) {
        const index = this.wishlist.findIndex(item => item.id === product.id);

        if (index > -1) {
            this.wishlist.splice(index, 1);
            button.classList.remove('active');
            this.showNotification('Removed from wishlist', 'info');
        } else {
            this.wishlist.push(product);
            button.classList.add('active');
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

    showNotification(message, type) {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-500' : 'bg-blue-500';
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 ${bgColor} text-white animate-fade-in`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

/**
 * Product Comparison Logic
 */
class ProductComparison {
    constructor() {
        this.compareList = JSON.parse(localStorage.getItem('compareList')) || [];
        this.maxCompare = 4;
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('click', (event) => {
            const toggleBtn = event.target.closest('[data-toggle-compare]');
            if (toggleBtn) {
                this.toggleCompare(toggleBtn.dataset.productId, toggleBtn);
            }
        });
    }

    toggleCompare(productId, button) {
        const index = this.compareList.indexOf(productId);

        if (index > -1) {
            this.compareList.splice(index, 1);
            button.classList.remove('active');
        } else {
            if (this.compareList.length >= this.maxCompare) {
                alert(`You can compare up to ${this.maxCompare} products at a time.`);
                return;
            }
            this.compareList.push(productId);
            button.classList.add('active');
        }

        localStorage.setItem('compareList', JSON.stringify(this.compareList));
    }
}

/**
 * Accordion Component
 */
class Accordion {
    constructor(element) {
        this.accordion = element;
        this.items = this.accordion.querySelectorAll('[data-accordion-item]');
        this.init();
    }

    init() {
        this.items.forEach((accordionItem) => {
            const trigger = accordionItem.querySelector('[data-accordion-trigger]');
            const content = accordionItem.querySelector('[data-accordion-content]');

            trigger.addEventListener('click', () => {
                this.toggle(accordionItem, content);
            });
        });
    }

    toggle(item, content) {
        const isActive = item.classList.contains('active');

        this.items.forEach(i => {
            i.classList.remove('active');
            const c = i.querySelector('[data-accordion-content]');
            c.style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    }
}

/**
 * Tabs Component
 */
class Tabs {
    constructor(element) {
        this.tabsContainer = element;
        this.triggers = this.tabsContainer.querySelectorAll('[data-tab-trigger]');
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
        this.panels.forEach(panel => panel.classList.add('hidden'));

        this.triggers.forEach(trigger => {
            trigger.classList.remove('active', 'border-primary-500', 'text-primary-600');
            trigger.classList.add('border-transparent', 'text-gray-500');
        });

        const targetPanel = document.querySelector(`[data-tab-panel="${targetId}"]`);
        if (targetPanel) targetPanel.classList.remove('hidden');

        const activeTrigger = this.tabsContainer.querySelector(`[data-tab-trigger="${targetId}"]`);
        if (activeTrigger) {
            activeTrigger.classList.add('active', 'border-primary-500', 'text-primary-600');
            activeTrigger.classList.remove('border-transparent', 'text-gray-500');
        }
    }
}

/**
 * Modal Component
 */
class Modal {
    constructor(modalId) {
        this.modal = document.querySelector(`[data-modal="${modalId}"]`);
        if (!this.modal) return;

        this.closeButtons = this.modal.querySelectorAll('[data-modal-close]');
        this.init();
    }

    init() {
        this.closeButtons.forEach(closeBtn => {
            closeBtn.addEventListener('click', () => this.close());
        });

        this.modal.addEventListener('click', (event) => {
            if (event.target === this.modal) this.close();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.isOpen()) this.close();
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

/**
 * Smooth Scroll
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            event.preventDefault();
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

/**
 * Form Validation
 */
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('border-red-500');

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

/**
 * Initialization
 */
document.addEventListener('DOMContentLoaded', () => {
    new MobileNav();
    window.cart = new ShoppingCart();
    window.wishlist = new Wishlist();
    window.comparison = new ProductComparison();

    document.querySelectorAll('[data-accordion]').forEach(accordion => new Accordion(accordion));
    document.querySelectorAll('[data-tabs]').forEach(tabs => new Tabs(tabs));

    document.querySelectorAll('[data-modal-trigger]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modal = new Modal(trigger.dataset.modalTrigger);
            modal.open();
        });
    });

    initSmoothScroll();

    document.querySelectorAll('form[data-validate]').forEach(form => {
        form.addEventListener('submit', (event) => {
            if (!validateForm(form)) {
                event.preventDefault();
            }
        });
    });

    const navbar = document.querySelector('[data-navbar]');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
});

/**
 * Countdown Timer
 */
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

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCountdown);
} else {
    initCountdown();
}
