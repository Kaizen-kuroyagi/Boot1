// Bean Boutique Coffee Shop - Main JavaScript
// Handles modals, search, cart, and other interactive features

// ============= MODAL HANDLING =============
document.addEventListener('DOMContentLoaded', function() {
    // Show modal on first visit
    if (!localStorage.getItem('visited')) {
        showModal();
        localStorage.setItem('visited', 'true');
    }

    const modal = document.getElementById('welcomeModal');
    const closeBtn = document.querySelector('.modal-close');
    const form = document.getElementById('newsletterForm');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for subscribing! Check your email for your 10% discount code.');
            closeModal();
        });
    }

    // Close modal when clicking outside
    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    }

    // ============= SEARCH FUNCTIONALITY =============
    initializeSearch();

    // ============= CART FUNCTIONALITY =============
    initializeCart();

    // ============= SMOOTH SCROLLING =============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ============= MODAL FUNCTIONS =============
function showModal() {
    const modal = document.getElementById('welcomeModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('welcomeModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ============= SEARCH FUNCTIONALITY =============
function initializeSearch() {
    const searchBoxes = document.querySelectorAll('[data-searchable]');
    
    searchBoxes.forEach(section => {
        const searchInput = section.querySelector('[data-search-input]');
        if (!searchInput) return;

        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const items = section.querySelectorAll('[data-searchable-item]');

            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = '';
                    // Highlight matching text
                    if (searchTerm.length > 0) {
                        highlightText(item, searchTerm);
                    } else {
                        removeHighlight(item);
                    }
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function highlightText(element, term) {
    const regex = new RegExp(`(${term})`, 'gi');
    const content = element.innerHTML;
    
    // Remove existing highlights
    removeHighlight(element);
    
    element.innerHTML = content.replace(regex, '<span class="search-highlight">$1</span>');
}

function removeHighlight(element) {
    const highlighted = element.querySelectorAll('.search-highlight');
    highlighted.forEach(el => {
        const parent = el.parentNode;
        while (el.firstChild) {
            parent.insertBefore(el.firstChild, el);
        }
        parent.removeChild(el);
    });
}

// ============= CART FUNCTIONALITY =============
function initializeCart() {
    // Load cart from localStorage
    if (!window.cart) {
        window.cart = JSON.parse(localStorage.getItem('cart')) || [];
    }

    // Add to cart buttons
    document.querySelectorAll('[data-add-cart]').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });

    // Remove from cart
    document.querySelectorAll('[data-remove-cart]').forEach(btn => {
        btn.addEventListener('click', removeFromCart);
    });

    updateCartDisplay();
}

function addToCart(e) {
    e.preventDefault();
    
    const btn = e.target;
    const item = {
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        category: btn.dataset.category
    };

    window.cart.push(item);
    localStorage.setItem('cart', JSON.stringify(window.cart));
    updateCartDisplay();
    
    alert(`${item.name} added to cart!`);
}

function removeFromCart(e) {
    const index = e.target.dataset.index;
    window.cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(window.cart));
    updateCartDisplay();
    
    // Reload cart page if visible
    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        displayCartItems();
    }
}

function updateCartDisplay() {
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge && window.cart.length > 0) {
        cartBadge.textContent = window.cart.length;
        cartBadge.classList.remove('hidden');
    }
}

function displayCartItems() {
    const container = document.getElementById('cartItems');
    if (!container) return;

    if (window.cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty. <a href="coffee.html">Continue shopping</a></p>';
        return;
    }

    let html = '<table><thead><tr><th>Product</th><th>Price</th><th>Action</th></tr></thead><tbody>';
    let total = 0;

    window.cart.forEach((item, index) => {
        html += `
            <tr>
                <td>${item.name}</td>
                <td>MK ${item.price.toFixed(2)}</td>
                <td><button data-remove-cart data-index="${index}" class="button-secondary">Remove</button></td>
            </tr>
        `;
        total += item.price;
    });

    html += '</tbody></table>';
    html += `<h3>Total: MK ${total.toFixed(2)}</h3>`;
    html += '<form id="checkoutForm"><h3>Checkout Information</h3>';
    html += '<div class="form-group"><label>First Name:</label><input type="text" name="firstName" required></div>';
    html += '<div class="form-group"><label>Last Name:</label><input type="text" name="lastName" required></div>';
    html += '<div class="form-group"><label>Email:</label><input type="email" name="email" required></div>';
    html += '<button type="submit" class="button">Complete Order</button></form>';

    container.innerHTML = html;

    // Reattach remove buttons
    document.querySelectorAll('[data-remove-cart]').forEach(btn => {
        btn.addEventListener('click', removeFromCart);
    });

    // Handle checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
}

function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate sending order via email
    const mailtoLink = `mailto:info@beanboutique.com?subject=New Order&body=Name: ${data.firstName} ${data.lastName}%0AEmail: ${data.email}%0A%0AOrder Items:%0A${window.cart.map(item => `${item.name} - MK ${item.price}`).join('%0A')}`;
    
    window.location.href = mailtoLink;
    
    // Clear cart after checkout
    setTimeout(() => {
        window.cart = [];
        localStorage.setItem('cart', JSON.stringify(window.cart));
        alert('Order submitted! We will confirm via email shortly.');
    }, 500);
}

// ============= FORM SUBMISSION FOR WORKSHOPS =============
function handleWorkshopRegistration(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Create mailto link for workshop registration
    const mailtoLink = `mailto:workshops@beanboutique.com?subject=Workshop Registration&body=First Name: ${data.firstName}%0ALast Name: ${data.lastName}%0AEmail: ${data.email}%0AWorkshop: ${data.workshop || 'Not specified'}%0A%0AThank you for registering!`;
    
    window.location.href = mailtoLink;
    alert('Registration submitted! Check your email for confirmation.');
    form.reset();
}

// ============= ATTACH WORKSHOP FORM HANDLERS =============
document.addEventListener('DOMContentLoaded', function() {
    const workshopForms = document.querySelectorAll('[data-workshop-form]');
    workshopForms.forEach(form => {
        form.addEventListener('submit', handleWorkshopRegistration);
    });
});

// ============= UTILITY: LAZY LOAD IMAGES =============
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => observer.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);
