
import React, { useState, useEffect } from 'react';
import { Product, UserProfile, Order, SiteSettings } from '../types';
import { MOCK_PRODUCTS, DEFAULT_SETTINGS } from '../services/mockData';

interface AdminPanelProps {
  user: UserProfile;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'settings'>('dashboard');
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const stats = [
    { label: 'Total Revenue', value: '₹1,24,500', icon: '💰', trend: '+12%' },
    { label: 'Total Orders', value: '1,452', icon: '📦', trend: '+5%' },
    { label: 'Active Products', value: products.length.toString(), icon: '🏷️', trend: '0%' },
    { label: 'Total Users', value: '4,821', icon: '👤', trend: '+18%' },
  ];

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    
    if (editingProduct.id) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...editingProduct } as Product : p));
    } else {
      const newProduct: Product = {
        ...editingProduct,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: Date.now(),
        currency: 'INR',
        rating: 0,
        reviewCount: 0,
        visible: true,
        featured: false,
        stock: editingProduct.stock || 999,
        thumbnails: editingProduct.thumbnails || ['https://picsum.photos/800/600'],
      } as Product;
      setProducts(prev => [newProduct, ...prev]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className={`glass border-r border-white/10 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col`}>
        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex-shrink-0 flex items-center justify-center font-bold">A</div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">ARISTO ADMIN</span>}
        </div>
        
        <nav className="flex-1 py-6 space-y-2 px-3">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
            { id: 'products', label: 'Products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
            { id: 'orders', label: 'Orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
            { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === item.id ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-white/40 hover:bg-white/5 hover:text-white'
              }`}
            >
              <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button onClick={onLogout} className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            {isSidebarOpen && <span className="font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
            <p className="text-white/40 text-sm mt-1">Manage your store operations effortlessly.</p>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 glass rounded-lg hover:bg-white/10 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
             </button>
             <div className="h-10 w-10 rounded-full bg-blue-600 border-2 border-white/20 flex items-center justify-center font-bold">A</div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map(stat => (
                <div key={stat.label} className="glass p-6 rounded-3xl hover:border-white/20 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{stat.icon}</span>
                    <span className="text-green-400 text-xs font-bold px-2 py-1 bg-green-400/10 rounded-full">{stat.trend}</span>
                  </div>
                  <p className="text-white/40 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity / Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass p-8 rounded-3xl h-80 flex items-center justify-center border-dashed border-2 border-white/10 text-white/20">
                Chart.js Visualizer (Sales Trend)
              </div>
              <div className="glass p-6 rounded-3xl flex flex-col">
                <h3 className="font-bold text-lg mb-4">Live Activity</h3>
                <div className="space-y-4 overflow-y-auto flex-1 pr-2 no-scrollbar">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="flex gap-3 text-sm animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center">📦</div>
                      <div>
                        <p className="font-medium">New Order #ORD-82{i}</p>
                        <p className="text-white/40 text-xs">2 minutes ago • ₹{899 + i * 100}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div className="relative max-w-sm w-full">
                <input type="text" placeholder="Search products..." className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500" />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </div>
              <button 
                onClick={() => setEditingProduct({})}
                className="bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 neon-border-blue transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                Add Product
              </button>
            </div>

            <div className="glass rounded-3xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-white/40 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={product.thumbnails[0]} className="w-10 h-10 rounded-lg object-cover" alt="" />
                          <span className="font-medium">{product.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-white/10 rounded-lg text-xs font-medium">{product.category}</span>
                      </td>
                      <td className="px-6 py-4 font-bold text-blue-400">₹{product.priceINR}</td>
                      <td className="px-6 py-4 text-white/60">{product.stock}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setEditingProduct(product)} className="p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button>
                          <button onClick={() => setProducts(p => p.filter(item => item.id !== product.id))} className="p-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600 hover:text-white transition-colors"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-3xl animate-fade-in space-y-8">
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-xl font-bold mb-6">General Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase">Store Title</label>
                  <input type="text" defaultValue={DEFAULT_SETTINGS.siteTitle} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase">Support Email</label>
                  <input type="email" defaultValue={DEFAULT_SETTINGS.contactEmail} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-white/40 uppercase">Announcement Banner HTML</label>
                  <textarea defaultValue={DEFAULT_SETTINGS.announcementsHtml} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 h-24" />
                </div>
              </div>
              <button className="mt-8 bg-blue-600 px-8 py-3 rounded-xl font-bold neon-border-blue">Save Changes</button>
            </div>
          </div>
        )}
      </main>

      {/* Product Editor Drawer */}
      {editingProduct && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl glass h-full p-8 overflow-y-auto animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">{editingProduct.id ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Product Title</label>
                <input 
                  required
                  type="text" 
                  value={editingProduct.title || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. Premium UI Kit Pro"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Price (₹)</label>
                  <input 
                    required
                    type="number" 
                    value={editingProduct.priceINR || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, priceINR: Number(e.target.value) })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Category</label>
                  <input 
                    required
                    type="text" 
                    value={editingProduct.category || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. Templates"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Thumbnail URL (Direct Link)</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={editingProduct.thumbnails?.[0] || ''}
                    onChange={e => setEditingProduct({ ...editingProduct, thumbnails: [e.target.value] })}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="https://freeimage.host/your-image.jpg"
                  />
                  <a href="https://freeimage.host" target="_blank" className="bg-white/5 px-4 flex items-center rounded-xl hover:bg-white/10 transition-colors border border-white/10">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Full Description (HTML)</label>
                <textarea 
                  required
                  value={editingProduct.descriptionHTML || ''}
                  onChange={e => setEditingProduct({ ...editingProduct, descriptionHTML: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-32"
                />
              </div>

              <div className="flex items-center gap-6 p-4 glass rounded-xl border-dashed border-2 border-white/10">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={editingProduct.autoDeliver || false} onChange={e => setEditingProduct({ ...editingProduct, autoDeliver: e.target.checked })} className="w-5 h-5 rounded border-white/20 bg-black text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm font-medium">Auto Deliver</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={editingProduct.featured || false} onChange={e => setEditingProduct({ ...editingProduct, featured: e.target.checked })} className="w-5 h-5 rounded border-white/20 bg-black text-blue-600 focus:ring-blue-500" />
                    <span className="text-sm font-medium">Featured</span>
                  </label>
              </div>

              <div className="flex gap-4 pt-6 border-t border-white/10">
                <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 bg-white/5 hover:bg-white/10 py-4 rounded-2xl font-bold transition-all">Cancel</button>
                <button type="submit" className="flex-[2] bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold neon-border-blue transition-all">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
