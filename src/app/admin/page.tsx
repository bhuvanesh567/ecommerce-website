'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { Product, Order } from '@/lib/mockDb';
import { BarChart3, Package, ShoppingBag, Tag, Plus, Trash2, Edit3 } from 'lucide-react';

export default function AdminPage() {
  const {
    products,
    orders,
    coupons,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    addCoupon,
    deleteCoupon,
    addToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'coupons'>('analytics');

  // Product Form states
  const [isEditingProduct, setIsEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  
  const [prodName, setProdName] = useState('');
  const [prodTagline, setProdTagline] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodLongDesc, setProdLongDesc] = useState('');
  const [prodCategory, setProdCategory] = useState<'Fashion' | 'Tech' | 'Lifestyle'>('Fashion');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodStock, setProdStock] = useState(0);
  const [prodImages, setProdImages] = useState<string[]>(['/images/luxury_watch.png']);

  // Coupon Form states
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponDesc, setCouponDesc] = useState('');

  const resetProductForm = () => {
    setProdName('');
    setProdTagline('');
    setProdDesc('');
    setProdLongDesc('');
    setProdCategory('Fashion');
    setProdPrice(0);
    setProdStock(0);
    setProdImages(['/images/luxury_watch.png']);
    setShowProductForm(false);
    setIsEditingProduct(null);
  };

  // Auto-populate edit product form (deferred to avoid synchronous setState warning)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isEditingProduct) {
        setProdName(isEditingProduct.name);
        setProdTagline(isEditingProduct.tagline);
        setProdDesc(isEditingProduct.description);
        setProdLongDesc(isEditingProduct.longDescription);
        setProdCategory(isEditingProduct.category);
        setProdPrice(isEditingProduct.price);
        setProdStock(isEditingProduct.stock);
        setProdImages(isEditingProduct.images);
        setShowProductForm(true);
      } else {
        resetProductForm();
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [isEditingProduct]);

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodTagline || !prodDesc || !prodLongDesc || prodPrice <= 0) {
      addToast('Please input valid product information.', 'error');
      return;
    }

    const payload = {
      name: prodName,
      tagline: prodTagline,
      description: prodDesc,
      longDescription: prodLongDesc,
      category: prodCategory,
      price: prodPrice,
      stock: prodStock,
      images: prodImages,
      specs: {
        'Material': 'Premium selection',
        'Finishing': 'High hand-polished detailing',
      },
      features: ['Limited run item', 'Luxora certified'],
    };

    if (isEditingProduct) {
      updateProduct({
        ...isEditingProduct,
        ...payload,
      });
      addToast(`Updated product '${prodName}'`, 'success');
    } else {
      addProduct(payload);
      addToast(`Created product '${prodName}'`, 'success');
    }
    resetProductForm();
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode || couponDiscount <= 0 || couponDiscount > 90) {
      addToast('Invalid coupon details.', 'error');
      return;
    }

    const res = addCoupon({
      code: couponCode.trim().toUpperCase(),
      discountPercentage: couponDiscount,
      description: couponDesc,
    });

    if (res.success) {
      addToast(`Created coupon '${couponCode}'`, 'success');
      setCouponCode('');
      setCouponDiscount(0);
      setCouponDesc('');
    } else {
      addToast(res.message, 'error');
    }
  };

  // Analytics helper math
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  
  // Custom Category sales data for chart
  const categorySales = orders.reduce(
    (acc, order) => {
      order.items.forEach((item) => {
        acc[item.product.category] = (acc[item.product.category] || 0) + item.product.price * item.quantity;
      });
      return acc;
    },
    { Fashion: 0, Tech: 0, Lifestyle: 0 } as Record<string, number>
  );

  return (
    <div className="w-full bg-[#050505] min-h-screen text-white py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Title */}
        <div className="border-b border-white/5 pb-6">
          <span className="text-gold text-[10px] font-bold tracking-[0.25em] uppercase block">Store Management</span>
          <h1 className="text-3xl font-extrabold tracking-widest uppercase">Admin Dashboard</h1>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-4 border-b border-white/5 pb-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'analytics', label: 'Metrics Overview', icon: BarChart3 },
            { id: 'products', label: 'Vault Inventory', icon: Package },
            { id: 'orders', label: 'Client Orders', icon: ShoppingBag },
            { id: 'coupons', label: 'Loyalty Coupons', icon: Tag },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'analytics' | 'products' | 'orders' | 'coupons')}
                className={`px-4 py-2.5 rounded font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-black font-extrabold'
                    : 'bg-white/5 hover:bg-white/10 text-white/70'
                }`}
              >
                <Icon className="w-4 h-4" /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div>
          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div className="space-y-8">
              {/* Metric grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass rounded-lg border border-white/5 p-6 space-y-2">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">Total Gross Income</p>
                  <p className="text-3xl font-mono text-gold font-bold">${totalRevenue}</p>
                </div>
                <div className="glass rounded-lg border border-white/5 p-6 space-y-2">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">Average Transaction Clearance</p>
                  <p className="text-3xl font-mono text-white font-bold">${averageOrderValue}</p>
                </div>
                <div className="glass rounded-lg border border-white/5 p-6 space-y-2">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">Cleared Orders</p>
                  <p className="text-3xl font-mono text-white font-bold">{totalOrders}</p>
                </div>
              </div>

              {/* Chart */}
              <div className="glass rounded-lg border border-white/5 p-8 space-y-6">
                <div>
                  <h3 className="text-sm font-bold tracking-widest uppercase text-white">Department Sales Performance</h3>
                  <p className="text-[10px] text-silver-muted mt-0.5">Real-time revenue distributions by category.</p>
                </div>
                
                {/* SVG Visual Chart */}
                <div className="h-[200px] flex items-end gap-12 max-w-md mx-auto pt-6 border-b border-white/10">
                  {Object.entries(categorySales).map(([cat, val]) => {
                    const maxVal = Math.max(...Object.values(categorySales), 1);
                    const heightPercent = Math.max(10, Math.round((val / maxVal) * 100));
                    return (
                      <div key={cat} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
                        <span className="text-[10px] font-mono text-gold font-bold">${val}</span>
                        <div
                          className="w-full bg-gradient-to-t from-gold/50 to-gold rounded-t transition-all duration-500"
                          style={{ height: `${heightPercent * 0.7}%` }}
                        />
                        <span className="text-[10px] font-bold tracking-wider text-white/60 uppercase">{cat}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold tracking-widest uppercase text-white">Inventory Items</h3>
                <button
                  onClick={() => setShowProductForm(!showProductForm)}
                  className="px-3.5 py-2 bg-white text-black font-bold text-xs tracking-wider uppercase rounded hover:bg-gold transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Masterpiece
                </button>
              </div>

              {/* Product Form Drawer/Section */}
              {showProductForm && (
                <form onSubmit={handleProductSubmit} className="glass rounded-lg border border-white/10 p-6 space-y-6 max-w-2xl">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <h4 className="text-xs font-bold tracking-widest uppercase text-gold">
                      {isEditingProduct ? `Edit product: ${isEditingProduct.name}` : 'New Masterpiece Creation'}
                    </h4>
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="text-[10px] text-white/50 hover:text-white uppercase tracking-wider"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Name</label>
                      <input
                        type="text"
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Imperial Watch"
                        required
                        className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Tagline</label>
                      <input
                        type="text"
                        value={prodTagline}
                        onChange={(e) => setProdTagline(e.target.value)}
                        placeholder="e.g. Masterpiece leather bag"
                        required
                        className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Category</label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value as 'Fashion' | 'Tech' | 'Lifestyle')}
                        className="w-full bg-[#0F0F0F] border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white focus:outline-none"
                      >
                        <option value="Fashion">Fashion</option>
                        <option value="Tech">Tech</option>
                        <option value="Lifestyle">Lifestyle</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Price ($)</label>
                      <input
                        type="number"
                        value={prodPrice || ''}
                        onChange={(e) => setProdPrice(Number(e.target.value))}
                        required
                        className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Vault Inventory</label>
                      <input
                        type="number"
                        value={prodStock || ''}
                        onChange={(e) => setProdStock(Number(e.target.value))}
                        required
                        className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Image Asset Selection</label>
                    <select
                      value={prodImages[0]}
                      onChange={(e) => setProdImages([e.target.value])}
                      className="w-full bg-[#0F0F0F] border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white focus:outline-none"
                    >
                      <option value="/images/luxury_watch.png">Aurelia Watch (/images/luxury_watch.png)</option>
                      <option value="/images/luxury_audio.png">Omnis Headphones (/images/luxury_audio.png)</option>
                      <option value="/images/luxury_glasses.png">Helios Glasses (/images/luxury_glasses.png)</option>
                      <option value="/images/luxury_apparel.png">Sartorial Coat (/images/luxury_apparel.png)</option>
                      <option value="/images/luxury_bag.png">Monolith Bag (/images/luxury_bag.png)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Brief Description</label>
                    <input
                      type="text"
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      placeholder="Brief text for quick highlights..."
                      required
                      className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Long Storytelling Description</label>
                    <textarea
                      value={prodLongDesc}
                      onChange={(e) => setProdLongDesc(e.target.value)}
                      placeholder="Apple-style narrative description of craftsmanship..."
                      rows={3}
                      required
                      className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-white text-black hover:bg-gold font-bold text-xs tracking-widest uppercase transition-all rounded shadow-md"
                  >
                    {isEditingProduct ? 'Save Product Changes' : 'Confirm New Creation'}
                  </button>
                </form>
              )}

              {/* Products Table */}
              <div className="glass rounded-lg border border-white/5 overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/5 font-mono text-[10px] tracking-widest uppercase text-white/60">
                      <th className="p-4">Item</th>
                      <th className="p-4">Division</th>
                      <th className="p-4">Cost</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-8 h-8 bg-white/15 rounded flex items-center justify-center font-mono text-[9px] text-white/50 shrink-0">
                            {p.category[0]}
                          </div>
                          <div>
                            <p className="font-bold text-white uppercase">{p.name}</p>
                            <p className="text-[10px] text-silver-muted truncate max-w-[200px]">{p.tagline}</p>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-silver-light font-medium">{p.category}</td>
                        <td className="p-4 font-mono text-gold font-bold">${p.price}</td>
                        <td className="p-4 font-mono">
                          <span className={p.stock === 0 ? 'text-rose-400 font-bold' : p.stock < 5 ? 'text-gold' : 'text-emerald-400'}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => setIsEditingProduct(p)}
                            className="p-1.5 bg-white/5 hover:bg-gold/10 rounded border border-white/5 text-white/60 hover:text-gold transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              deleteProduct(p.id);
                              addToast(`Deleted product '${p.name}'`, 'info');
                            }}
                            className="p-1.5 bg-white/5 hover:bg-rose-500/10 rounded border border-white/5 text-white/60 hover:text-rose-400 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold tracking-widest uppercase text-white">Cleared Transactions</h3>

              {orders.length === 0 ? (
                <div className="p-16 text-center glass rounded-lg border border-white/5 text-white/40 tracking-wider text-xs">
                  No clients have checked out yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="glass rounded-lg border border-white/5 p-6 space-y-4">
                      {/* Top Info */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-4 gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs font-mono font-bold text-white">{order.id}</span>
                          <span className="text-[10px] text-silver-muted font-mono">{order.date}</span>
                          <span className="text-xs font-mono text-gold font-bold">${order.total}</span>
                        </div>

                        {/* Status update selector */}
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">Status:</span>
                          <select
                            value={order.status}
                            onChange={(e) => {
                              updateOrderStatus(order.id, e.target.value as Order['status']);
                              addToast(`Order ID ${order.id} status updated to ${e.target.value}`, 'success');
                            }}
                            className="bg-[#0F0F0F] border border-white/10 rounded px-2 py-1 text-xs text-white focus:outline-none"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </div>
                      </div>

                      {/* Items and client details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                        {/* Client details */}
                        <div className="space-y-1.5 font-mono text-white/80">
                          <h4 className="text-[10px] font-bold tracking-widest uppercase text-white/50">Recipient Details</h4>
                          <p><span className="text-silver-muted">Name:</span> {order.name}</p>
                          <p><span className="text-silver-muted">Email:</span> {order.email}</p>
                          <p><span className="text-silver-muted">Address:</span> {order.shippingAddress}</p>
                          <p><span className="text-silver-muted">Tracking Code:</span> <span className="text-gold font-semibold">{order.trackingNumber}</span></p>
                        </div>

                        {/* Purchased items list */}
                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-bold tracking-widest uppercase text-white/50 mb-1">Purchased Selections</h4>
                          <div className="space-y-1 font-mono text-white/80">
                            {order.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex justify-between items-center gap-2">
                                <span>{item.quantity}x {item.product.name} {item.selectedSize ? `(${item.selectedSize})` : ''}</span>
                                <span className="text-gold font-semibold">${item.product.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* COUPONS TAB */}
          {activeTab === 'coupons' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Create Form */}
              <form onSubmit={handleCouponSubmit} className="lg:col-span-4 glass rounded-lg border border-white/5 p-6 space-y-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-white border-b border-white/5 pb-2">New Coupon Code</h3>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Coupon Code</label>
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. VIP25"
                    required
                    className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none uppercase font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Discount Percentage (%)</label>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={couponDiscount || ''}
                    onChange={(e) => setCouponDiscount(Number(e.target.value))}
                    required
                    className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold tracking-widest text-white/60 uppercase">Description</label>
                  <input
                    type="text"
                    value={couponDesc}
                    onChange={(e) => setCouponDesc(e.target.value)}
                    placeholder="e.g. 25% off loyalty campaign"
                    required
                    className="w-full bg-black/40 border border-white/10 focus:border-gold rounded p-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-white text-black hover:bg-gold font-bold text-xs tracking-widest uppercase transition-all rounded shadow-md flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Create Coupon
                </button>
              </form>

              {/* Right Column: Coupon list */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-white">Active Incentives</h3>
                
                <div className="glass rounded-lg border border-white/5 overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/5 font-mono text-[10px] tracking-widest uppercase text-white/60">
                        <th className="p-4">Code</th>
                        <th className="p-4">Discount</th>
                        <th className="p-4">Details</th>
                        <th className="p-4 text-right">Delete</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coupons.map((coupon) => (
                        <tr key={coupon.code} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4 font-mono font-bold text-white uppercase tracking-wider">{coupon.code}</td>
                          <td className="p-4 font-mono text-gold font-bold">{coupon.discountPercentage}% OFF</td>
                          <td className="p-4 text-silver-muted">{coupon.description}</td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => {
                                deleteCoupon(coupon.code);
                                addToast(`Deleted coupon '${coupon.code}'`, 'info');
                              }}
                              className="p-1.5 bg-white/5 hover:bg-rose-500/10 rounded border border-white/5 text-white/60 hover:text-rose-400 transition-colors"
                              title="Delete Coupon"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
