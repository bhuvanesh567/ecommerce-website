'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon, INITIAL_PRODUCTS, INITIAL_COUPONS } from '@/lib/mockDb';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  chatMessages: { id: string; sender: 'user' | 'assistant'; text: string; timestamp: Date }[];
  isChatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  toasts: { id: string; message: string; type: 'success' | 'info' | 'error' }[];
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Product management (Admin)
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  
  // Cart management
  addToCart: (product: Product, quantity: number, size?: string, color?: string) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  getCartSubtotal: () => number;
  getCartDiscount: () => number;
  getCartTotal: () => number;

  // Wishlist management
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders management
  createOrder: (name: string, email: string, shippingAddress: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Coupons management (Admin)
  addCoupon: (coupon: Coupon) => { success: boolean; message: string };
  deleteCoupon: (code: string) => void;

  // Chat/Concierge management
  sendChatMessage: (text: string) => void;
  clearChat: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isChatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ id: string; sender: 'user' | 'assistant'; text: string; timestamp: Date }[]>([]);
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error' }[]>([]);

  // Load state from localStorage on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const localProducts = localStorage.getItem('luxora_products');
      if (localProducts) {
        setProducts(JSON.parse(localProducts));
      } else {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem('luxora_products', JSON.stringify(INITIAL_PRODUCTS));
      }

      const localCart = localStorage.getItem('luxora_cart');
      if (localCart) setCart(JSON.parse(localCart));

      const localWishlist = localStorage.getItem('luxora_wishlist');
      if (localWishlist) setWishlist(JSON.parse(localWishlist));

      const localOrders = localStorage.getItem('luxora_orders');
      if (localOrders) setOrders(JSON.parse(localOrders));

      const localCoupons = localStorage.getItem('luxora_coupons');
      if (localCoupons) {
        setCoupons(JSON.parse(localCoupons));
      } else {
        setCoupons(INITIAL_COUPONS);
        localStorage.setItem('luxora_coupons', JSON.stringify(INITIAL_COUPONS));
      }

      const initialMessages = [
        {
          id: 'welcome',
          sender: 'assistant' as const,
          text: 'Welcome to Luxora Concierge. I am your personal shopping guide. How may I assist you with our curated collection today?',
          timestamp: new Date(),
        },
      ];
      const localChat = localStorage.getItem('luxora_chat');
      if (localChat) {
        interface SerializedMessage {
          id: string;
          sender: 'user' | 'assistant';
          text: string;
          timestamp: string | Date;
        }
        const parsed = JSON.parse(localChat) as SerializedMessage[];
        setChatMessages(parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })));
      } else {
        setChatMessages(initialMessages);
        localStorage.setItem('luxora_chat', JSON.stringify(initialMessages));
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Sync state functions
  const saveProducts = (updated: Product[]) => {
    setProducts(updated);
    localStorage.setItem('luxora_products', JSON.stringify(updated));
  };

  const saveCart = (updated: CartItem[]) => {
    setCart(updated);
    localStorage.setItem('luxora_cart', JSON.stringify(updated));
  };

  const saveWishlist = (updated: Product[]) => {
    setWishlist(updated);
    localStorage.setItem('luxora_wishlist', JSON.stringify(updated));
  };

  const saveOrders = (updated: Order[]) => {
    setOrders(updated);
    localStorage.setItem('luxora_orders', JSON.stringify(updated));
  };

  const saveCoupons = (updated: Coupon[]) => {
    setCoupons(updated);
    localStorage.setItem('luxora_coupons', JSON.stringify(updated));
  };

  const saveChatMessages = (updated: typeof chatMessages) => {
    setChatMessages(updated);
    localStorage.setItem('luxora_chat', JSON.stringify(updated));
  };

  // Product actions
  const addProduct = (p: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => {
    const newProduct: Product = {
      ...p,
      id: 'p-' + Date.now(),
      rating: 5.0,
      reviewsCount: 0,
    };
    saveProducts([...products, newProduct]);
  };

  const updateProduct = (p: Product) => {
    const updated = products.map((item) => (item.id === p.id ? p : item));
    saveProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((item) => item.id !== id);
    saveProducts(updated);
  };

  // Cart actions
  const addToCart = (product: Product, quantity: number, size?: string, color?: string) => {
    const existingIndex = cart.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedSize === size &&
        item.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      saveCart(updated);
    } else {
      saveCart([...cart, { product, quantity, selectedSize: size, selectedColor: color }]);
    }
    addToast(`Added ${quantity}x ${product.name} to bag.`, 'success');
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    const itemToRemove = cart.find(
      (item) =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor === color
    );
    const updated = cart.filter(
      (item) =>
        !(
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor === color
        )
    );
    saveCart(updated);
    if (itemToRemove) {
      addToast(`Removed ${itemToRemove.product.name} from bag.`, 'info');
    }
  };

  const updateCartQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
    const updated = cart.map((item) => {
      if (
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor === color
      ) {
        return { ...item, quantity: Math.max(1, quantity) };
      }
      return item;
    });
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (found) {
      setAppliedCoupon(found);
      addToast(`Coupon '${found.code}' applied!`, 'success');
      return { success: true, message: `Coupon '${found.code}' applied successfully! (${found.discountPercentage}% off)` };
    }
    addToast('Invalid coupon code.', 'error');
    return { success: false, message: 'Invalid or expired coupon code.' };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const getCartSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartDiscount = () => {
    if (!appliedCoupon) return 0;
    const subtotal = getCartSubtotal();
    return Math.round((subtotal * appliedCoupon.discountPercentage) / 100);
  };

  const getCartTotal = () => {
    return getCartSubtotal() - getCartDiscount();
  };

  // Wishlist actions
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      saveWishlist(wishlist.filter((item) => item.id !== product.id));
      addToast(`Removed ${product.name} from wishlist.`, 'info');
    } else {
      saveWishlist([...wishlist, product]);
      addToast(`Added ${product.name} to wishlist.`, 'success');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Order actions
  const createOrder = (name: string, email: string, shippingAddress: string) => {
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const total = getCartTotal();
    
    // Deduct stock
    const updatedProducts = products.map((prod) => {
      const cartItemsForProduct = cart.filter((item) => item.product.id === prod.id);
      if (cartItemsForProduct.length > 0) {
        const totalPurchased = cartItemsForProduct.reduce((sum, item) => sum + item.quantity, 0);
        return { ...prod, stock: Math.max(0, prod.stock - totalPurchased) };
      }
      return prod;
    });
    saveProducts(updatedProducts);

    const newOrder: Order = {
      id: 'LX-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      subtotal,
      discount,
      total,
      status: 'Processing',
      name,
      email,
      shippingAddress,
      trackingNumber: 'LXTRK' + Math.floor(10000000 + Math.random() * 90000000),
    };

    saveOrders([newOrder, ...orders]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    saveOrders(updated);
  };

  // Coupon actions (Admin)
  const addCoupon = (coupon: Coupon) => {
    const exists = coupons.some((c) => c.code.toUpperCase() === coupon.code.toUpperCase());
    if (exists) {
      return { success: false, message: 'A coupon with this code already exists.' };
    }
    const updated = [...coupons, coupon];
    saveCoupons(updated);
    return { success: true, message: 'Coupon successfully created.' };
  };

  const deleteCoupon = (code: string) => {
    const updated = coupons.filter((c) => c.code !== code);
    saveCoupons(updated);
  };

  // Intelligent Shopping Assistant (AI Concierge) auto replies
  const generateAssistantReply = (text: string): string => {
    const input = text.toLowerCase();
    
    // Greeting
    if (input.includes('hello') || input.includes('hi ') || input.includes('hey') || input.includes('greetings')) {
      return "Greetings. I am here to provide styling recommendations, pricing details, and catalog support. Is there a particular category you are exploring today, such as Tech, Fashion, or Lifestyle?";
    }
    
    // Wishlist or Cart query
    if (input.includes('wishlist') || input.includes('favorites')) {
      if (wishlist.length === 0) {
        return "Your wishlist is currently empty. You can add items to your wishlist by clicking the luxury heart icon on any product details screen.";
      }
      const list = wishlist.map((p) => `${p.name} ($${p.price})`).join(', ');
      return `You have excellent taste. Your wishlist currently features: ${list}. Would you like me to help you move any of these to your shopping cart?`;
    }

    if (input.includes('cart') || input.includes('bag') || input.includes('buy')) {
      if (cart.length === 0) {
        return "Your shopping cart is empty. Let me know if you would like recommendations. For example, our Aurelia Chronograph or Omnis Titanium Headphones are highly sought after this season.";
      }
      const itemsList = cart.map((i) => `${i.quantity}x ${i.product.name}`).join(', ');
      return `You have selected: ${itemsList} in your cart. Your current subtotal is $${getCartSubtotal()}. Would you like to proceed to checkout or apply a promotional code such as LUX20?`;
    }

    // Coupon query
    if (input.includes('coupon') || input.includes('promo') || input.includes('discount') || input.includes('code')) {
      return "We offer exclusive incentives for our esteemed clients. You may apply code 'LUX20' for 20% off our latest collections, or 'FIRST10' if this is your first visit. Type your preferred coupon at checkout.";
    }

    // Shipping & Concierge service
    if (input.includes('shipping') || input.includes('delivery') || input.includes('deliver') || input.includes('ship')) {
      return "Luxora provides complimentary, fully insured priority shipping worldwide. Standard delivery takes 2-3 business days, and premium white-glove concierge delivery is available in select metropolitan zones.";
    }
    if (input.includes('return') || input.includes('refund') || input.includes('guarantee') || input.includes('warranty')) {
      return "All Luxora purchases carry a 30-day complimentary return policy. Items must be returned in their original luxury packaging. Watches and high-end audio also carry our 2-year mechanical warranty.";
    }

    // Specific product query: Watch
    if (input.includes('watch') || input.includes('chronograph') || input.includes('aurelia') || input.includes('timepiece')) {
      const watch = products.find((p) => p.id === 'p1');
      if (watch) {
        return `The ${watch.name} is a phenomenal choice ($${watch.price}). It features a 950 Platinum case, exposed tourbillon automatic movement, and custom alligator leather. We currently have only ${watch.stock} remaining in our vault. Would you like me to add it to your cart?`;
      }
    }

    // Specific product query: Headphones
    if (input.includes('headphone') || input.includes('audio') || input.includes('sound') || input.includes('music') || input.includes('omnis')) {
      const audio = products.find((p) => p.id === 'p2');
      if (audio) {
        return `The ${audio.name} ($${audio.price}) features reference-level acoustics custom-milled in aerospace titanium with active noise cancellation. It delivers up to 45 hours of ultra-fidelity playback. Perfect for audiophiles on the move. Shall I add this to your selection?`;
      }
    }

    // Specific product query: Sunglasses
    if (input.includes('glasses') || input.includes('sunglasses') || input.includes('helios')) {
      const glasses = products.find((p) => p.id === 'p3');
      if (glasses) {
        return `The Helios Matte Sunglasses ($${glasses.price}) are crafted in Japan from pure titanium with polarized Carl Zeiss lenses. They offer complete UV400 coverage with a lightweight, virtually indestructible frame. Highly recommended for sunny escapes.`;
      }
    }

    // Specific product query: Coat / Apparel
    if (input.includes('coat') || input.includes('trenchcoat') || input.includes('apparel') || input.includes('cashmere') || input.includes('sartorial')) {
      const coat = products.find((p) => p.id === 'p4');
      if (coat) {
        return `The ${coat.name} ($${coat.price}) is handcrafted in Milan from 100% Loro Piana cashmere. Double-breasted with custom horn buttons, it provides incredible insulation with a tailored, modern drape. We offer sizes XS through XL.`;
      }
    }

    // Specific product query: Bag
    if (input.includes('bag') || input.includes('duffle') || input.includes('leather') || input.includes('monolith')) {
      const bag = products.find((p) => p.id === 'p5');
      if (bag) {
        return `Our ${bag.name} ($${bag.price}) is handcrafted in Tuscany from full-grain Vachetta leather. It is carry-on approved with a 42-liter capacity, modular compartments, and a dedicated shoe garage. It develops a rich, personalized patina over years of travel.`;
      }
    }

    // Category recommendations
    if (input.includes('recommend') || input.includes('suggest') || input.includes('gift') || input.includes('collection') || input.includes('best')) {
      return "Certainly. Our curated collections include:\n1. Tech: Omnis Titanium Headphones ($1200)\n2. Fashion: Sartorial Cashmere Trenchcoat ($3400) or Helios Sunglasses ($450)\n3. Lifestyle: Aurelia Platinum Chronograph ($12500) or Monolith Leather Duffle ($1800).\nWhich area matches your interest?";
    }

    // Price query
    if (input.includes('price') || input.includes('cost') || input.includes('how much')) {
      return "Our selections range from $450 (Helios Sunglasses) to $12,500 (Aurelia Platinum Watch). If you have a specific budget in mind, I can highlight items within that range.";
    }

    // Default reply
    return "I want to make sure I guide you perfectly. Would you like details on our mechanical timepieces, cashmere apparel, aerospace titanium audio equipment, or details about our white-glove worldwide delivery service?";
  };

  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg = {
      id: 'msg-' + Date.now() + '-u',
      sender: 'user' as const,
      text,
      timestamp: new Date(),
    };

    const updatedWithUser = [...chatMessages, userMsg];
    saveChatMessages(updatedWithUser);

    // Simulate concierge typing response after a short delay
    setTimeout(() => {
      const assistantText = generateAssistantReply(text);
      const assistantMsg = {
        id: 'msg-' + Date.now() + '-a',
        sender: 'assistant' as const,
        text: assistantText,
        timestamp: new Date(),
      };
      saveChatMessages([...updatedWithUser, assistantMsg]);
    }, 850);
  };

  const clearChat = () => {
    const initialMessages = [
      {
        id: 'welcome',
        sender: 'assistant' as const,
        text: 'Welcome back. I am your Luxora Concierge. How can I assist you with our curated collection today?',
        timestamp: new Date(),
      },
    ];
    saveChatMessages(initialMessages);
  };

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        coupons,
        appliedCoupon,
        chatMessages,
        isChatOpen,
        setChatOpen,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        getCartSubtotal,
        getCartDiscount,
        getCartTotal,
        toggleWishlist,
        isInWishlist,
        createOrder,
        updateOrderStatus,
        addCoupon,
        deleteCoupon,
        sendChatMessage,
        clearChat,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
