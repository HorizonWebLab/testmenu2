"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const router = useRouter();

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSubcategoryOpen, setIsSubcategoryOpen] = useState(false);

  // Form states
  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', price: '', desc: '' });
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      if (data.categories) {
        setCategories(data.categories);
        
        // Auto-select on initial load
        setCategories((prevCategories) => {
           // Use the newly fetched data directly here to avoid race conditions with selectedCategory state
           const cats = data.categories;
           setSelectedCategory((prevCat) => {
               if (!prevCat && cats.length > 0) {
                   const firstCat = cats[0];
                   setSelectedSubcategory(firstCat.subcategories?.[0]?.name || '');
                   return firstCat.id;
               }
               return prevCat;
           });
           return cats;
        });
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await fetch('/api/admin/product', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            categoryId: selectedCategory,
            subcategoryName: selectedSubcategory,
            itemId: formData.id,
            name: formData.name,
            price: Number(formData.price),
            desc: formData.desc,
          }),
        });
      } else {
        await fetch('/api/admin/product', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            categoryId: selectedCategory,
            subcategoryName: selectedSubcategory,
            name: formData.name,
            price: Number(formData.price),
            desc: formData.desc,
          }),
        });
      }
      setShowModal(false);
      setFormData({ id: '', name: '', price: '', desc: '' });
      fetchMenu();
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    try {
      await fetch(`/api/admin/product?categoryId=${selectedCategory}&subcategoryName=${encodeURIComponent(selectedSubcategory)}&itemId=${itemToDelete}`, {
        method: 'DELETE',
      });
      setItemToDelete(null);
      fetchMenu();
    } catch (err) {
      console.error(err);
    }
  };

  const currentCategoryData = categories.find(c => c.id === selectedCategory);
  const currentSubcategoryData = currentCategoryData?.subcategories.find((s: any) => s.name === selectedSubcategory);

  return (
    <>
      <header className="bg-background/80 backdrop-blur-md dark:bg-on-background/80 fixed top-0 left-0 w-full z-40 flex justify-between items-center px-margin-mobile py-4 border-b border-primary-container/20 shadow-[0_4px_30px_rgba(198,242,39,0.05)]">
          <div className="w-10 h-10"></div> {/* Spacer for centering */}
          <h1 className="font-headline-md text-headline-md font-bold tracking-widest text-on-background dark:text-background text-center flex-grow uppercase">
              ADMIN DASHBOARD
          </h1>
          <button onClick={handleLogout} className="bg-primary-container text-on-primary-container hover:scale-105 transition-transform flex items-center justify-center p-2 rounded-full shadow-md shadow-primary-container/30">
              <span className="material-symbols-outlined">logout</span>
          </button>
      </header>

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-8 pb-section-gap pt-[100px]" onClick={() => { setIsCategoryOpen(false); setIsSubcategoryOpen(false); }}>
          <div className="mb-10 text-center relative flex flex-col items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-container/40 blur-[80px] rounded-full pointer-events-none"></div>
              <h2 className="relative z-10 font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold text-on-background uppercase mb-2">Manage Menu</h2>
              <p className="relative z-10 text-on-surface-variant font-body-md">Select category and subcategory to view and manage products.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-6 mb-10 max-w-3xl mx-auto relative z-30">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-container/20 via-transparent to-primary-container/20 blur-3xl -z-10 rounded-full"></div>
              <div className="relative w-full md:w-72 group cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsCategoryOpen(!isCategoryOpen); setIsSubcategoryOpen(false); }}>
                  <label className="block text-sm font-semibold text-on-background mb-2 ml-2">Category</label>
                  <div className={`flex flex-col bg-surface-container-lowest/80 backdrop-blur-2xl rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border transition-all duration-300 ${isCategoryOpen ? 'border-primary/40 ring-2 ring-primary/20' : 'border-white/60'}`}>
                      <div className="w-full bg-transparent border-transparent py-3 px-5 text-on-background outline-none rounded-2xl font-body-lg text-[16px] flex items-center justify-between">
                          <span className="truncate">{currentCategoryData ? currentCategoryData.name : 'Select Category'}</span>
                          <span className={`material-symbols-outlined text-on-surface-variant/70 text-[20px] transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`}>expand_more</span>
                      </div>
                  </div>
                  {isCategoryOpen && (
                      <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl z-50 overflow-hidden max-h-60 overflow-y-auto">
                          <ul className="flex flex-col py-2">
                              {categories.map(c => (
                                  <li key={c.id} onClick={() => { setSelectedCategory(c.id); setSelectedSubcategory(c.subcategories?.[0]?.name || ''); }} className="px-5 py-2.5 hover:bg-primary/10 font-body-md font-medium text-on-background flex items-center justify-between">
                                      {c.name}
                                      {selectedCategory === c.id && <span className="material-symbols-outlined text-[20px] text-primary">check</span>}
                                  </li>
                              ))}
                          </ul>
                      </div>
                  )}
              </div>

              <div className="relative w-full md:w-72 group cursor-pointer" onClick={(e) => { e.stopPropagation(); if(selectedCategory) { setIsSubcategoryOpen(!isSubcategoryOpen); setIsCategoryOpen(false); } }}>
                  <label className="block text-sm font-semibold text-on-background mb-2 ml-2">Subcategory</label>
                  <div className={`flex flex-col bg-surface-container-lowest/80 backdrop-blur-2xl rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border transition-all duration-300 ${!selectedCategory ? 'opacity-50 cursor-not-allowed' : ''} ${isSubcategoryOpen ? 'border-primary/40 ring-2 ring-primary/20' : 'border-white/60'}`}>
                      <div className="w-full bg-transparent border-transparent py-3 px-5 text-on-background outline-none rounded-2xl font-body-lg text-[16px] flex items-center justify-between">
                          <span className="truncate">{selectedSubcategory || 'Select Subcategory'}</span>
                          <span className={`material-symbols-outlined text-on-surface-variant/70 text-[20px] transition-transform duration-300 ${isSubcategoryOpen ? 'rotate-180' : ''}`}>expand_more</span>
                      </div>
                  </div>
                  {isSubcategoryOpen && selectedCategory && (
                      <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl z-50 overflow-hidden max-h-60 overflow-y-auto">
                          <ul className="flex flex-col py-2">
                              {currentCategoryData?.subcategories.map((s: any) => (
                                  <li key={s.name} onClick={() => setSelectedSubcategory(s.name)} className="px-5 py-2.5 hover:bg-primary/10 font-body-md font-medium text-on-background flex items-center justify-between">
                                      {s.name}
                                      {selectedSubcategory === s.name && <span className="material-symbols-outlined text-[20px] text-primary">check</span>}
                                  </li>
                              ))}
                          </ul>
                      </div>
                  )}
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-10">
              {currentSubcategoryData && (
                  <section className="relative bg-surface-container-lowest bg-gradient-to-br from-transparent to-primary-container/10 border border-primary-container/40 rounded-2xl p-6 md:p-10 z-10 transition-all duration-300 hover:shadow-xl hover:shadow-primary-container/20 md:col-span-2">
                    <div className="flex justify-between items-center gap-4 mb-8 border-b border-surface-variant/50 pb-4">
                        <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background uppercase break-words">{currentSubcategoryData.name}</h3>
                        <span className="bg-primary-container text-on-primary-container px-4 py-2 rounded-full font-bold shadow-sm whitespace-nowrap shrink-0">{currentSubcategoryData.items.length} Items</span>
                    </div>
                    
                    <ul className="flex flex-col gap-2 mb-8">
                        {currentSubcategoryData.items.map((item: any) => (
                          <li key={item._id} className="flex items-center justify-between group hover:bg-primary-container/10 p-3 md:p-4 rounded-xl transition-colors duration-300 border border-transparent hover:border-primary-container/40">
                              <div className="flex flex-col flex-1 min-w-0 pr-3 md:pr-4 border-r border-surface-variant/50">
                                  <div className="flex items-center w-full">
                                      <span className="font-body-md font-semibold text-on-background group-hover:text-primary transition-colors break-words">{item.name}</span>
                                      <div className="dotted-leader !border-primary-container opacity-40 group-hover:opacity-100 transition-opacity"></div>
                                      <span className="font-price-tag text-price-tag bg-primary-container text-on-primary-container px-2 md:px-3 py-1 rounded-md font-bold shadow-sm whitespace-nowrap shrink-0">₹{item.price}</span>
                                  </div>
                                  {item.desc && <span className="text-sm text-on-surface-variant mt-1 break-words">{item.desc}</span>}
                              </div>
                              <div className="flex items-center gap-1 md:gap-2 pl-3 md:pl-4 shrink-0">
                                  <button onClick={() => { setIsEditing(true); setFormData({ id: item._id, name: item.name, price: item.price, desc: item.desc || '' }); setShowModal(true); }} className="p-2 text-on-surface-variant hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors flex items-center justify-center">
                                      <span className="material-symbols-outlined text-[20px]">edit</span>
                                  </button>
                                  <button onClick={() => setItemToDelete(item._id)} className="p-2 text-on-surface-variant hover:text-red-600 hover:bg-red-50 rounded-full transition-colors flex items-center justify-center">
                                      <span className="material-symbols-outlined text-[20px]">delete</span>
                                  </button>
                              </div>
                          </li>
                        ))}
                    </ul>

                    <button onClick={() => { setIsEditing(false); setFormData({ id: '', name: '', price: '', desc: '' }); setShowModal(true); }} className="w-full bg-primary-container hover:bg-[#acd600] text-on-primary-container transition-colors duration-300 rounded-xl p-4 flex items-center justify-center gap-2 font-bold font-body-lg shadow-md group">
                        <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-300">add_circle</span>
                        Add New Product
                    </button>
                </section>
              )}
          </div>
      </main>

      <footer className="bg-background dark:bg-on-background w-full flex flex-col items-center py-stack-lg px-margin-mobile text-center gap-stack-md border-t border-secondary-container mt-section-gap flat no shadows relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 flex justify-center opacity-20">
              <div className="w-full max-w-4xl h-full" style={{backgroundImage: "repeating-linear-gradient(90deg, #1b1c1c 0, #1b1c1c 20px, transparent 20px, transparent 40px)"}}></div>
          </div>
          <div className="flex flex-col items-center gap-2 py-4">
              <span className="material-symbols-outlined text-primary text-[32px] mb-2" style={{fontVariationSettings: "'FILL' 1"}}>restaurant_menu</span>
              <p className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                  © 2026 AvilPro
              </p>
              <p className="text-[10px] uppercase tracking-widest text-secondary/60">Taste the Quality</p>
          </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="font-headline-md font-bold mb-4">{isEditing ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-surface-variant rounded-xl p-3 bg-transparent text-on-background focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Price (₹)</label>
                <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border border-surface-variant rounded-xl p-3 bg-transparent text-on-background focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Description (Optional)</label>
                <input type="text" value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full border border-surface-variant rounded-xl p-3 bg-transparent text-on-background focus:outline-none focus:border-primary" />
              </div>
              <div className="flex gap-4 mt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 p-3 border border-surface-variant rounded-xl font-bold hover:bg-surface-container transition-colors">Cancel</button>
                <button type="submit" className="flex-1 p-3 bg-primary-container text-on-primary-container rounded-xl font-bold hover:bg-[#acd600] transition-colors">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
