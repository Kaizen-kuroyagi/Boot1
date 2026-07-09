export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
}

// Get cart from localStorage
export function getCart(): CartItem[] {
  const saved = localStorage.getItem('bb-cart');
  if (!saved) return [];
  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

// Save cart to localStorage
export function saveCart(cart: CartItem[]) {
  localStorage.setItem('bb-cart', JSON.stringify(cart));
  updateCartBadge();
}

// Add item to cart
export function addToCart(item: Omit<CartItem, 'quantity'> & { quantity?: number }) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    cart.push({ ...item, quantity: item.quantity || 1 });
  }
  saveCart(cart);
  showToast(`Added ${item.name} to cart!`);
}

// Update cart badge in header
export function updateCartBadge() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    if (count > 0) {
      badge.textContent = String(count);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
}

// Setup simple toast notification system
export function showToast(message: string) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'px-4 py-3 bg-[#151515] border border-white/10 text-[#e5e0d8] font-sans text-xs uppercase tracking-widest shadow-xl flex items-center gap-3 transition-opacity duration-300 pointer-events-auto';
  toast.innerHTML = `
    <span class="text-emerald-500 font-bold">✓</span>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Expose functions globally for HTML onclick handlers
if (typeof window !== 'undefined') {
  (window as any).addToCart = addToCart;
  (window as any).getCart = getCart;
  (window as any).saveCart = saveCart;
  (window as any).updateCartBadge = updateCartBadge;
  
  // Initialize on load
  document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    
    // Bind click handlers to elements with data-add-cart
    document.querySelectorAll('[data-add-cart]').forEach(button => {
      button.addEventListener('click', () => {
        const id = button.getAttribute('data-id') || '';
        const name = button.getAttribute('data-name') || '';
        const price = parseFloat(button.getAttribute('data-price') || '0');
        const category = button.getAttribute('data-category') || '';
        if (id && name) {
          addToCart({ id, name, price, category });
        }
      });
    });
  });
}
