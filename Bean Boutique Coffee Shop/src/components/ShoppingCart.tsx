import React, { useState } from 'react';
import { ShoppingCart as CartIcon, Trash2, ArrowRight, Minus, Plus, CreditCard, ShieldCheck, CheckCircle, FileText, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface ShoppingCartProps {
  cart: CartItem[];
  promoCodes: string[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onNavigate: (view: string) => void;
}

export default function ShoppingCart({
  cart,
  promoCodes,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
}: ShoppingCartProps) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [activePromos, setActivePromos] = useState<string[]>(promoCodes);
  const [promoError, setPromoError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [invoiceReceipt, setInvoiceReceipt] = useState<any | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Apply 10% discount if code BEANWELCOME exists
  const hasWelcomePromo = activePromos.includes('BEANWELCOME');
  const discountAmount = hasWelcomePromo ? subtotal * 0.1 : 0;
  
  const estimatedTax = (subtotal - discountAmount) * 0.08; // 8% sales tax
  const estimatedShipping = subtotal > 50 || subtotal === 0 ? 0 : 5.99; // Free shipping on orders over $50
  const totalCost = subtotal - discountAmount + estimatedTax + estimatedShipping;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'BEANWELCOME') {
      if (activePromos.includes('BEANWELCOME')) {
        setPromoError('Promo code has already been applied.');
      } else {
        setActivePromos([...activePromos, 'BEANWELCOME']);
        setPromoInput('');
        setPromoError('');
      }
    } else {
      setPromoError('Invalid promo code. Try using "BEANWELCOME".');
    }
  };

  const handleProcessCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardName.trim() || !cardNumber.trim() || !cardExpiry.trim() || !cardCvv.trim()) return;

    setIsProcessing(true);

    setTimeout(() => {
      const orderNumber = `BB-${Math.floor(100000 + Math.random() * 900000)}`;
      const completedInvoice = {
        orderNumber,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        items: [...cart],
        subtotal,
        discount: discountAmount,
        tax: estimatedTax,
        shipping: estimatedShipping,
        total: totalCost,
        cardBrand: 'Visa Sandbox',
        cardLast4: cardNumber.trim().slice(-4) || '4242'
      };

      setInvoiceReceipt(completedInvoice);
      setIsProcessing(false);
      setShowCheckout(false);
      onClearCart(); // Clears shopping cart local storage state
    }, 2000);
  };

  const handleDownloadInvoice = () => {
    if (!invoiceReceipt) return;

    const receiptContent = `========================================
           BEAN BOUTIQUE COFFEE SHOP
                 INVOICE RECEIPT
========================================
Order Reference: ${invoiceReceipt.orderNumber}
Date: ${invoiceReceipt.date}
Payment: ${invoiceReceipt.cardBrand} Ending in ${invoiceReceipt.cardLast4}
========================================
ITEMS ORDERED:
${invoiceReceipt.items.map((it: any) => `- ${it.name} (${it.detail || 'Standard'}) x${it.quantity} @ $${it.price.toFixed(2)}`).join('\n')}
========================================
Subtotal: $${invoiceReceipt.subtotal.toFixed(2)}
Welcome Discount (10%): -$${invoiceReceipt.discount.toFixed(2)}
Estimated Tax (8%): $${invoiceReceipt.tax.toFixed(2)}
Shipping & Handling: ${invoiceReceipt.shipping === 0 ? 'FREE' : `$${invoiceReceipt.shipping.toFixed(2)}`}
----------------------------------------
TOTAL PAID: $${invoiceReceipt.total.toFixed(2)}
========================================
Thank you for supporting sustainable micro-lot farmers!
========================================`;

    const dataUri = 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptContent);
    const downloadLink = document.createElement('a');
    downloadLink.setAttribute('href', dataUri);
    downloadLink.setAttribute('download', `bean_boutique_invoice_${invoiceReceipt.orderNumber}.txt`);
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
  };

  return (
    <div className="space-y-8 pb-16" id="shopping-cart-view">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest font-mono">
          Your Selections
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Shopping Cart Portal
        </h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          Review your boutique coffee beans and curated hardware selections below before proceeding to our secure sandbox transaction gateway.
        </p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif font-semibold text-stone-800 text-lg border-b border-stone-100 pb-3 flex items-center gap-2">
              <CartIcon className="w-5 h-5 text-amber-700" />
              Cart Items ({cart.length})
            </h3>

            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-stone-200/85 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-amber-700/10 transition-colors"
                >
                  {/* Photo & description */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover border border-stone-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-[10px] font-bold font-mono text-stone-400 uppercase">
                        {item.itemType}
                      </span>
                      <h4 className="font-serif font-semibold text-stone-800 text-sm leading-snug">
                        {item.name}
                      </h4>
                      {item.detail && (
                        <span className="text-[10px] font-medium text-amber-800 font-mono bg-amber-50 border border-amber-100/40 px-1.5 py-0.5 rounded-md mt-1 inline-block">
                          {item.detail}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-3 sm:pt-0">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-600 cursor-pointer border border-stone-200"
                        title="Reduce Quantity"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-xs font-bold text-stone-800 w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 rounded-lg bg-stone-50 hover:bg-stone-100 text-stone-600 cursor-pointer border border-stone-200"
                        title="Add Quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-xs font-bold text-stone-800 block">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-stone-400 block font-mono">
                        ${item.price.toFixed(2)} each
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-stone-400 hover:text-red-600 p-1 cursor-pointer transition-colors"
                      title="Delete Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Order Summary panel */}
          <div className="space-y-6">
            <div className="bg-white border border-stone-200/80 p-5 md:p-6 rounded-2xl shadow-xs">
              <h3 className="font-serif font-semibold text-stone-800 text-base border-b border-stone-100 pb-3">Order Summary</h3>

              {/* Promo input code form */}
              <form onSubmit={handleApplyPromo} className="py-4 border-b border-stone-100 space-y-2">
                <label htmlFor="promo-code-input" className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono">Do you have a promo code?</label>
                <div className="flex gap-2">
                  <input
                    id="promo-code-input"
                    type="text"
                    placeholder="BEANWELCOME"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-stone-50 border border-stone-200 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-amber-800 uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-stone-800 hover:bg-stone-900 text-white font-semibold py-1.5 px-3 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[10px] text-red-600 font-medium">{promoError}</p>}
                {hasWelcomePromo && (
                  <p className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 font-mono">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Promo code **BEANWELCOME** active!
                  </p>
                )}
              </form>

              {/* pricing breakdown row list */}
              <div className="space-y-3 py-4 text-xs text-stone-600 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono text-stone-800">${subtotal.toFixed(2)}</span>
                </div>
                {hasWelcomePromo && (
                  <div className="flex justify-between text-emerald-700">
                    <span>10% Welcome Discount:</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8%):</span>
                  <span className="font-mono text-stone-800">${estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping & Handling:</span>
                  <span className="font-mono text-stone-800">
                    {estimatedShipping === 0 ? (
                      <span className="text-emerald-700 font-bold">FREE SHIPPING</span>
                    ) : (
                      `$${estimatedShipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                {estimatedShipping > 0 && (
                  <p className="text-[9px] text-stone-400 text-right leading-tight font-mono">
                    Add ${(50 - subtotal).toFixed(2)} more of craft items to unlock free shipping!
                  </p>
                )}

                <div className="flex justify-between border-t border-stone-100 pt-3 text-sm font-bold text-stone-800">
                  <span>Grand Total:</span>
                  <span className="font-mono text-amber-800 text-base">${totalCost.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md mt-4"
              >
                <span>Proceed to Sandbox Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center max-w-sm mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
            <CartIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-stone-800 text-lg">Your Cart is Empty</h3>
            <p className="text-stone-500 text-xs mt-1">Looks like you haven\'t added any single-origins or premium gear to your basket yet.</p>
          </div>
          <button
            onClick={() => onNavigate('coffee')}
            className="bg-amber-800 hover:bg-amber-950 text-white font-semibold py-2 px-5 rounded-xl text-xs transition-colors cursor-pointer block mx-auto"
          >
            Shop Coffee Catalog
          </button>
        </div>
      )}

      {/* Checkout Sandbox Dialog Modal */}
      <AnimatePresence>
        {showCheckout && (
          <div className="fixed inset-0 bg-stone-950/80 flex items-center justify-center p-4 z-50 overflow-y-auto" id="checkout-payment-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#fdfbf7] max-w-md w-full rounded-3xl border border-stone-200 p-6 relative overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setShowCheckout(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                title="Cancel Checkout"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleProcessCheckout} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-amber-800 font-mono uppercase tracking-widest block">Checkout Portal</span>
                  <h3 className="text-xl font-serif font-bold text-stone-800">Secure Payment Sandbox</h3>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    This is an educational transaction sandbox. Do NOT input actual sensitive credit card numbers.
                  </p>
                </div>

                {/* Subtotal review */}
                <div className="bg-stone-50 border border-stone-100 p-3 rounded-xl flex justify-between items-center text-xs font-mono">
                  <span className="font-semibold text-stone-700">Total Charged Amount:</span>
                  <span className="font-bold text-amber-800 text-sm">${totalCost.toFixed(2)}</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label htmlFor="card-name-input" className="block text-xs font-semibold text-stone-600 mb-1 font-mono">Cardholder Full Name</label>
                    <input
                      id="card-name-input"
                      type="text"
                      placeholder="Jane Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-white border border-stone-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-800 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="card-number-input" className="block text-xs font-semibold text-stone-600 mb-1 font-mono">Card Number (Sandbox Mode)</label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                      <input
                        id="card-number-input"
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-amber-800 font-mono"
                        maxLength={19}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="card-expiry-input" className="block text-xs font-semibold text-stone-600 mb-1 font-mono">Expiry MM/YY</label>
                      <input
                        id="card-expiry-input"
                        type="text"
                        placeholder="12/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-800 font-mono text-center"
                        maxLength={5}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv-input" className="block text-xs font-semibold text-stone-600 mb-1 font-mono">CVV Security</label>
                      <input
                        id="card-cvv-input"
                        type="text"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white border border-stone-200 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-amber-800 font-mono text-center"
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center gap-2.5 text-[10px] text-emerald-800 font-mono leading-tight">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span>Data is stored exclusively inside your local storage cache. We strictly adhere to GDPR standard compliance.</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-stone-400 border-t-white rounded-full animate-spin"></div>
                      <span>Authorizing Sandbox Token...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Process payment of ${totalCost.toFixed(2)}</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Invoice Receipt Success screen */}
      <AnimatePresence>
        {invoiceReceipt && (
          <div className="fixed inset-0 bg-stone-950/80 flex items-center justify-center p-4 z-50 overflow-y-auto" id="checkout-invoice-modal">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#fdfbf7] max-w-md w-full rounded-3xl border border-stone-200 p-6 relative overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setInvoiceReceipt(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                title="Close Receipt"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mx-auto">
                  <CheckCircle className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-stone-800">Order Placed Successfully!</h4>
                  <p className="text-stone-500 text-xs mt-1">Your sandbox payment has been processed and validated.</p>
                </div>

                {/* Structured Invoice box */}
                <div className="bg-white border border-stone-200 p-4 rounded-xl text-left text-xs font-mono space-y-2.5 text-stone-600 shadow-sm">
                  <div className="flex justify-between font-bold text-stone-800 border-b border-stone-100 pb-2">
                    <span>INVOICE RECEIPT</span>
                    <span>{invoiceReceipt.orderNumber}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-sans block uppercase">Date Processed:</span>
                    <span className="text-stone-800 block">{invoiceReceipt.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-sans block uppercase">Purchased Items:</span>
                    <div className="space-y-1 mt-1 max-h-[100px] overflow-y-auto pr-1">
                      {invoiceReceipt.items.map((it: any) => (
                        <div key={it.id} className="flex justify-between items-baseline text-stone-800">
                          <span className="truncate mr-4">{it.name} x{it.quantity}</span>
                          <span>${(it.price * it.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-stone-100 pt-2 space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${invoiceReceipt.subtotal.toFixed(2)}</span>
                    </div>
                    {invoiceReceipt.discount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>10% Welcome Discount:</span>
                        <span>-${invoiceReceipt.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Sales Tax (8%):</span>
                      <span>${invoiceReceipt.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span>{invoiceReceipt.shipping === 0 ? 'FREE' : `$${invoiceReceipt.shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-100 pt-2 font-bold text-amber-800 text-sm">
                      <span>Total Paid:</span>
                      <span>${invoiceReceipt.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Download and Shop Options */}
                <div className="space-y-2.5">
                  <button
                    onClick={handleDownloadInvoice}
                    className="w-full bg-amber-800 hover:bg-amber-950 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Invoice Receipt (.txt)</span>
                  </button>

                  <button
                    onClick={() => {
                      setInvoiceReceipt(null);
                      onNavigate('coffee');
                    }}
                    className="w-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold py-2 px-4 rounded-xl text-xs transition-colors block cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
