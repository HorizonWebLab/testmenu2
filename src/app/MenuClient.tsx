"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MenuClient({ initialCategories }: { initialCategories: any[] }) {
  const [categories, setCategories] = useState<any[]>(initialCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activePage, setActivePage] = useState('menu');

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const switchPage = (page: string) => {
    setActivePage(page);
    setIsDrawerOpen(false);
    window.scrollTo(0, 0);
  };

  const getFilterText = () => {
    if (selectedCategory === 'all') return 'All Items';
    const cat = categories.find(c => c.id === selectedCategory);
    return cat ? cat.name : 'All Items';
  };

  return (
    <>
      <header className="bg-background/80 backdrop-blur-md dark:bg-on-background/80 fixed top-0 left-0 w-full z-40 flex justify-between items-center px-margin-mobile py-4 border-b border-primary-container/20 shadow-[0_4px_30px_rgba(198,242,39,0.05)]">
          <button aria-label="Menu" onClick={toggleDrawer} className="text-on-background dark:text-background hover:bg-primary-container/20 rounded-full transition-colors flex items-center justify-center p-2">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>menu</span>
          </button>
          <h1 className="font-headline-md text-headline-md font-bold tracking-widest text-on-background dark:text-background text-center flex-grow uppercase">
              AVILPRO
          </h1>
          <button aria-label="Quote" className="bg-primary-container text-on-primary-container hover:scale-105 transition-transform flex items-center justify-center p-2 rounded-full shadow-md shadow-primary-container/30">
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>format_quote</span>
          </button>
      </header>

      {/* Drawer */}
      <nav aria-label="Sidebar" className={`fixed inset-y-0 left-0 z-[60] flex flex-col p-6 bg-surface-container-lowest h-full w-80 rounded-r-xl border-r border-outline-variant shadow-xl transform transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-start justify-between mb-12">
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-extrabold text-on-surface leading-tight max-w-[200px]">
                  Warner & Spencer
              </h1>
              <button aria-label="Close menu" onClick={toggleDrawer} className="p-2 -mr-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'wght' 300"}}>close</span>
              </button>
          </div>

          <div className="flex-1 overflow-y-auto">
              <ul className="space-y-2">
                  <li>
                      <a href="#" onClick={(e) => { e.preventDefault(); switchPage('menu'); }} className={`flex items-center gap-4 px-4 py-4 rounded-lg font-body-lg text-body-lg transition-colors group relative overflow-hidden ${activePage === 'menu' ? 'bg-primary-container text-on-primary-container font-bold border-l-4 border-on-background' : 'text-on-surface-variant hover:bg-surface-container-high border border-transparent hover:border-outline-variant'}`}>
                          {activePage === 'menu' && <div className="absolute inset-0 bg-gradient-to-r from-black/5 to-transparent pointer-events-none"></div>}
                          <span className={`material-symbols-outlined relative z-10 ${activePage === 'menu' ? 'text-on-background' : ''}`}>restaurant_menu</span>
                          <span className={`relative z-10 tracking-wide ${activePage === 'menu' ? 'text-on-background' : ''}`}>Menu</span>
                      </a>
                  </li>
                  <li>
                      <a href="#" onClick={(e) => { e.preventDefault(); switchPage('about'); }} className={`flex items-center gap-4 px-4 py-4 rounded-lg font-body-lg text-body-lg transition-colors group relative overflow-hidden ${activePage === 'about' ? 'bg-primary-container text-on-primary-container font-bold border-l-4 border-on-background' : 'text-on-surface-variant hover:bg-surface-container-high border border-transparent hover:border-outline-variant'}`}>
                          {activePage === 'about' && <div className="absolute inset-0 bg-gradient-to-r from-black/5 to-transparent pointer-events-none"></div>}
                          <span className={`material-symbols-outlined relative z-10 ${activePage === 'about' ? 'text-on-background' : ''}`}>info</span>
                          <span className={`relative z-10 tracking-wide ${activePage === 'about' ? 'text-on-background' : ''}`}>About</span>
                      </a>
                  </li>
                  <li className="pt-4 border-t border-outline-variant/30 mt-4">
                      <Link href="/admin" className="flex items-center gap-4 px-4 py-4 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors font-body-lg text-body-lg border border-transparent hover:border-outline-variant">
                          <span className="material-symbols-outlined">admin_panel_settings</span>
                          <span>Admin Dashboard</span>
                      </Link>
                  </li>
              </ul>
          </div>
      </nav>

      {/* Drawer Overlay */}
      <div onClick={toggleDrawer} className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[50] transition-opacity ${isDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>

      {activePage === 'menu' && (
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter pb-section-gap">
          <div className="relative text-center mt-5 mb-8 flex flex-col items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-container/40 blur-[80px] rounded-full pointer-events-none"></div>
              <div className="relative z-10 transition-transform duration-700 hover:scale-105">
                  <img src="/img/LOGO.png" alt="Cavilpro Logo" className="h-64 md:h-80 object-contain drop-shadow-2xl" />
              </div>
          </div>
          
          {/* Search & Filter */}
          <div className="max-w-3xl mx-auto mb-20 relative z-50">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-container/20 via-transparent to-primary-container/20 blur-3xl -z-10 rounded-full"></div>
              <div className="flex flex-col md:flex-row items-center gap-3 bg-surface-container-lowest/80 backdrop-blur-2xl p-3 rounded-[2rem] shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-white/60 transition-all duration-500 hover:shadow-[0_12px_40px_rgba(81,102,0,0.12)]">
                  <div className="relative flex-grow w-full group">
                      <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/70 group-focus-within:text-primary text-[24px] transition-colors duration-300">search</span>
                      <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for your perfect blend..." className="w-full bg-transparent border-transparent focus:ring-2 focus:ring-primary/50 focus:outline-none py-3 pl-14 pr-4 text-on-background placeholder:text-on-surface-variant/60 outline-none rounded-xl font-body-lg text-[16px] transition-shadow" />
                  </div>
                  
                  <div className="hidden md:block w-[1px] h-10 bg-outline-variant/30"></div>
                  
                  <div className="relative w-full md:w-56 group cursor-pointer" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                      <div className={`w-full relative z-10 flex items-center hover:bg-surface-container focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 rounded-full py-3 pl-11 pr-10 text-on-background outline-none transition-all font-body-md font-semibold select-none shadow-sm ${isFilterOpen ? 'bg-surface-container-lowest ring-2 ring-primary/20' : 'bg-surface-container/50'}`}>
                          <span className="material-symbols-outlined absolute left-4 text-on-surface-variant/70 text-[20px] transition-colors duration-300 z-10">filter_list</span>
                          <span className="truncate">{getFilterText()}</span>
                          <span className={`material-symbols-outlined absolute right-4 text-on-surface-variant/70 text-[20px] pointer-events-none transition-transform duration-300 ${isFilterOpen ? 'rotate-180' : ''}`}>expand_more</span>
                      </div>
                      
                      {isFilterOpen && (
                        <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl z-50 overflow-hidden">
                            <ul className="flex flex-col py-2">
                                <li onClick={() => setSelectedCategory('all')} className="px-5 py-2.5 hover:bg-primary/10 font-body-md font-medium text-on-background flex items-center justify-between">
                                    All Items
                                    <span className={`material-symbols-outlined text-[20px] text-primary ${selectedCategory === 'all' ? 'opacity-100' : 'opacity-0'}`}>check</span>
                                </li>
                                {categories.map(cat => (
                                  <li key={cat.id} onClick={() => setSelectedCategory(cat.id)} className="px-5 py-2.5 hover:bg-primary/10 font-body-md font-medium text-on-background flex items-center justify-between">
                                      {cat.name}
                                      <span className={`material-symbols-outlined text-[20px] text-primary ${selectedCategory === cat.id ? 'opacity-100' : 'opacity-0'}`}>check</span>
                                  </li>
                                ))}
                            </ul>
                        </div>
                      )}
                  </div>
              </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] md:gap-gutter">
            {categories.length === 0 ? (
              <p className="text-center w-full col-span-2 py-10">No items available.</p>
            ) : (
              categories.map((category, catIndex) => {
                if (selectedCategory !== 'all' && selectedCategory !== category.id) return null;
                
                let anyItemsVisible = false;
                const subcategoriesHtml = category.subcategories.map((sub: any, subIndex: number) => {
                    const filteredItems = sub.items.filter((item: any) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
                    if (filteredItems.length === 0) return null;
                    anyItemsVisible = true;
                    
                    let globalIndex = 0;
                    for (let i = 0; i < catIndex; i++) {
                      globalIndex += categories[i].subcategories.length;
                    }
                    globalIndex += subIndex;
                    
                    const isEven = globalIndex % 2 === 0;
                    const imagePositionClass = isEven ? '-top-10 -left-4 md:-left-10' : '-top-10 -right-4 md:-right-10';
                    const titleAlignmentClass = isEven ? 'text-right w-3/4 ml-auto pl-16' : 'pr-16';
                    let imageName = sub.name.replace(/\s+/g, '');
                    imageName = imageName.substring(0, imageName.length - 1);

                    return (
                        <section key={sub._id} className="relative bg-surface-container-lowest bg-gradient-to-br from-transparent to-primary-container/10 border border-primary-container/40 rounded-2xl p-8 pt-12 md:p-10 z-10 transition-all duration-300 hover:shadow-xl hover:shadow-primary-container/20 hover:-translate-y-1 hover:border-primary-container/80">
                            <div className={`absolute ${imagePositionClass} w-28 h-28 rounded-full overflow-hidden border-4 border-surface-container-lowest ring-2 ring-primary-container shadow-lg shadow-primary-container/40 z-20 transition-transform duration-500 hover:rotate-6 bg-primary-container flex items-center justify-center`}>
                                <img src={`/img/${imageName}.jpeg`} alt={sub.name} loading="lazy" decoding="async" className="w-full h-full object-cover rounded-full" onError={(e: any) => { e.target.style.display='none'; e.target.parentElement.innerHTML = `<span class="material-symbols-outlined text-[48px] text-on-primary-container">${sub.icon || 'restaurant'}</span>` }} />
                            </div>
                            <h3 className={`font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background uppercase mb-6 ${titleAlignmentClass}`}>{sub.name}</h3>
                            <ul className="flex flex-col gap-4">
                                {filteredItems.map((item: any) => (
                                    <li key={item._id} className="flex items-center group hover:bg-primary-container/20 p-3 -mx-3 rounded-lg transition-colors duration-300 cursor-pointer">
                                        <div className="flex flex-col flex-1 min-w-0">
                                            <div className="flex items-center w-full">
                                                <span className="font-body-md font-semibold text-on-background group-hover:text-primary transition-colors break-words">{item.name}</span>
                                                <div className="dotted-leader !border-primary-container opacity-40 group-hover:opacity-100 transition-opacity"></div>
                                                <span className="font-price-tag text-price-tag bg-primary-container text-on-primary-container px-3 py-1 rounded-md font-bold shadow-sm group-hover:scale-105 transition-transform whitespace-nowrap shrink-0">₹{item.price}</span>
                                            </div>
                                            {item.desc && <span className="text-sm text-on-surface-variant mt-1 break-words">{item.desc}</span>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                });

                return anyItemsVisible ? subcategoriesHtml : null;
              })
            )}
          </div>
          
          <div className="mt-section-gap flex flex-col gap-8 max-w-md mx-auto">
              <section className="relative bg-surface-container-lowest bg-gradient-to-br from-transparent to-primary-container/10 border border-primary-container/40 rounded-2xl p-8 text-center flex flex-col items-center transition-all duration-300 hover:shadow-xl hover:shadow-primary-container/20 hover:border-primary-container/80 hover:-translate-y-1">
                  <h4 className="font-label-md text-label-md uppercase tracking-widest text-on-background mb-6">FOLLOW US ON INSTAGRAM</h4>
                  <div className="w-48 h-48 bg-primary-container/10 border-2 border-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-inner overflow-hidden p-3">
                      <img src="/img/qr.png" alt="Instagram QR Code" className="w-full h-full object-contain mix-blend-multiply rounded-xl" />
                  </div>
                  <p className="text-on-surface-variant font-body-md">Scan the QR code to visit our Instagram page and stay updated with our latest news and special offers.</p>
              </section>
              <a className="block bg-primary-container hover:bg-[#acd600] transition-colors rounded-xl p-8 text-center flex flex-col items-center group no-underline" href="https://www.google.com/search?q=avilpro+kazakoottam&oq=avilpro+kazakoottam&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgYIARAjGCcyBggCEEUYPTIGCAMQRRg8MgYIBBBFGD3SAQgyOTI2ajBqN6gCALACAA&sourceid=chrome&source=chrome.ob&ie=UTF-8" target="_blank" rel="noopener noreferrer">
                  <div className="flex gap-1 text-on-background mb-4">
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                  </div>
                  <p className="font-label-md text-label-md uppercase tracking-widest text-on-background mb-2">LOVED YOUR COFFEE?</p>
                  <h4 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-background group-hover:scale-105 transition-transform">Leave a Review</h4>
              </a>
          </div>
        </main>
      )}

      {activePage === 'about' && (
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-stack-lg flex flex-col gap-section-gap">
            <div className="relative text-center flex flex-col items-center justify-center">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-container/40 blur-[80px] rounded-full pointer-events-none"></div>
                <div className="relative z-10 transition-transform duration-700 hover:scale-105">
                    <img src="/img/LOGO.png" alt="Warner & Spencer Logo" className="h-64 md:h-80 object-contain drop-shadow-2xl" />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
                <div className="md:col-span-7 flex flex-col gap-gutter">
                    <section className="relative bg-surface-container-lowest bg-gradient-to-br from-transparent to-primary-container/10 border border-primary-container/40 rounded-2xl p-6 md:p-10 transition-all duration-300 hover:shadow-xl hover:shadow-primary-container/20 hover:border-primary-container/80 hover:-translate-y-1">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center">
                                <span className="material-symbols-outlined text-on-background" style={{fontVariationSettings: "'FILL' 1"}}>storefront</span>
                            </div>
                            <h2 className="font-headline-md text-headline-md uppercase text-on-background">Our Story</h2>
                        </div>
                        <div className="space-y-4 text-secondary mb-8">
                            <p className="font-body-lg text-body-lg text-on-background">
                                Welcome to <span className="font-bold">Avil Pro Kazhakkoottam</span>, your destination for fresh avil milk, delicious snacks, and a relaxed café experience.
                            </p>
                            <p>
                                We serve a variety of flavorful dishes, including our signature avil milk, momos, broasted chicken, and more, using fresh ingredients and quality preparation.
                            </p>
                            <p>
                                Whether you are meeting friends, enjoying a quick bite, or spending a quiet evening, our friendly team and comfortable atmosphere make every visit enjoyable.
                            </p>
                        </div>
                        <div className="bg-surface-container px-6 py-4 rounded-lg flex items-center gap-4 border-l-4 border-primary-container">
                            <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>restaurant</span>
                            <div>
                                <h3 className="font-label-md text-label-md text-on-background mb-1">Fresh & Flavorful</h3>
                                <p className="text-sm text-secondary">Quality ingredients, prepared with care</p>
                            </div>
                        </div>
                    </section>
                </div>
                <div className="md:col-span-5 flex flex-col gap-gutter">
                    <section className="bg-surface-container-lowest border border-surface-variant rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] relative overflow-hidden group">
                        <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary-container rounded-full opacity-10 group-hover:scale-150 transition-transform duration-700 ease-out"></div>
                        <div className="flex items-center gap-4 mb-6 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-on-background flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary-container">schedule</span>
                            </div>
                            <h2 className="font-headline-md text-headline-md uppercase text-on-background">Opening Hours</h2>
                        </div>
                        <ul className="space-y-4 relative z-10">
                            <li className="flex justify-between items-center border-b border-surface-variant pb-2">
                                <span className="text-on-background">Saturday – Thursday</span>
                                <span className="font-price-tag text-price-tag text-primary">11:00 AM – 1:00 AM</span>
                            </li>
                            <li className="flex justify-between items-center pb-2">
                                <span className="text-on-background">Friday</span>
                                <span className="font-price-tag text-price-tag text-primary">2:00 PM – 1:00 AM</span>
                            </li>
                        </ul>
                    </section>
                    <section className="bg-surface-container-lowest border border-surface-variant rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="material-symbols-outlined text-primary-container text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
                            <h2 className="font-headline-md text-headline-md uppercase text-on-background">Store Location</h2>
                        </div>
                        <div className="mb-6">
                            <h3 className="font-label-md text-label-md text-on-background mb-2">Avil Pro Kazhakkoottam</h3>
                            <p className="text-secondary mb-3">
                                Kazhakootam - Karode Byp<br/>
                                Thiruvananthapuram, Kerala 695582
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </main>
      )}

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
    </>
  );
}
