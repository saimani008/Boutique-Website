'use client';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export default function CheckoutPage() {
  const { user, isAuthenticated, addOrder } = useAuthStore();
  const { items, clearCart } = useCartStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  
  // Step 1 Forms
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Summary Logic
  const [isGiftWrapped, setIsGiftWrapped] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');

  // Step 3 Forms
  const [card, setCard] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardError, setCardError] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderIdTracker, setOrderIdTracker] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login?redirect=/checkout');
    } else if (mounted && user) {
      setEmail(user.email || '');
      setPhone(user.phone || '');
      const defaultAddr = user.addresses?.find(a => a.isDefault) || user.addresses?.[0];
      if (defaultAddr) setAddress(defaultAddr.value);
    }
  }, [mounted, isAuthenticated, user, router]);

  if (!mounted || !user) return null;

  const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const total = subtotal + (isGiftWrapped ? 25 : 0);

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center my-32">
        <h1 className="font-serif text-[clamp(2rem,5vw,3rem)] mb-4">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">Add items to your cart before proceeding to checkout.</p>
        <Button onClick={() => router.push('/products')}>Continue Shopping</Button>
      </div>
    );
  }

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "Invalid email format.";
    if (phone.length > 0 && phone.length < parseInt("7")) newErrors.phone = "Phone number is too short.";
    if (address.trim().length < 5) newErrors.address = "Please enter a valid shipping address.";
    
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setStep(3); // Skip step 2 because summary is now on the right
  };

  const handleCardInput = (val: string) => {
    // Only allow numbers and limit to 16
    const cleaned = val.replace(/\D/g, '').substring(0, 16);
    setCard(cleaned);
    if (cleaned.length > 0 && cleaned.length < 16) {
      setCardError("Card number must be 16 digits.");
    } else {
      setCardError("");
    }
  };

  const handlePayment = async () => {
    if (card.length !== 16) {
      setCardError("Please enter a valid 16-digit card number.");
      return;
    }
    
    setIsProcessing(true);
    // Simulate API stripe call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderIdTracker(newOrderId);
    
    addOrder({
      id: newOrderId,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      total,
      status: 'Processing',
      items: items.map(i => ({ name: i.product.name, image: i.product.image }))
    });

    setIsProcessing(false);
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20 px-6 lg:py-32 flex-1 text-center"
      >
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-8">
          <Check className="w-10 h-10 text-emerald-600" />
        </div>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] mb-4">Payment Successful</h1>
        <p className="text-gray-500 max-w-md mb-2">Thank you for your purchase. We have boldly received your order and will safely prepare it for delivery.</p>
        <p className="text-sm font-medium uppercase tracking-widest text-black mb-12 border border-gray-200 px-6 py-2 inline-block">Order ID: {orderIdTracker}</p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
           <Button onClick={() => router.push('/profile')} className="w-full sm:w-auto">Track Your Order</Button>
           <Button variant="outline" onClick={() => router.push('/products')} className="w-full sm:w-auto">Continue Shopping</Button>
        </div>
      </motion.div>
    );
  }

  const steps = ["Shipping", "Payment"];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 xl:px-24 py-10 md:py-20 w-full flex-1">
      <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] mb-12 md:text-left text-center">Checkout</h1>

      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column: Flow Context */}
        <div className="lg:col-span-7">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between relative max-w-sm mx-auto lg:mx-0">
              <div className="absolute top-1/2 left-0 w-full h-px bg-gray-200 -z-10 -translate-y-1/2"></div>
              {steps.map((label, idx) => {
                const stepOrdinal = idx === 0 ? 1 : 3;
                const isActive = step === stepOrdinal;
                const isPast = step > stepOrdinal;
                return (
                  <div key={label} className="flex flex-col items-center bg-white px-4">
                    <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${isActive || isPast ? 'bg-black' : 'bg-gray-300'}`} />
                    <span className={`text-[10px] uppercase tracking-widest mt-4 font-medium transition-colors ${isActive ? 'text-black' : 'text-gray-400'}`}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden min-h-[400px]">
            <AnimatePresence mode="wait">
              {/* STEP 1: SHIPPING */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-2xl mb-8">Contact & Shipping</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full border-b py-3 focus:outline-none transition-colors ${errors.email ? 'border-red-500' : 'border-gray-300 focus:border-black'}`} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Phone Number</label>
                      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={`w-full border-b py-3 focus:outline-none transition-colors ${errors.phone ? 'border-red-500' : 'border-gray-300 focus:border-black'}`} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Shipping details</label>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full border p-4 focus:outline-none transition-colors min-h-[120px] resize-none ${errors.address ? 'border-red-500' : 'border-gray-300 focus:border-black'}`}
                      placeholder="Enter full shipping address..."
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div className="pt-6">
                    <Button onClick={validateStep1} className="w-full" size="lg">Continue Delivery</Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: PAYMENT */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="font-serif text-2xl mb-8">Payment Details</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Card Number</label>
                      <input 
                        type="text" 
                        value={card}
                        onChange={e => handleCardInput(e.target.value)}
                        placeholder="XXXX XXXX XXXX XXXX" 
                        className={`w-full border-b py-3 focus:outline-none font-mono tracking-widest ${cardError ? 'border-red-500 text-red-500 placeholder-red-300' : 'border-gray-300 focus:border-black'}`} 
                      />
                      {cardError && <p className="text-red-500 text-xs mt-1 animate-pulse">{cardError}</p>}
                    </div>
                    <div className="flex gap-6">
                      <div className="flex-1">
                        <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">Expiry</label>
                        <input type="text" value={expiry} onChange={e => setExpiry(e.target.value)} placeholder="MM/YY" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black font-mono tracking-widest" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs uppercase tracking-widest font-medium text-gray-700 mb-2">CVC</label>
                        <input type="text" value={cvc} onChange={e => setCvc(e.target.value)} placeholder="XXX" className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black font-mono tracking-widest" />
                      </div>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row gap-4">
                      <Button variant="outline" onClick={() => setStep(1)} className="w-full sm:w-1/3" disabled={isProcessing} size="lg">Back</Button>
                      <Button onClick={handlePayment} className="w-full sm:w-2/3" disabled={isProcessing || card.length !== 16} size="lg">
                        {isProcessing ? 'Processing secure...' : `Pay $${total.toFixed(2)}`}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Order Summary (Sticky) */}
        <div className="lg:col-span-5 bg-gray-50 border border-gray-100 p-6 md:p-8 self-start lg:sticky lg:top-24 mt-8 lg:mt-0 order-first lg:order-last">
          <h2 className="font-serif text-2xl mb-8">Order Summary</h2>

          <div className="space-y-4 mb-8">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-4 border-b border-gray-200">
                <div className="relative w-16 h-20 shrink-0">
                  <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.product.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.selectedColor} / {item.selectedSize}</p>
                  <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium text-sm">${(item.product.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border border-gray-200 mb-8 overflow-hidden transition-colors hover:border-gray-300 bg-white">
            <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setIsGiftWrapped(!isGiftWrapped)}>
              <div>
                <p className="font-medium text-sm uppercase tracking-widest">Premium Gift Wrap</p>
                <p className="text-xs text-gray-500 mt-1">Signature box and ribbon (+$25.00)</p>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${isGiftWrapped ? 'border-black bg-black' : 'border-gray-300 bg-white'}`}>
                {isGiftWrapped && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>
            
            {isGiftWrapped && (
              <div className="p-4 border-t border-gray-200 animate-in slide-in-from-top-2">
                <label className="block text-[10px] uppercase tracking-widest font-medium text-gray-600 mb-2">Gift Message</label>
                <textarea 
                  value={giftMessage}
                  onChange={e => setGiftMessage(e.target.value)}
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-black text-sm resize-none bg-transparent"
                  placeholder="Add a personalized note..."
                  rows={2}
                />
              </div>
            )}
          </div>

          <div className="space-y-3 mb-6 text-sm text-gray-600">
             <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
             </div>
             {isGiftWrapped && (
               <div className="flex justify-between">
                  <span>Gift Wrap</span>
                  <span>$25.00</span>
               </div>
             )}
             <div className="flex justify-between">
                <span>Shipping</span>
                <span>Complimentary</span>
             </div>
          </div>

          <div className="flex justify-between items-center text-xl font-medium border-t border-gray-200 pt-6">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
