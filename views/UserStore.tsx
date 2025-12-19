
import React, { useState, useEffect, useMemo } from 'react';
import { Product, UserProfile, Order, Coupon } from '../types';
import { MOCK_PRODUCTS, DEFAULT_SETTINGS } from '../services/mockData';

interface UserStoreProps {
  user: UserProfile | null;
  onLogin: (profile: UserProfile) => void;
  onLogout: () => void;
}

const UserStore: React.FC<UserStoreProps> = ({ user, onLogin, onLogout }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<{ productId: string; quantity: number }[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'wishlist' | 'orders' | 'profile'>('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [showCart, setShowCart] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>(user?.wishlist || []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory && p.visible;
    });
  }, [products, searchTerm, selectedCategory]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      return total + (product ? product.priceINR * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId, quantity: 1 }];
    });
    // Visual feedback
    alert('Added to cart!');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) return prev.filter(id => id !== productId);
      return [...prev, productId];
    });
  };

  const handleCheckout = () => {
    if (!user) {
      alert('Please login to checkout');
      return;
    }
    // Simulate Razorpay
    const options = {
      key: "rzp_test_YOUR_KEY_HERE",
      amount: cartTotal * 100,
      currency: "INR",
      name: DEFAULT_SETTINGS.siteTitle,
      description: "Purchase Digital Products",
      handler: function(response: any) {
        alert("Payment Successful! Order ID: " + response.razorpay_payment_id);
        setCart([]);
        setShowCart(false);
      },
      prefill: {
        email: user.email,
        contact: user.phone || ""
      },
      theme: {
        color: "#3b82f6"
      }
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen bg-black pb-24 text-white">
      {/* Top Header / Announcement */}
      <div className="bg-blue-600/20 py-2 px-4 text-center text-sm font-medium border-b border-blue-500/30">
        <div dangerouslySetInnerHTML={{ __html: DEFAULT_SETTINGS.announcementsHtml }} />
      </div>

      {/* Persistent Search Bar at Top of Home */}
      {activeTab === 'home' && (
        <div className="sticky top-0 z-40 bg-black/80 backdrop-blur-md p-4 border-b border-white/10">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search premium products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all group-hover:border-white/20"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto p-4 animate-fade-in">
        
        {activeTab === 'home' && (
          <>
            {/* Category Chips */}
            <div className="flex overflow-x-auto no-scrollbar gap-2 mb-6 py-2">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                    selectedCategory === cat 
                    ? 'bg-blue-600 text-white neon-border-blue' 
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map(product => (
                <div 
                  key={product.id}
                  className="glass rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={product.thumbnails[0]} 
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
                      className="absolute top-2 right-2 p-2 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-red-500/80 transition-colors"
                    >
                      <svg className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    </button>
                    {product.featured && (
                      <span className="absolute top-2 left-2 bg-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Hot</span>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm line-clamp-1 mb-1">{product.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 font-bold">₹{product.priceINR}</span>
                      <div className="flex items-center text-[10px] text-white/50">
                        <svg className="w-3 h-3 text-yellow-500 fill-yellow-500 mr-1" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        {product.rating}
                      </div>
                    </div>
                    <button 
                      onClick={() => setViewProduct(product)}
                      className="w-full mt-3 bg-white/10 hover:bg-white/20 text-xs font-semibold py-2 rounded-lg transition-colors"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'wishlist' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>
            {wishlist.length === 0 ? (
              <div className="text-center py-20 text-white/40">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                <p>Your wishlist is currently empty.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.filter(p => wishlist.includes(p.id)).map(product => (
                  <div key={product.id} className="glass p-4 rounded-2xl flex gap-4">
                    <img src={product.thumbnails[0]} className="w-24 h-24 rounded-xl object-cover" alt="" />
                    <div className="flex-1">
                      <h4 className="font-semibold">{product.title}</h4>
                      <p className="text-blue-400 font-bold mb-2">₹{product.priceINR}</p>
                      <div className="flex gap-2">
                        <button onClick={() => addToCart(product.id)} className="bg-blue-600 px-4 py-1.5 rounded-lg text-sm font-bold">Add to Cart</button>
                        <button onClick={() => toggleWishlist(product.id)} className="bg-white/5 p-2 rounded-lg"><svg className="w-5 h-5 text-red-500 fill-red-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-md mx-auto">
            {!user ? (
              <div className="glass p-8 rounded-3xl text-center">
                <h2 className="text-2xl font-bold mb-4">Welcome to Aristo</h2>
                <p className="text-white/60 mb-8">Sign in to manage your orders, wishlist and profile settings.</p>
                <button 
                  onClick={() => onLogin({ uid: 'u1', email: 'user@example.com', displayName: 'Aristo User', isAdmin: false, wishlist: [], createdAt: Date.now() })}
                  className="w-full bg-blue-600 py-3 rounded-xl font-bold text-lg mb-4 neon-border-blue"
                >
                  Quick Sign In (Guest)
                </button>
                <p className="text-xs text-white/40">In a real app, this would use Firebase Auth</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="glass p-6 rounded-3xl flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl font-bold">
                    {user.displayName[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{user.displayName}</h2>
                    <p className="text-white/40">{user.email}</p>
                  </div>
                </div>
                
                <div className="glass rounded-3xl overflow-hidden divide-y divide-white/5">
                  <button onClick={() => setActiveTab('orders')} className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <span className="flex items-center gap-3"><svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg> Purchase History</span>
                    <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </button>
                  <button className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <span className="flex items-center gap-3"><svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg> Account Settings</span>
                    <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </button>
                  <button onClick={onLogout} className="w-full p-4 flex items-center justify-between hover:bg-white/5 text-red-400 transition-colors">
                    <span className="flex items-center gap-3"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg> Sign Out</span>
                  </button>
                </div>

                <div className="flex justify-center gap-4 text-xs text-white/20">
                  <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
                  <span>•</span>
                  <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Floating Cart Button */}
      {cart.length > 0 && !showCart && (
        <button 
          onClick={() => setShowCart(true)}
          className="fixed bottom-24 right-6 z-40 bg-blue-600 p-4 rounded-2xl shadow-xl neon-border-blue flex items-center gap-2 group animate-bounce"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          <span className="bg-white text-blue-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{cart.length}</span>
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10 px-6 py-3 flex justify-between items-center safe-area-bottom">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-blue-400' : 'text-white/40'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
          <span className="text-[10px] font-medium uppercase tracking-tight">Home</span>
        </button>
        <button onClick={() => setActiveTab('wishlist')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'wishlist' ? 'text-blue-400' : 'text-white/40'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          <span className="text-[10px] font-medium uppercase tracking-tight">Wishlist</span>
        </button>
        <div className="relative -top-6">
           <button onClick={() => setShowCart(true)} className="bg-blue-600 p-4 rounded-2xl shadow-[0_10px_30px_rgba(59,130,246,0.5)] border border-white/20 transform rotate-45 active:scale-90 transition-transform">
             <div className="-rotate-45">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
             </div>
           </button>
        </div>
        <button onClick={() => setActiveTab('orders')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'orders' ? 'text-blue-400' : 'text-white/40'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
          <span className="text-[10px] font-medium uppercase tracking-tight">Orders</span>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-blue-400' : 'text-white/40'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
          <span className="text-[10px] font-medium uppercase tracking-tight">Profile</span>
        </button>
      </nav>

      {/* Product Detail Modal */}
      {viewProduct && (
        <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl animate-fade-in flex flex-col">
          <header className="p-4 flex items-center justify-between border-b border-white/10">
            <button onClick={() => setViewProduct(null)} className="p-2 bg-white/5 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <h2 className="font-bold truncate max-w-[200px]">{viewProduct.title}</h2>
            <button className="p-2 bg-white/5 rounded-xl"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg></button>
          </header>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div className="rounded-3xl overflow-hidden aspect-video">
              <img src={viewProduct.thumbnails[0]} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="bg-blue-600/20 text-blue-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase mb-2 inline-block tracking-widest">{viewProduct.category}</span>
                <h1 className="text-3xl font-bold">{viewProduct.title}</h1>
              </div>
              <p className="text-3xl font-black text-blue-400">₹{viewProduct.priceINR}</p>
            </div>
            <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: viewProduct.descriptionHTML }} />
            <div className="flex flex-wrap gap-2">
              {viewProduct.tags.map(tag => (
                <span key={tag} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-white/60">#{tag}</span>
              ))}
            </div>
            <div className="p-4 glass rounded-2xl">
               <h3 className="font-bold mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-500 fill-yellow-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                Customer Reviews ({viewProduct.reviewCount})
               </h3>
               <div className="space-y-4 text-sm text-white/40 italic">
                "Absolutely brilliant UI kit. Saved me hours of work!" - verified_buyer_01
               </div>
            </div>
          </div>
          <footer className="p-6 border-t border-white/10 flex gap-4 bg-black/80 backdrop-blur-xl">
            <button onClick={() => addToCart(viewProduct.id)} className="flex-1 bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold transition-all">Add to Cart</button>
            <button onClick={() => { addToCart(viewProduct.id); setShowCart(true); setViewProduct(null); }} className="flex-[2] bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold neon-border-blue transition-all">Buy Now</button>
          </footer>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowCart(false)}>
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm glass flex flex-col animate-fade-in shadow-2xl" onClick={e => e.stopPropagation()}>
            <header className="p-6 flex items-center justify-between border-b border-white/10">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                Cart
              </h2>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </header>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-40">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cart.map(item => {
                  const product = products.find(p => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div key={item.productId} className="flex gap-4">
                      <img src={product.thumbnails[0]} className="w-16 h-16 rounded-xl object-cover" alt="" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">{product.title}</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-blue-400 font-bold">₹{product.priceINR}</span>
                          <div className="flex items-center gap-3 bg-white/5 rounded-lg px-2 py-1">
                            <button onClick={() => {
                              setCart(prev => prev.map(i => i.productId === item.productId ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i));
                            }} className="text-white/40 hover:text-white transition-colors">-</button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => {
                              setCart(prev => prev.map(i => i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i));
                            }} className="text-white/40 hover:text-white transition-colors">+</button>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setCart(prev => prev.filter(i => i.productId !== item.productId))}
                        className="text-red-500/50 hover:text-red-500 p-1"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            {cart.length > 0 && (
              <footer className="p-6 border-t border-white/10 space-y-4">
                <div className="space-y-2">
                   <div className="flex justify-between text-white/60 text-sm">
                      <span>Subtotal</span>
                      <span>₹{cartTotal}</span>
                   </div>
                   <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span className="text-blue-400">₹{cartTotal}</span>
                   </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-lg neon-border-blue transition-all"
                >
                  Checkout Now
                </button>
              </footer>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStore;
