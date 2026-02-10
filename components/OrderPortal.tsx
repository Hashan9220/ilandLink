
import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Search, Package, Zap, ArrowRight, History, Star } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { User, Product } from '../types';

interface OrderPortalProps {
  user: User;
}

const OrderPortal: React.FC<OrderPortalProps> = ({ user }) => {
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Beverages', 'Packaged Foods', 'Home Cleaning', 'Personal Care'];

  const addToCart = (productId: string) => {
    setCart(prev => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const newQty = (prev[productId] || 0) - 1;
      if (newQty <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: newQty };
    });
  };

  // Fix: Explicitly type accumulator and cast qty to number for arithmetic operation
  const cartTotal = Object.entries(cart).reduce((acc: number, [id, qty]) => {
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    return acc + (product?.price || 0) * (qty as number);
  }, 0);

  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
      {/* Product List */}
      <div className="xl:col-span-3 space-y-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Welcome Back, {user.name}</h2>
            <p className="text-blue-100 max-w-md">Browse our latest FMCG catalog and place orders directly to your nearest RDC.</p>
            <div className="flex space-x-4 mt-6">
              <button className="bg-white text-blue-600 px-6 py-2.5 rounded-full font-bold flex items-center space-x-2 shadow-lg">
                <Star className="w-4 h-4" />
                <span>Featured Deals</span>
              </button>
              <button className="bg-blue-500/30 text-white backdrop-blur-md px-6 py-2.5 rounded-full font-bold flex items-center space-x-2">
                <History className="w-4 h-4" />
                <span>Order History</span>
              </button>
            </div>
          </div>
          <Zap className="absolute -right-8 -bottom-8 w-64 h-64 text-white/10" />
        </div>

        {/* Categories & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-all ${
                  activeCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl border border-slate-200 p-5 group hover:border-blue-300 transition-all hover:shadow-xl hover:shadow-slate-200/50">
              <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-slate-50">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute top-2 right-2">
                   <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-slate-700 shadow-sm border border-slate-100 uppercase tracking-wider">
                     {product.category}
                   </span>
                </div>
              </div>
              <h3 className="font-bold text-slate-900 line-clamp-1">{product.name}</h3>
              <p className="text-slate-500 text-sm mt-1">${product.price.toFixed(2)} per {product.unit}</p>
              
              <div className="mt-4 flex items-center justify-between">
                {cart[product.id] ? (
                  <div className="flex items-center space-x-4 bg-blue-50 rounded-lg px-2 py-1">
                    <button 
                      onClick={() => removeFromCart(product.id)}
                      className="p-1.5 hover:bg-blue-100 rounded-md text-blue-600 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-blue-700 min-w-[20px] text-center">{cart[product.id]}</span>
                    <button 
                      onClick={() => addToCart(product.id)}
                      className="p-1.5 hover:bg-blue-100 rounded-md text-blue-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => addToCart(product.id)}
                    className="w-full flex items-center justify-center space-x-2 bg-slate-900 hover:bg-blue-600 text-white py-2.5 rounded-xl font-bold transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Order</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Summary */}
      <div className="xl:col-span-1">
        <div className="sticky top-24 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5 text-blue-600" />
                <span>Current Order</span>
              </h3>
              <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                {/* Fix: Explicitly type accumulator and current value for total item count */}
                {Object.values(cart).reduce((a: number, b: number) => a + b, 0)} items
              </span>
            </div>
            
            <div className="p-6 max-h-[400px] overflow-y-auto">
              {Object.keys(cart).length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Package className="w-8 h-8" />
                  </div>
                  <p className="text-slate-500 font-medium">Your order is empty</p>
                  <p className="text-xs text-slate-400 mt-1">Start adding products to populate your order.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {Object.entries(cart).map(([id, qty]) => {
                    const product = MOCK_PRODUCTS.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <div key={id} className="flex items-center justify-between group">
                        <div className="flex items-center space-x-3">
                          <img src={product.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="text-sm font-bold text-slate-900 line-clamp-1">{product.name}</p>
                            <p className="text-xs text-slate-500">{qty} x ${product.price.toFixed(2)}</p>
                          </div>
                        </div>
                        {/* Fix: Cast qty to number for numeric calculation */}
                        <p className="text-sm font-bold text-slate-900">${(product.price * (qty as number)).toFixed(2)}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
              <div className="flex justify-between items-center text-slate-500 text-sm">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-500 text-sm">
                <span>Delivery Fee</span>
                <span className="text-emerald-600 font-bold uppercase tracking-tight">Free</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="font-bold text-slate-900">Order Total</span>
                <span className="text-xl font-black text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
              <button 
                disabled={Object.keys(cart).length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 flex items-center justify-center space-x-2"
              >
                <span>Checkout Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-[10px] text-center text-slate-400">
                Order confirmation will be sent to your registered email and mobile number.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPortal;
